"""Live view of the agent swarm. Serves this folder and computes /status.json on each request from the workflow
journals, the agents' own transcripts, Option C's runner log and the review files. It writes one thing only: notes the owner sends to a bot from the page (messages.jsonl, and OWNER-MESSAGES.md in that team's folder).

    python server.py [port]      serve (default port 4190)
    python server.py --once      print a summary of the status and exit (self-check)
"""
import ctypes, json, os, re, secrets, shutil, subprocess, sys, tempfile, threading, time
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import gallery   # the page of every researched website
ROUND = HERE.parent
RUNS = Path.home() / '.claude/projects/C--Users-USER-Documents-Projects-2026-Archive-100X/7e7531bf-70f5-40aa-bd03-2d4171bbe89a/subagents/workflows'
OPTIONS = {'A': 'option-a-fable', 'B': 'option-b-opus', 'C': 'option-c-gpt', 'D': 'option-d-opus56'}
STALE = 45 * 60   # an agent with no result whose record has been silent this long was lost (a crash or a stop)
NAMES = ('Bolt Pixel Rivet Gizmo Sprocket Widget Nimbus Quill Tinker Cog Dash Echo Flint Gadget Halo Indigo Jolt Kite Lumo Mako '
         'Nova Onyx Piper Quartz Rook Sonar Tango Umbra Volt Wren Xeno Yoyo Zinc Abacus Beacon Cinder Dynamo Ember Fuse Glitch '
         'Hopper Ion Jigsaw Kelvin Lattice Mica Neon Orbit Pulse Quasar Relay Spark Torque Vector Whisk Axle Buzz Circuit Diode '
         'Flux Gear Hex Inkwell Jumper Knob Lever Motor Nib Ohm Piston Radar Servo Truss Valve Watt Zigzag Anvil Bobbin Clamp '
         'Dial Easel Fathom Gimbal Hinge Iris Jib Keel Loom Mortar Notch Opal Prism Quoin Ratchet Spindle Trowel').split()
MODELS = {'claude-fable-5-2': 'Claude Fable 5.2 · max', 'claude-opus-5-5': 'Claude Opus 5.5 · max', 'claude-opus-5-6': 'Claude Opus 5.6 · max'}
_cache = {}
PATHS = {}   # agent id -> its transcript or log
REPORTS = {}   # agent id -> the report it handed in


def cached(path, fn):
    """fn(path), recomputed only when the file has changed."""
    st = path.stat()
    key = (str(path), fn.__name__)
    hit = _cache.get(key)
    if not hit or hit[0] != (st.st_mtime_ns, st.st_size):
        _cache[key] = ((st.st_mtime_ns, st.st_size), fn(path))
    return _cache[key][1]


def iso(s):
    return datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp()


def describe(name, inp):
    if inp.get('description'): return str(inp['description'])
    if name == 'Read': return 'Reading ' + Path(str(inp.get('file_path', ''))).name
    if name in ('Write', 'Edit'): return 'Writing ' + Path(str(inp.get('file_path', ''))).name
    if name == 'WebSearch': return 'Searching the web: ' + str(inp.get('query', ''))
    if name == 'WebFetch': return 'Reading ' + re.sub(r'^https?://(www\.)?([^/]+).*', r'\2', str(inp.get('url', '')))
    if name in ('Grep', 'Glob'): return 'Searching the files for ' + str(inp.get('pattern', ''))
    if name == 'StructuredOutput': return 'Handing in the verdict'
    return name


WAITING = re.compile(r'\b(wait|sleep|poll|check .*(progress|queue|slots)|still running)', re.I)


def recent(path):
    """From the tail of an agent's transcript: its last tool calls, its last words and the files it wrote."""
    size = path.stat().st_size
    with path.open('rb') as f:
        f.seek(max(0, size - 3_000_000))
        lines = f.read().decode('utf-8', 'replace').splitlines()
    calls, said, files = [], '', []
    for line in lines:
        if len(line) > 300_000 or ('"tool_use"' not in line and '"type":"text"' not in line): continue
        try: rec = json.loads(line)
        except ValueError: continue
        msg = rec.get('message') or {}
        if msg.get('role') != 'assistant': continue
        t = iso(rec['timestamp']) if rec.get('timestamp') else 0
        for part in msg.get('content') or []:
            if not isinstance(part, dict): continue
            if part.get('type') == 'text' and part.get('text', '').strip(): said = part['text'].strip()
            if part.get('type') == 'tool_use':
                name, inp = part.get('name', ''), part.get('input') or {}
                text = describe(name, inp)[:160]
                calls.append({'t': t, 'text': text, 'waiting': bool(WAITING.search(text) or re.search(r'\bsleep \d', str(inp.get('command', ''))))})
                if name in ('Write', 'Edit') and inp.get('file_path'): files.append(Path(str(inp['file_path'])).name)
    return {'calls': calls[-40:], 'said': said[:700], 'files': list(dict.fromkeys(reversed(files)))[:10]}


def health(calls, idle):
    """Plain verdict on a working agent: active, mostly waiting, or quiet."""
    last = calls[-12:]
    waits = sum(1 for c in last if c['waiting'])
    if idle > 600: return 'quiet', f'No action recorded for {int(idle // 60)} minutes. It may be thinking through a long step, or stuck.'
    if last and waits * 2 >= len(last): return 'waiting', f'{waits} of its last {len(last)} actions were waits or progress checks. It is queueing for something, usually a browser slot.'
    return 'active', f'{len(last) - waits} of its last {len(last)} actions were real work.' if last else 'Reading its instructions.'


def journal(path):
    """agent id -> the report it handed in when it finished (text, or a reviewer's verdicts)."""
    done = {}
    for line in path.open(encoding='utf-8', errors='replace'):
        if '"type":"result"' not in line[:40]: continue
        try: rec = json.loads(line)
        except ValueError: continue
        r = rec.get('result')
        if isinstance(r, dict) and 'verdicts' in r: r = '\n'.join(f"{v.get('verdict')} {v.get('name')}: {v.get('why')}" for v in r['verdicts'])
        done[rec.get('agentId')] = r if isinstance(r, str) else ''
    return done


def station_of(role):
    r = role.lower()
    if 'gate' in r or 'opening review' in r: return 'gate'
    if r.startswith('preview'): return 'preview'
    if r.startswith('scout'): return 'scout'
    if r.startswith('curator'): return 'curator'
    if 'research' in r: return 'research'
    if 'concept' in r: return 'concept'
    if 'director' in r or 'red team' in r: return 'direction'
    if any(k in r for k in ('build', 'rework', 'fix', 'finish')): return 'build'
    if any(k in r for k in ('juror', 'scientist', 'tester')): return 'critics'
    return 'concept'


def claude_agents(now):
    out = []
    halt = HERE / 'halted.txt'   # when the owner last said stop: an agent silent since then was stopped, not working
    halted = float(halt.read_text()) if halt.exists() else 0
    for run in sorted(RUNS.glob('wf_*')):
        jp = run / 'journal.jsonl'
        done = cached(jp, journal) if jp.exists() else {}
        REPORTS.update(done)
        for meta in run.glob('agent-*.meta.json'):
            aid = meta.name[6:-10]
            tr = run / f'agent-{aid}.jsonl'
            if not tr.exists(): continue
            info = cached(meta, lambda p: json.loads(p.read_text(encoding='utf-8')))
            label = info.get('description') or '?'
            team = label[0] if label[:1] in OPTIONS and label[1:2] == ' ' else 'S' if label.lower().startswith(('scout', 'curator')) else None
            if not team: continue
            role = label[2:] if team in OPTIONS else label
            last = tr.stat().st_mtime
            status = 'done' if aid in done else 'working' if now - last < STALE and last > halted else 'lost'
            a = {'id': aid, 'team': team, 'role': role, 'station': station_of(role), 'status': status,
                 'model': MODELS.get(info.get('pickedEffortModel'), info.get('pickedEffortModel') or info.get('model') or ''), 'start': tr.stat().st_ctime, 'last': last, 'doing': ''}
            PATHS[aid] = tr
            if status == 'working':
                calls = cached(tr, recent)['calls']
                a['doing'] = calls[-1]['text'] if calls else 'Reading its instructions'
                a['health'], a['healthText'] = health(calls, now - last)
            out.append(a)
    return out


STRANDS = {'r1': 'web', 'r2': 'taste', 'r3': 'art', 'r4': 'science', 'r5': 'place', 'r6': 'awe'}


def role_c(label):
    """Option C's step labels in the same words as the A and B agent labels."""
    base, hire = re.match(r'(.*?)(?:\.h(\d+))?$', label).groups()
    tag = f' (hire {hire})' if hire else ''
    if base in STRANDS: return 'research ' + STRANDS[base]
    if base.startswith('gate-preview'): return 'GATE preview ' + base[13:]
    if base == 'pv-gate-look': return 'GATE preview: choosing between three looks'
    if base.startswith('pv-'): return 'preview: ' + base[3:].replace('-', ' ') + tag
    if base.startswith('gate-'): return 'GATE ' + base[5:].replace('-', ' ')
    if base.startswith('concept-'): return 'concept ' + base[8:]
    m = re.match(r'(\d)-(juror|scientist|tester)$', base)
    if m: return f'{m.group(2)} round {m.group(1)}'
    m = re.match(r'(fix|rework)-(\d)$', base)
    if m: return f'{m.group(1)} {m.group(2)}' + (' (replacement)' if m.group(1) == 'rework' else '')
    return {'opening': 'opening review'}.get(base, base.replace('-', ' ')) + tag


def plain_command(c):
    """A shell command of a Codex step, in plain words."""
    if 'shoot.mjs' in c: return 'Capturing frames of its page in a hidden browser'
    m = re.search(r'\b(?:node|python)(?:\.exe)?["\']?\s+(?:-\S+\s+)*["\']?([\w./\\-]+\.(?:mjs|cjs|js|py))', c)
    if m: return 'Running its script ' + re.split(r'[\\/]', m.group(1))[-1]
    m = re.search(r'(?:Get-Content|cat|type)\b[^|;]*?["\']?([\w./\\-]+\.\w{1,5})', c)
    if m: return 'Reading ' + re.split(r'[\\/]', m.group(1))[-1]
    if re.search(r'Get-ChildItem|\bls\b|\brg\b|Select-String|Test-Path', c): return 'Looking through the files'
    if re.search(r'Set-Content|Out-File|apply_patch|New-Item', c): return 'Writing a file'
    return 'Running a check'


def codex_recent(path):
    """What Codex has said and searched lately, from the tail of its log (the log carries no times)."""
    size = path.stat().st_size
    with path.open('rb') as f:
        f.seek(max(0, size - 200_000))
        lines = f.read().decode('utf-8', 'replace').splitlines()
    calls, said = [], ''
    for i, line in enumerate(lines):
        if line.startswith('web search: ') and len(line) > 14: calls.append({'t': 0, 'text': 'Searching the web: ' + line[12:150], 'waiting': False})
        elif line.strip() == 'exec' and i + 1 < len(lines): calls.append({'t': 0, 'text': plain_command(lines[i + 1]), 'waiting': False})
        elif line.strip() == 'codex' and i + 1 < len(lines) and lines[i + 1].strip():
            talk = []   # its words run until the next marker line
            for x in lines[i + 1:i + 6]:
                if x.strip() in ('exec', 'codex', 'tokens used') or x.startswith('web search: '): break
                if x.strip(): talk.append(x.strip())
            said = re.sub(r'[*`\[\]]', '', ' '.join(talk))
            calls.append({'t': 0, 'text': 'Says: ' + said[:150], 'waiting': False})
    return {'calls': calls[-40:], 'said': said[:700], 'files': []}


def codex_agents(now, events, team):
    folder = ROUND / OPTIONS[team] / '_swarm'
    p = folder / 'progress.txt'
    if not p.exists(): return []
    year, agents, newest = time.localtime(now).tm_year, {}, None
    for line in p.read_text(encoding='utf-8', errors='replace').splitlines():
        m = re.match(r'(\d\d)-(\d\d) (\d\d):(\d\d) (.*)', line)
        if not m: continue
        t = time.mktime((year, int(m.group(1)), int(m.group(2)), int(m.group(3)), int(m.group(4)), 0, 0, 0, -1))
        rest = m.group(5).strip()
        word, _, tail = rest.partition(' ')
        label = tail.split()[0] if tail.split() else ''
        if word == 'start':
            a = agents.setdefault(label, {'start': t})
            a.update(state='working', last=t); newest = label
        elif word == 'done' and label in agents: agents[label].update(state='done', last=t)
        elif word == 'FAILED' and label in agents: agents[label].update(state='lost', last=t)
        elif word == 'SUPERVISOR' and 'paused' in rest:   # stopped on the owner's word
            for a in agents.values():
                if a['state'] == 'working': a.update(state='lost', last=t)
        elif word in ('SUPERVISOR', 'REFUSED', 'STOPPED:') or rest.startswith('=== machine'):
            events.append({'t': t, 'team': team, 'text': rest.lstrip('= ')[:160]})
    out = []
    for label, a in agents.items():
        log = folder / f'{label}.log'
        status = a['state']
        if status == 'working':
            alive = log.exists() and now - log.stat().st_mtime < STALE
            status = 'working' if alive else 'lost'
        role = role_c(label)
        b = {'id': ('c-' if team == 'C' else f'c-{team}-') + label, 'team': team, 'role': role, 'station': station_of(role), 'status': status, 'model': 'GPT 6.3 Astra · ultra',
             'start': a['start'], 'last': log.stat().st_mtime if status == 'working' else a['last'], 'doing': ''}
        if log.exists(): PATHS[b['id']] = log
        last = folder / f'{label}.last.txt'   # Codex's final message for this step
        if status == 'done' and last.exists(): REPORTS[b['id']] = cached(last, lambda p: p.read_text(encoding='utf-8', errors='replace'))
        if status == 'working':
            calls = cached(log, codex_recent)['calls']
            b['doing'] = re.sub(r'^Says: ', '', calls[-1]['text']) if calls else 'Reading its instructions'
            said = next((c['text'][6:] for c in reversed(calls[-8:]) if c['text'].startswith('Says: ')), '')   # its own last words, with what it is doing now
            if said and not calls[-1]['text'].startswith('Says: '): b['doing'] = f"{calls[-1]['text']}. Last said: {said}"[:200]
            b['health'], b['healthText'] = health(calls, now - b['last'])
        out.append(b)
    return out


def verdicts(path):
    text = re.sub(r'[*#`>]', '', path.read_text(encoding='utf-8', errors='replace'))
    return [(m.group(1).strip().lower(), m.group(2).upper()) for m in re.finditer(r'(?mi)^[ -]*VERDICT([^:\n]*):\s*(KEEP|FIRE)', text)]


def apply_reviews(agents, events):
    """Mark the agents a reviewer fired, from the review files in each option's reviews/ folder."""
    for team, folder in OPTIONS.items():
        mine = [a for a in agents if a['team'] == team]
        for f in sorted((ROUND / folder / 'reviews').glob('*.md')):
            m = re.match(r'(research|concepts|direction|preview|opening|works)-(\d+)\.md$', f.name)
            if not m: continue
            gate, n, when, fired = m.group(1), int(m.group(2)), f.stat().st_mtime, []
            hire = '' if n == 1 else f' (hire {n})'
            for name, verdict in cached(f, verdicts):
                if verdict != 'FIRE': continue
                wanted = {'concepts': [f'concept {name}'], 'research': [f'research {name}'], 'preview': ['preview build' + hire, 'preview: build' + hire],
                          'direction': ['director' + hire, 'director final' + hire],
                          'opening': ['build core' + hire],
                          'works': ['build works'] if n == 1 else [f'fix {n - 1}', f'rework {n - 1} (replacement)']}[gate]
                for a in mine:
                    r = a['role'].lower()
                    hit = any(r == w or (gate == 'concepts' and re.match(re.escape(w) + r'(?![\w-])', r)) for w in wanted)
                    if hit and a['status'] == 'done' and a['start'] < when:
                        a['status'] = 'fired'; a['firedAt'] = when; a['firedBy'] = f'{gate} gate, review {n}'; a['firedFile'] = str(f); fired.append(a)
            kept = sum(1 for _, v in cached(f, verdicts) if v == 'KEEP')
            words = (f'fired {len(fired)}' if fired else 'fired nobody') + (f', kept {kept}' if kept else '')
            events.append({'t': when, 'team': team, 'text': f'Review at the {gate} gate (number {n}): {words}', 'kind': 'fire' if fired else 'keep'})


SEEDS = {'A': 'LIFE', 'B': 'MASS', 'C': 'TIME', 'D': 'TENSION'}


def option(letter, agents):
    """Where one option stands, read from its folder: the concept (title, sentence, revelation), the reviewer's verdict on it,
    the preview (a quick mockup for the owner) and whether the owner has approved the build."""
    folder = ROUND / OPTIONS[letter]
    o = {'id': letter, 'folder': OPTIONS[letter], 'seed': SEEDS[letter], 'title': '', 'sentence': '', 'revelation': '', 'verdict': '', 'review': '',
         'approved': (folder / 'OWNER-APPROVED-BUILD.txt').exists(), 'mockups': [], 'looks': [], 'preview': 'none'}
    concept = folder / 'CONCEPT.md'
    if concept.exists():
        text = cached(concept, lambda p: p.read_text(encoding='utf-8', errors='replace'))
        m = re.search(r'(?m)^# (.+)$', text); o['title'] = re.sub(r'[*_`]', '', m.group(1)).strip() if m else ''
        part = lambda name: (re.search(r'(?ms)^## *\d*\.? *' + name + r'[^\n]*\n(.*?)(?=^## |\Z)', text) or [None, ''])[1].strip()
        clean = lambda t: re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', re.sub(r'[*_`>]', '', t)).strip()
        o['sentence'] = clean(next((l for l in part('The sentence').splitlines() if l.strip()), ''))[:300]
        o['revelation'] = clean('\n\n'.join([b for b in part('The revelation').split('\n\n') if b.strip()][:3]))[:900]
        o['concept_t'] = concept.stat().st_mtime
    reviews = sorted((folder / 'reviews').glob('direction-*.md'), key=lambda f: int(re.search(r'(\d+)', f.name).group(1)))
    if reviews:
        last = reviews[-1]
        v = cached(last, verdicts)
        o['verdict'] = 'FIRE' if any(x == 'FIRE' for _, x in v) else 'KEEP' if v else ''
        o['review_n'] = int(re.search(r'(\d+)', last.name).group(1)); o['review_t'] = last.stat().st_mtime
        body = re.sub(r'(?mi)^[ *#>-]*VERDICT[^\n]*\n', '', cached(last, lambda p: p.read_text(encoding='utf-8', errors='replace')))
        m = re.search(r'(?ms)Awe check\**\.?\**\s*(.*?)(?=^## |^\*\*Evidence|\Z)', body)
        o['review'] = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', re.sub(r'[*#`]', '', (m.group(1) if m else body))).strip()[:700]
    pv = folder / 'preview'
    working = lambda word: any(a['team'] == letter and a['status'] == 'working' and word in a['role'].lower() for a in agents)
    if pv.exists():
        o['mockups'] = [f.name for f in sorted(pv.glob('mockup-*.png'))]
        o['looks'] = [d.name for d in sorted(pv.glob('look-*')) if (d / 'first.png').exists()]   # the rival sketches, while the preview is being made
        o['preview'] = 'working' if working('preview') else 'ready' if (pv / 'index.html').exists() and o['mockups'] else 'working'
        if o['preview'] == 'ready': o['preview_t'] = max(f.stat().st_mtime for f in pv.glob('*') if f.is_file())
    elif working('preview'): o['preview'] = 'working'
    busy = [a for a in agents if a['team'] == letter and a['status'] == 'working']
    kept = o['verdict'] == 'KEEP' and o.get('review_t', 0) >= o.get('concept_t', 0)
    o['stage'] = ('Approved: building' if o['approved'] else 'Concept ready: waiting for your approval' if kept
                  else "New director's concept is written: red team and review under way" if o['verdict'] == 'FIRE' and o.get('concept_t', 0) > o.get('review_t', 0)
                  else 'Director fired: a replacement is directing' if o['verdict'] == 'FIRE'
                  else 'Direction: choosing and sharpening the concept' if any('director' in a['role'] or 'red team' in a['role'] or 'direction' in a['role'].lower() for a in busy)
                  else 'Research: six researchers, then a review' if any('research' in a['role'].lower() for a in busy)
                  else 'Concept written; the final decision and review are still owed' if o['title']
                  else 'Concepts: writing and review' if busy else 'Idle')
    o['ready'] = kept
    return o


def announcements(agents, options):
    """News a bot has for the owner: a stage finished, a director was fired, a preview is ready. Each keeps the same id for good,
    so the page can remember which ones the owner has already closed."""
    out = []
    find = lambda team, *words: next((a for a in reversed(agents) if a['team'] == team and all(w in a['role'].lower() for w in words)), None)
    say = lambda a, fallback: (REPORTS.get(a['id']) or '').strip().split('\n')[0][:220] if a and REPORTS.get(a['id']) else fallback
    for o in options.values():
        L, n = o['id'], o.get('review_n', 0)
        if o['ready']:
            a = find(L, 'director final') or find(L, 'director')
            out.append({'id': f'concept-ready-{L}-{n}', 't': o['review_t'], 'team': L, 'bot': a and a['id'], 'name': a['name'] if a else 'The director',
                        'text': f"Option {L}'s concept is ready for you: {o['title']}. " + say(a, ''), 'open': 'concept', 'option': L})
        elif o['verdict'] == 'FIRE':
            a = find(L, 'gate direction')
            out.append({'id': f'director-fired-{L}-{n}', 't': o['review_t'], 'team': L, 'bot': a and a['id'], 'name': a['name'] if a else 'The reviewer',
                        'text': f"I fired Option {L}'s director. " + o['review'][:200], 'open': 'concept', 'option': L})
        if o['preview'] == 'ready':
            a = find(L, 'preview')
            out.append({'id': f"preview-ready-{L}-{int(o['preview_t'])}", 't': o['preview_t'], 'team': L, 'bot': a and a['id'], 'name': a['name'] if a else 'The preview builder',
                        'text': f"Option {L}'s mockup and preview are ready to look at. " + say(a, ''), 'open': 'preview', 'option': L})
    board = ROUND / 'references/BOARD.md'
    if board.exists():
        a = find('S', 'curator')
        out.append({'id': f'board-{int(board.stat().st_mtime)}', 't': board.stat().st_mtime, 'team': 'S', 'bot': a and a['id'], 'name': a['name'] if a else 'The curator',
                    'text': 'The reference board is ranked. ' + say(a, ''), 'open': 'sites'})
    return sorted(out, key=lambda x: -x['t'])


# ---- Talking to the bots. One log (chat.jsonl): {t, thread, who, text}. A thread is a bot's id; the project managers' are pm-A, pm-B, pm-C.
CHAT = HERE / 'chat.jsonl'
_tok = HERE / '.token'   # kept across restarts, so a page that is already open can still send notes
if not _tok.exists(): _tok.write_text(secrets.token_hex(16), encoding='utf-8')
TOKEN = _tok.read_text(encoding='utf-8').strip()   # the page sends it back with every note, so no other website open on this machine can write one
# The project managers: one live agent for each option, on that option's own model, always on the floor.
PMS = {'A': ('FABLE', 'Claude Fable 5.2', 'claude-fable-5-2'), 'B': ('OPUS', 'Claude Opus 5.5', 'claude-opus-5-5'), 'C': ('ASTRA', 'GPT 6.3 Astra', 'gpt-6.3-astra'), 'D': ('OPUS 5.6', 'Claude Opus 5.6', 'claude-opus-5-6')}
_lock = threading.Lock()


def tool(name):
    """Where a command-line tool lives: this server may be started without the user's PATH."""
    known = {'claude': Path.home() / '.local/bin/claude.exe', 'codex': Path.home() / 'AppData/Local/Programs/OpenAI/Codex/bin/codex.exe'}
    return shutil.which(name) or str(known[name])


def chat(thread=None):
    rows = [json.loads(l) for l in CHAT.read_text(encoding='utf-8').splitlines() if l.strip()] if CHAT.exists() else []
    return [r for r in rows if thread is None or r['thread'] == thread]


def post(thread, who, text):
    with _lock, CHAT.open('a', encoding='utf-8') as f: f.write(json.dumps({'t': time.time(), 'thread': thread, 'who': who, 'text': text.strip()}) + '\n')


def ask_gpt(folder, prompt):
    """One answer from GPT 6.3 Astra through Codex, read-only."""
    out = Path(tempfile.gettempdir()) / f'pm-{folder.name}-{time.time():.0f}.txt'
    subprocess.run([tool('codex'), 'exec', '-m', PMS['C'][2], '-c', 'model_reasoning_effort="medium"', '-c', 'approval_policy="never"', '-s', 'read-only', '--skip-git-repo-check', '-C', str(folder), '-o', str(out), prompt],
                   stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=420, cwd=folder)
    return out.read_text(encoding='utf-8', errors='replace').strip() if out.exists() else ''


def ask_model(letter, prompt):
    """One answer from the option's own model, run read-only in the option's folder."""
    name, _, model = PMS[letter]
    folder = ROUND / OPTIONS[letter]
    try:
        if letter == 'C': text = ask_gpt(folder, prompt)
        else:
            r = subprocess.run([tool('claude'), '-p', prompt, '--model', model, '--effort', 'medium', '--allowedTools', 'Read,Grep,Glob'], stdin=subprocess.DEVNULL, capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=420, cwd=folder)
            text = '\n'.join(l for l in r.stdout.splitlines() if not l.startswith('[claude-code:'))
            if r.returncode and re.search(r'hit your .{0,40}limit', r.stdout + r.stderr):   # its model is out of usage: GPT stands in, and says so
                until = re.search(r'resets ([^(\n]+)', r.stdout + r.stderr)
                return f"({name} is out of usage{' until ' + until.group(1).strip() if until else ''}. GPT 6.3 Astra is answering in its place.)\n" + ask_gpt(folder, prompt)
        return text.strip() or f'({name} gave no answer. Claude, the supervisor, has been told.)'
    except Exception as e:
        return f'({name} could not answer: {type(e).__name__}. Claude, the supervisor, has been told.)'


def brief(letter):
    """What a project manager is told about the floor before it answers."""
    s = status()
    o = s['options'][letter]
    team = [a for a in s['agents'] if a['team'] == letter and not a['id'].startswith('pm-')]
    busy = '\n'.join(f"- {a['name']} ({a['role']}): {a['doing']}" for a in team if a['status'] == 'working') or '- nobody is working right now'
    count = {k: sum(1 for a in team if a['status'] == k) for k in ('done', 'fired', 'lost')}
    lately = '\n'.join(f"- {time.strftime('%H:%M', time.localtime(e['t']))} {e['text']}" for e in s['events'] if e.get('team') == letter)[:900]
    return (f"Stage: {o['stage']}\nConcept: {o['title'] or 'not chosen yet'}{' (' + o['sentence'] + ')' if o['sentence'] else ''}\nReviewer's last verdict on the direction: {o['verdict'] or 'none yet'}\n"
            f"Mockup and preview: {o['preview']}. The owner has {'approved the build' if o['approved'] else 'NOT approved anything yet; nothing may be built'}.\n"
            f"Working now:\n{busy}\nFinished: {count['done']}, fired by the reviewer: {count['fired']}, cut off by a crash: {count['lost']}.\nLatest events:\n{lately}")


RULES = """You are {name}, the project manager of Option {L} of a portfolio website redesign, and you run on {model}. The owner of the project talks to you directly in a chat window on a live view of the team. Your folder is the current directory. The brief is ../BRIEF.md, your option card is OPTION.md, and the work is in research/, concepts/, reviews/, CONCEPT.md, PRINCIPLES.md and BUILD-PLAN.md. You may read; you change nothing.

Where things stand, from the floor:
{state}

How you speak: as yourself, {name}. At most 110 words. Plain words, straight to the point, no greeting, no sign-off, no headings. Read the files you need before you answer. Never guess and never invent: if you do not know, say so and say what you would check.
What you can and cannot do: you cannot start or stop work. Claude, the supervisor, does that, and sees every note the owner gives you; your team reads the owner's notes too. Nothing is built before the owner approves the concept. If the owner approves something, asks for a change or gives an order, end with one line that begins "NOTED:" and says exactly what you understood, so it is carried out.
If the owner asks for the concept, give it in five short lines: the one sentence; what they see first; what they do; what they find out; where the work lives. The button "See the whole concept" under your name opens the rest."""


def answer(letter, thread, about=None):
    """A project manager answers the newest note in a thread (its own, or one addressed to a bot of its team, which it answers for)."""
    name, model, _ = PMS[letter]
    talk = '\n'.join(f"{r['who']}: {r['text']}" for r in chat(thread)[-12:])
    extra = f"\nThe owner wrote this to {about['name']} ({about['role']}, {about['status']}), who cannot answer in a chat. Answer for them, from their record: what they did, said and wrote. Their own report: {(about.get('report') or 'none')[:700]}\n" if about else ''
    post(thread, name, ask_model(letter, RULES.format(name=name, L=letter, model=model, state=brief(letter)) + extra + f"\n\nThe conversation, oldest first; answer the last line:\n{talk}"))


def say(to, text):
    """A note from the owner. It goes into the chat log, and for an option's bots also into that option's folder (OWNER-MESSAGES.md),
    where every agent of the team reads it. The team's project manager answers at once."""
    text = text.strip()[:2000]
    if not text: return {'error': 'empty'}
    a = next((x for x in status()['agents'] if x['id'] == to), None)
    if not a: return {'error': 'nobody by that name'}
    post(to, 'You', text)
    if a['team'] in OPTIONS:
        with (ROUND / OPTIONS[a['team']] / 'OWNER-MESSAGES.md').open('a', encoding='utf-8') as f:
            f.write(f"\n## {time.strftime('%d %b %H:%M')}, to {a['name']} ({a['role']})\n\n{text}\n")
        threading.Thread(target=answer, args=(a['team'], to, None if to.startswith('pm-') else detail(to)), daemon=True).start()
    else: post(to, 'Claude', 'I have your note. I answer here as soon as I am next awake, usually within a minute or two.')
    return {'ok': True}


def announcer():
    """Each project manager tells the owner, in its own words, when something they are waiting for has happened."""
    done = HERE / 'announced.txt'
    while True:
        try:
            told = set(done.read_text(encoding='utf-8').split()) if done.exists() else set()
            for n in status()['news']:
                L = n.get('option')
                if n['id'] in told or L not in PMS: continue
                with done.open('a', encoding='utf-8') as f: f.write(n['id'] + '\n')
                name, model, _ = PMS[L]
                post('pm-' + L, name, ask_model(L, RULES.format(name=name, L=L, model=model, state=brief(L)) + f"\n\nNobody has asked you anything. Something the owner is waiting for has just happened: {n['text'][:400]}\nTell them now, in your own words, in at most 70 words: what happened, the one thing that matters most about it, and what you need from them."))
        except Exception: pass
        time.sleep(12)


def memory():
    class MS(ctypes.Structure):
        _fields_ = [('n', ctypes.c_ulong), ('load', ctypes.c_ulong)] + [(k, ctypes.c_ulonglong) for k in ('tp', 'ap', 'tc', 'ac', 'tv', 'av', 'ae')]
    m = MS(); m.n = ctypes.sizeof(m)
    try: ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m))
    except Exception: return None
    gb = 2 ** 30
    return {'freeGB': round(m.ap / gb, 1), 'totalGB': round(m.tp / gb, 1), 'commitGB': round((m.tc - m.ac) / gb, 1), 'limitGB': round(m.tc / gb, 1)}


PORT = 4190


def status(inner=False):
    now, events = time.time(), []
    agents = claude_agents(now) + [a for team in OPTIONS for a in codex_agents(now, events, team)]
    apply_reviews(agents, events)
    agents.sort(key=lambda a: (a['start'], a['id']))
    for i, a in enumerate(agents):
        a['name'] = NAMES[i] if i < len(NAMES) else f'{NAMES[i % len(NAMES)]}-{i // len(NAMES) + 1}'
        events.append({'t': a['start'], 'team': a['team'], 'text': f"{a['name']} started: {a['role']}", 'kind': 'start'})
        if a['status'] == 'done': events.append({'t': a['last'], 'team': a['team'], 'text': f"{a['name']} finished: {a['role']}", 'kind': 'done'})
        if a['status'] == 'fired': events.append({'t': a['firedAt'], 'team': a['team'], 'text': f"{a['name']} was fired: {a['role']}", 'kind': 'fire'})
        if a['status'] == 'lost': events.append({'t': a['last'], 'team': a['team'], 'text': f"{a['name']} was cut off: {a['role']}", 'kind': 'lost'})
    agents.append({'id': 'supervisor', 'team': 'X', 'name': 'Claude', 'role': 'supervisor (this chat)', 'station': 'supervisor', 'status': 'working',
                   'model': 'Claude Fable 5.2', 'start': min([a['start'] for a in agents] or [now]), 'last': now,
                   'doing': 'Reads every final concept, overrules reviewers, holds the build lock'})
    log = HERE / 'publisher.log'
    if log.exists() and log.stat().st_size:
        rows = [l.split('\t') for l in log.read_text(encoding='utf-8').splitlines() if l.count('\t') == 2]
        strikes = [l for l in (HERE / 'publisher-strikes.txt').read_text(encoding='utf-8').splitlines() if l.strip()] if (HERE / 'publisher-strikes.txt').exists() else []
        t = float(rows[-1][0])
        agents.append({'id': 'publisher', 'team': 'S', 'name': 'Courier', 'role': 'publisher: keeps ipgx.github.io/zero in step with the research', 'station': 'curator',
                       'status': 'working' if now - t < 900 else 'done', 'model': 'a script that runs every 5 minutes, checked by the supervisor', 'start': float(rows[0][0]), 'last': t,
                       'doing': f'{rows[-1][1]} · {rows[-1][2]}', 'health': 'active', 'healthText': f'{len(strikes)} strike on record; a second one means it is replaced.' if strikes else 'No strikes.',
                       'report': '\n'.join(strikes + ['', 'Last passes:'] + [f"{time.strftime('%H:%M', time.localtime(float(r[0])))}  {r[2]}  ({r[1]})" for r in rows[-6:]])})
    talk = chat()
    for L, (name, model, _) in PMS.items():
        mine = [r for r in talk if r['thread'] == 'pm-' + L]
        waiting = bool(mine) and mine[-1]['who'] == 'You' and now - mine[-1]['t'] < 480
        agents.append({'id': 'pm-' + L, 'team': L, 'name': name, 'role': f'project manager of Option {L}', 'station': 'pm', 'status': 'working', 'model': model + ' · live, answers you directly',
                       'start': min([a['start'] for a in agents if a['team'] == L] or [now]), 'last': mine[-1]['t'] if mine else now, 'health': 'active', 'healthText': 'Always here. Write to it below.',
                       'doing': 'Reading and answering you' if waiting else 'Ready to talk', 'said': next((r['t'] for r in reversed(mine) if r['who'] == name), 0),
                       'lastText': next((r['text'][:200] for r in reversed(mine) if r['who'] == name), '')})
    approved = [t for t, folder in OPTIONS.items() if (ROUND / folder / 'OWNER-APPROVED-BUILD.txt').exists()]
    if not inner:
        for a in agents: a.pop('firedFile', None)   # a path on this machine: for detail() only
    events.sort(key=lambda e: -e['t'])
    options = {L: option(L, agents) for L in OPTIONS}
    return {'now': now, 'agents': agents, 'events': events[:60], 'approved': approved, 'memory': memory(), 'options': options, 'news': announcements(agents, options)}


def detail(aid):
    """Everything recorded lately about one bot, for the panel that opens when it is clicked."""
    s = status(inner=True)
    a = next((x for x in s['agents'] if x['id'] == aid), None)
    if not a: return {'error': 'no such bot'}
    path = PATHS.get(aid)
    more = cached(path, codex_recent if aid.startswith('c-') else recent) if path and path.exists() else {'calls': [], 'said': '', 'files': []}
    out = {**a, 'now': s['now'], 'calls': more['calls'][-14:], 'said': more['said'], 'files': more['files'], 'report': a.get('report') or (REPORTS.get(aid) or '')[:1500]}
    if a.get('firedFile'):   # why the reviewer fired it: the review, after its verdict lines
        text = re.sub(r'(?mi)^[ *#>-]*VERDICT[^\n]*\n', '', Path(a['firedFile']).read_text(encoding='utf-8', errors='replace'))
        out['firedWhy'] = re.sub(r'[*#`]', '', text).strip()[:900]
    out.pop('firedFile', None)
    out['thread'] = chat(aid)
    out['pending'] = bool(out['thread']) and out['thread'][-1]['who'] == 'You' and time.time() - out['thread'][-1]['t'] < 480
    if aid.startswith('pm-'): out['option'] = s['options'][aid[3:]]
    if a['team'] == 'S' and a['role'].startswith('scout '):
        shots = sorted((ROUND / 'references/shots').glob(a['role'][6:] + '-*.png'), key=lambda p: -p.stat().st_mtime)
        sites = list(dict.fromkeys(re.sub(r'-[\d.]+s\.png$', '', p.name) for p in shots))
        out['captured'] = sum(1 for k in gallery.frames() if k.startswith(a['role'][6:] + '-'))   # kept and set aside
        out['picked'] = len({p['name'] for slug, p in gallery.picks().items() if slug.startswith(a['role'][6:] + '-')})
        newest = {}   # one picture for each of the six newest sites
        for p in shots: newest.setdefault(re.sub(r'-[\d.]+s\.png$', '', p.name), p)
        out['shots'] = [{'file': p.name, 'site': site.split('-', 1)[-1], 't': p.stat().st_mtime} for site, p in list(newest.items())[:6]]
    if a['team'] in OPTIONS:
        folder = ROUND / OPTIONS[a['team']]
        out['folder'] = OPTIONS[a['team']]
    return out


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=str(HERE), **k)
    def log_message(self, *a): pass
    def do_POST(self):   # the one thing this server writes: a note from the owner to a bot
        if self.path != '/say': return self.send_error(404)
        try:
            if self.headers.get('X-Token') != TOKEN or self.headers.get('Origin') not in (None, 'http://localhost:%d' % PORT, 'http://127.0.0.1:%d' % PORT): return self.send_error(403)
            data = json.loads(self.rfile.read(int(self.headers.get('Content-Length') or 0)) or b'{}')
            body, code = json.dumps(say(str(data.get('to', '')), str(data.get('text', '')))).encode(), 200
        except Exception as e: body, code = json.dumps({'error': repr(e)}).encode(), 500
        self.send_response(code); self.send_header('Content-Type', 'application/json'); self.send_header('Content-Length', str(len(body))); self.end_headers(); self.wfile.write(body)
    def do_GET(self):
        route, _, query = self.path.partition('?')
        if route.startswith(('/shots/', '/aside/')):   # the scouts' pictures live beside this folder: kept ones, and ones they set aside
            parts = Path(route).parts
            f = ROUND / 'references/shots' / parts[-1] if parts[1] == 'shots' else ROUND / 'references/Delte_This' / parts[-2] / parts[-1]
            if '..' in parts or not f.is_file(): return self.send_error(404)
            body = f.read_bytes()
            self.send_response(200); self.send_header('Content-Type', 'image/png'); self.send_header('Content-Length', str(len(body))); self.send_header('Cache-Control', 'max-age=600')
            self.end_headers(); self.wfile.write(body); return
        m = re.match(r'/option/([ABCD])/((?:look-\d/)?(?:mockup-\d+|shot|first|gesture)\.png)$', route)
        if m:
            f = ROUND / OPTIONS[m.group(1)] / 'preview' / m.group(2)
            if not f.is_file(): return self.send_error(404)
            body = f.read_bytes()
            self.send_response(200); self.send_header('Content-Type', 'image/png'); self.send_header('Content-Length', str(len(body))); self.send_header('Cache-Control', 'no-store')
            self.end_headers(); self.wfile.write(body); return
        m = re.match(r'/concept/([ABCD])$', route)
        if m:
            f = ROUND / OPTIONS[m.group(1)] / 'CONCEPT.md'
            text = f.read_text(encoding='utf-8', errors='replace') if f.exists() else 'No concept has been written yet.'
            import html as _h
            body = ('<!doctype html><meta charset="utf-8"><title>Concept, Option ' + m.group(1) + '</title><body style="margin:0;padding:24px;background:#0e1014;color:#ebe9e4;font:16px/1.55 system-ui,sans-serif">'
                    '<pre style="white-space:pre-wrap;max-width:90ch;margin:auto;font:inherit">' + _h.escape(text) + '</pre>').encode('utf-8')
            self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(body)))
            self.end_headers(); self.wfile.write(body); return
        if route == '/sites':
            body = gallery.page().encode('utf-8')
            self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(body))); self.send_header('Cache-Control', 'no-store')
            self.end_headers(); self.wfile.write(body); return
        if route in ('/', '/index.html'):   # the page, with the token it must send back with every note
            body = (HERE / 'index.html').read_text(encoding='utf-8').replace('__TOKEN__', TOKEN).encode('utf-8')
            self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(body))); self.send_header('Cache-Control', 'no-store')
            self.end_headers(); self.wfile.write(body); return
        if not route.startswith('/vendor/') and route not in ('/status.json', '/agent.json'): return self.send_error(404)   # nothing else in this folder is served
        if route.startswith('/vendor/'): return super().do_GET()
        from urllib.parse import unquote
        arg = unquote(query.partition('id=')[2].split('&')[0])
        try: body, code = json.dumps(status() if route == '/status.json' else detail(arg)).encode(), 200
        except Exception as e: body, code = json.dumps({'error': repr(e)}).encode(), 500
        self.send_response(code)
        self.send_header('Content-Type', 'application/json'); self.send_header('Cache-Control', 'no-store'); self.send_header('Content-Length', str(len(body)))
        self.end_headers(); self.wfile.write(body)


if __name__ == '__main__':
    if '--once' in sys.argv:
        s = status()
        assert len({a['name'] for a in s['agents']}) == len(s['agents']), 'two bots share a name'
        assert all(a['station'] and a['status'] in ('working', 'done', 'fired', 'lost') for a in s['agents'])
        for team in 'SABCDX':
            mine = [a for a in s['agents'] if a['team'] == team]
            print(team, {k: sum(1 for a in mine if a['status'] == k) for k in ('working', 'done', 'fired', 'lost')})
            for a in mine:
                if a['status'] in ('working', 'fired'): print('   ', a['status'], a['name'], '|', a['role'], '|', a.get('health', ''), '|', a['doing'][:70])
        w = next((a for a in s['agents'] if a['status'] == 'working' and a['team'] != 'X' and a['station'] != 'pm'), None) or next(a for a in s['agents'] if a['status'] == 'done')   # nobody may be working
        d = detail(w['id'])
        assert d['calls'], 'a bot should have recent actions'
        for kind in ('done', 'fired'):
            x = next((a for a in s['agents'] if a['status'] == kind), None)
            if x: print(' ', kind, x['name'], '| report:', detail(x['id'])['report'][:70].replace('\n', ' '), '| fired why:', detail(x['id']).get('firedWhy', '')[:60].replace('\n', ' '))
        print('detail of', d['name'], '| actions', len(d['calls']), '| captured sites', d.get('captured'), '| last words:', d['said'][:90].replace('\n', ' '))
        for o in s['options'].values(): print('  option', o['id'], '|', o['stage'], '|', o['title'][:40], '|', o['sentence'][:70], '| preview', o['preview'], len(o['mockups']))
        for n in s['news']: print('  news', n['id'], '|', n['name'], '|', n['text'][:110].replace('\n', ' '))
        print('events:', len(s['events']), '| newest:', s['events'][0]['text'] if s['events'] else None, '| memory:', s['memory'], '| approved:', s['approved'])
    else:
        PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 4190
        print(f'swarm view on http://localhost:{PORT}', flush=True)
        threading.Thread(target=announcer, daemon=True).start()
        ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
