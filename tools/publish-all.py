"""Stage the two public sites that sit beside ZERO (the reference board), from the folders on this machine.

  one             round 2: the previews of options A, B and C, with the round's documents
  zero-point-one  round 1: the three first websites, kept as the record

    python tools/publish-all.py            stage both under ../_publish/ and print what went in
    python tools/publish-all.py one        stage just that one
    python tools/publish-all.py --check    stage, then fail if anything private is in the staged text

Only named files and folders are copied (a list of what goes in, not of what stays out), because the working folders also hold
raw agent logs, scratch files, retired files and screenshots that show this machine's town or internet address.
Paths on this machine are rewritten so the account name is not published. Every staged page links to all three sites."""
import html, re, shutil, sys, time
from pathlib import Path

R2 = Path(__file__).resolve().parent.parent          # round-2
BIO = R2.parent                                      # round 1 lives beside it
OUT = BIO / '_publish'
SITES = {'zero': 'https://ipgx.github.io/zero/', 'zero-point-one': 'https://ipgx.github.io/zero-point-one/', 'one': 'https://ipgx.github.io/one/'}
NAMES = {'zero': ('ZERO', 'the reference board: every website gathered'), 'zero-point-one': ('ZERO POINT ONE', 'round 1: the three first websites'), 'one': ('ONE', 'round 2: the previews and how they were made')}
OPTIONS = [('option-a-fable', 'A', 'LIFE', 'Claude Fable 5.2'), ('option-b-opus', 'B', 'MASS', 'Claude Opus 5.5'), ('option-c-gpt', 'C', 'TIME', 'GPT 6.3 Astra'), ('option-d-opus56', 'D', 'TENSION', 'Claude Opus 5.6')]
ROUND_1 = OPTIONS[:3]   # the fourth option joined in round 2
NOTE = {'A': 'its preview by GPT 6.3 Astra'}
SKIP = {'Delte_This', '_scratch', '_swarm', '_work', 'node_modules', '.git', '.claude', '__pycache__', 'tools'}
TEXT = {'.md', '.txt', '.sh', '.py', '.mjs', '.cjs'}
PRIVATE = (r'USER', r'@gmail', r'\b(?:\d{1,3}\.){3}\d{1,3}\b(?!\s*(?:mi|km|mph|%|px|s\b))', 'Lockhart', r'bitch', r'\bshit', r'fuck')
NEVER = ('OWNER-MESSAGES.md', 'OWNER-REPLIES.md', 'chat.jsonl', '.token', 'announced.txt')   # files that must not be staged at all
ALLOWED_IPS = ('127.0.0.1', '0.0.0.0')

PILL = ('<nav aria-label="The three sites" style="position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:2147483000;display:flex;flex-direction:column;gap:2px;font:11px/1 system-ui,sans-serif;'
        'background:rgba(10,12,16,.8);border:1px solid rgba(255,255,255,.28);border-right:0;border-radius:8px 0 0 8px;padding:5px 4px;text-align:center">'
        + ''.join(f'<a href="{SITES[k]}" title="{NAMES[k][1]}" style="color:#fff;text-decoration:none;padding:3px 7px">{t}</a>' for k, t in (('zero', 'ZERO'), ('zero-point-one', '0.1'), ('one', 'ONE'))) + '</nav>')


def scrub(text):
    """Paths on this machine, without the account name."""
    text = re.sub(r'(?:[Cc]:(?:\\\\|\\|/)+Users(?:\\\\|\\|/)+USER|~)', '~', text)
    return re.sub(r'USER', 'USER', text)   # also inside folder names such as C--Users-...


def take(src, dst):
    """Copy one file or a whole folder, leaving out working folders; rewrite machine paths in documents and scripts."""
    if not src.exists(): return 0
    if src.is_dir():
        return sum(take(p, dst / p.name) for p in sorted(src.iterdir()) if p.name not in SKIP and not p.name.endswith('.log'))
    dst.parent.mkdir(parents=True, exist_ok=True); WROTE.add(dst)
    if src.suffix.lower() in TEXT:
        dst.write_bytes(scrub(src.read_text(encoding='utf-8', errors='replace')).encode('utf-8'))
    elif not dst.exists() or dst.stat().st_size != src.stat().st_size or dst.stat().st_mtime < src.stat().st_mtime: shutil.copy2(src, dst)
    return 1


def pill(root):
    """Every page of an experience gets the small three-site link in its corner."""
    n = 0
    for p in root.rglob('*.html'):
        if p.parent == root: continue                     # the hub has the full bar instead
        t = p.read_text(encoding='utf-8', errors='replace')
        if 'aria-label="The three sites"' in t: t = re.sub(r'<nav aria-label="The three sites".*?</nav>', '', t, flags=re.S)
        i = t.lower().rfind('</body>')
        p.write_bytes((t[:i] + PILL + t[i:] if i >= 0 else t + PILL).encode('utf-8')); n += 1
    return n


def hub(site, title, lead, body):
    bar = ' '.join(f'<a class="{"here" if k == site else ""}" href="{SITES[k]}"><b>{NAMES[k][0]}</b><span>{NAMES[k][1]}</span></a>' for k in SITES)
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title>
<style>
body{{margin:0;padding:22px;background:#0e1014;color:#ebe9e4;font:16px/1.5 system-ui,"Segoe UI",sans-serif}}
main{{max-width:1180px;margin:auto}} h1{{font-size:28px;margin:18px 0 6px}} h2{{font-size:20px;margin:34px 0 8px;border-top:1px solid #2c313b;padding-top:16px}}
p{{margin:0 0 10px;max-width:78ch}} small,.dim{{color:#a9a6a0}} a{{color:#9fc7ff}}
.bar{{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}}
.bar a{{display:block;border:1px solid #2c313b;border-radius:10px;padding:10px 14px;text-decoration:none;color:#ebe9e4}} .bar a.here{{border-color:#ebe9e4;background:#171b22}}
.bar span{{display:block;color:#a9a6a0;font-size:14px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px}} .card{{border:1px solid #2c313b;border-radius:12px;padding:14px}}
.card img{{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:6px;display:block;background:#222}} .card h3{{margin:10px 0 4px;font-size:18px}}
.go{{display:inline-block;margin:6px 8px 0 0;padding:5px 12px;border:1px solid #8a909c;border-radius:8px;text-decoration:none;color:#ebe9e4}}
ul{{padding-left:20px;margin:6px 0}}
</style></head><body><main>
<nav class="bar" aria-label="The three sites">{bar}</nav>
<h1>{html.escape(title)}</h1>
<p>{lead}</p>
{body}
<p class="dim" style="margin-top:40px">Updated {time.strftime("%d %B %Y")}.</p>
</main></body></html>'''


WROTE = set()


def fresh(name):
    """The staging folder, kept in place with its git history. Files written in this run are remembered; settle() moves the rest aside."""
    d = OUT / name
    d.mkdir(parents=True, exist_ok=True)
    WROTE.clear()
    return d


def settle(d):
    """Move aside (never delete) whatever is in the staging folder but was not written in this run."""
    stale = [p for p in d.rglob('*') if p.is_file() and '.git' not in p.relative_to(d).parts and p not in WROTE]
    for p in stale:
        to = OUT / 'Delte_This' / d.name / p.relative_to(d); to.parent.mkdir(parents=True, exist_ok=True); shutil.move(str(p), to)
    return len(stale)


def zero_point_one():
    d = fresh('zero-point-one'); n = 0; cards = []
    for folder, letter, _, model in ROUND_1:
        src = BIO / folder
        for part in ('assets', 'css', 'data', 'films', 'js', 'vendor', 'index.html', 'map.html', 'DESIGN-NOTES.md', 'shot-desktop.png', 'shot-phone.png'):
            n += take(src / part, d / folder / part)
        notes = f' · <a href="https://github.com/ipgx/zero-point-one/blob/main/{folder}/DESIGN-NOTES.md">the designer\'s notes</a>' if (src / 'DESIGN-NOTES.md').exists() else ''
        cards.append(f'<div class="card"><a href="{folder}/"><img src="{folder}/shot-desktop.png" alt="Option {letter}, first screen"></a><h3>Option {letter}</h3><p class="dim">Built by {model}</p>'
                     f'<a class="go" href="{folder}/">Open the website</a><a class="go" href="{folder}/map.html">Its studies map</a><p><small>{notes.lstrip(" ·")}</small></p></div>')
    n += take(BIO / 'BRIEF.md', d / 'BRIEF.md')
    for f in ('GRAPH_REPORT.md', 'graph.html'): n += take(BIO / 'graphify-out' / f, d / 'graph' / f)
    body = (f'<div class="grid">{"".join(cards)}</div>'
            '<h2>What this round was</h2><p>Three models were each asked to redesign one portfolio website for a transportation planner, from one brief. '
            'All three came back as the same kind of page with a different skin, and the owner rejected the round. It is kept here as the record of where the work started. '
            'Round 2 threw the page away and started from one true idea for each option: see <a href="' + SITES['one'] + '">ONE</a>.</p>'
            '<ul><li><a href="https://github.com/ipgx/zero-point-one/blob/main/BRIEF.md">The brief the three designers were given</a></li>'
            '<li><a href="graph/graph.html">A knowledge graph of the three builds</a> · <a href="https://github.com/ipgx/zero-point-one/blob/main/graph/GRAPH_REPORT.md">its report</a></li></ul>')
    (d / 'index.html').write_bytes(hub('zero-point-one', 'ZERO POINT ONE · round 1', 'The three first websites. Each is complete and runs here.', body).encode('utf-8'))
    (d / 'README.md').write_bytes(('# ZERO POINT ONE\n\nRound 1 of a portfolio redesign: three complete websites, one from each of three models, built from the same brief. The owner rejected all three as the same kind of page with a different skin. They are kept as the record.\n\n'
        f'- Live: {SITES["zero-point-one"]}\n- Round 2 (the previews and how they were made): {SITES["one"]}\n- The reference board: {SITES["zero"]}\n\n'
        '| Folder | Built by |\n|---|---|\n' + ''.join(f'| `{f}/` | {m} |\n' for f, _, _, m in ROUND_1) + '\n`BRIEF.md` is the brief the designers were given. `graph/` holds a knowledge graph of the three builds.\n').encode('utf-8'))
    (d / '.nojekyll').write_bytes(b'')
    WROTE.update({d / 'index.html', d / 'README.md', d / '.nojekyll'})
    return d, n, pill(d), settle(d)


def concept(folder):
    f = R2 / folder / 'CONCEPT.md'
    if not f.exists(): return '', ''
    t = f.read_text(encoding='utf-8', errors='replace')
    title = re.search(r'(?m)^# (.+)$', t)
    part = re.search(r'(?ms)^## *\d*\.? *The sentence[^\n]*\n(.*?)(?=^## |\Z)', t)
    line = next((l for l in (part.group(1) if part else '').splitlines() if l.strip()), '')
    return re.sub(r'^Concept:\s*(.)', lambda m: m.group(1).upper(), re.sub(r'[*_`]', '', title.group(1)).strip()) if title else '', re.sub(r'[*_`>]', '', line).strip()


def one():
    d = fresh('one'); n = 0; cards = []
    for part in ('BRIEF.md', 'HOLD-BUILD.md', 'PROCESS.md', 'prompts', 'run-option-c.sh', 'run-gpt.sh'): n += take(R2 / part, d / part)
    for f in ('shoot.mjs', 'option-gated.workflow.js', 'publish-all.py'): n += take(R2 / 'tools' / f, d / 'tools' / f)
    for f in ('server.py', 'gallery.py', 'publish.sh', 'index.html', 'vendor'): n += take(R2 / 'swarm-view' / f, d / 'swarm-view' / f)
    ref = R2 / 'references'
    for f in ['BOARD.md', 'board.html'] + [p.name for p in ref.glob('scout-*.md')]: n += take(ref / f, d / 'references' / f)
    used = set(re.findall(r'shots/([\w.-]+\.png)', (ref / 'board.html').read_text(encoding='utf-8', errors='replace'))) if (ref / 'board.html').exists() else set()
    for f in sorted(used): n += take(ref / 'shots' / f, d / 'references' / 'shots' / f)     # only the pictures the board itself shows
    blob = 'https://github.com/ipgx/one/blob/main/'
    for folder, letter, seed, model in OPTIONS:
        src = R2 / folder
        pv = src / 'preview'
        ready = (pv / 'index.html').exists() and (pv / 'shot.png').exists()
        looks = [k.name for k in sorted(pv.glob('look-*')) if (k / 'index.html').exists() and (k / 'first.png').exists()] if pv.exists() else []   # a look counts once its maker has captured it
        docs_ = ('OPTION.md', 'CONCEPT.md', 'PRINCIPLES.md', 'BUILD-PLAN.md', 'BUILD-LOG.md', 'DESIGN-NOTES.md', 'SUMMARY.md', 'research', 'concepts', 'reviews', 'critique')
        site_ = ('preview', 'assets', 'css', 'data', 'films', 'js', 'vendor', 'shots', 'index.html', 'plain.html', 'map.html')   # what a preview needs to run: only once there is one to open
        for part in docs_ + (site_ if ready or looks else ()):
            n += take(src / part, d / folder / part)
        n += take(src / '_swarm' / 'progress.txt', d / folder / 'PROGRESS.txt')
        title, line = concept(folder)
        # the preview's strongest frame; until there is one, the first sight of the look the reviewer chose
        won = re.search(r'WINNER: (look-\d)', (src / 'reviews/preview-look.md').read_text(encoding='utf-8', errors='replace')) if (src / 'reviews/preview-look.md').exists() else None
        best = won.group(1) if won and won.group(1) in looks else looks[0] if looks else None
        page, shot = ('preview/', 'preview/shot.png') if ready else (f'preview/{best}/', f'preview/{best}/first.png') if best else (None, None)
        pic = f'<a href="{folder}/{page}"><img src="{folder}/{shot}" alt="Option {letter}: the strongest frame so far"></a>' if shot else '<div class="card-empty dim">No picture yet.</div>'
        docs = ' · '.join(f'<a href="{blob}{folder}/{f}">{label}</a>' for f, label in (('CONCEPT.md', 'concept'), ('PRINCIPLES.md', 'principles'), ('BUILD-PLAN.md', 'build plan'), ('SUMMARY.md', 'summary')) if (src / f).exists())
        dirs = ' · '.join(f'<a href="https://github.com/ipgx/one/tree/main/{folder}/{f}">{f}</a>' for f in ('research', 'concepts', 'reviews', 'critique') if (src / f).exists() and any((src / f).iterdir()))
        cards.append(f'<div class="card">{pic}<h3>Option {letter} · {seed}</h3><p class="dim">{model}{"; " + NOTE[letter] if letter in NOTE else ""}</p>'
                     + (f'<p><b>{html.escape(title)}</b><br>{html.escape(line)}</p>' if title else '<p class="dim">Its team is in research.</p>' if not any((src / 'concepts').glob('concept-*.md')) else '<p class="dim">Its concept is still being chosen.</p>')
                     + (f'<a class="go" href="{folder}/preview/">Open the preview</a>' if ready else f'<p class="dim">Three rival looks are ready; the reviewer chose {best.replace("-", " ")}. The full preview is not made yet.</p>' if best else '<p class="dim">Its preview is being made.</p>' if pv.exists() else '<p class="dim">Its preview comes after the concept.</p>')
                     + ''.join(f'<a class="go" href="{folder}/preview/{k}/">{k.replace("-", " ")}</a>' for k in looks)
                     + f'<p><small>{docs}<br>{dirs}</small></p></div>')
    body = (f'<div class="grid">{"".join(cards)}</div>'
            '<h2>How to read a preview</h2><p>A preview is a quick sketch of the idea, made so the owner can judge it before anything is built: the first sight, one gesture, what the visitor finds out. '
            'It is not the website. Use Next and Back where a page offers them, and drag where it asks for your hand. "Look 1, 2, 3" are rival sketches of the same idea; a reviewer picked one to build the preview from.</p>'
            '<h2>How this was made</h2><p>Each option had its own team of agents on one model: six researchers, three rival concept writers, a director, a red team, and a reviewer after every job who could fire the agent and have it replaced. '
            'Several were fired. Nothing is built before the owner approves.</p>'
            f'<ul><li><a href="{blob}PROCESS.md">The whole process, step by step</a></li><li><a href="{blob}BRIEF.md">The brief</a> and <a href="https://github.com/ipgx/one/tree/main/prompts">every role\'s instructions</a></li>'
            f'<li><a href="references/board.html">The ranked reference board</a> (<a href="{blob}references/BOARD.md">the curator\'s notes</a>; every site gathered is on <a href="{SITES["zero"]}">ZERO</a>)</li>'
            f'<li><a href="https://github.com/ipgx/one/tree/main/swarm-view">The live floor</a>: the page the owner used to watch the agents and talk to each option\'s project manager</li></ul>')
    (d / 'index.html').write_bytes(hub('one', 'ONE · round 2', 'Four options for one portfolio, each from one true idea about how people move. These are previews for the owner to judge. The builds come after.', body).encode('utf-8'))
    (d / 'README.md').write_bytes(('# ONE\n\nRound 2 of a portfolio redesign for a transportation planner: four options, each built by a team of agents on one model, each from one true idea about how people move. This repository holds the previews and the whole record of how they were made.\n\n'
        f'- Live: {SITES["one"]}\n- Round 1 (the three first websites): {SITES["zero-point-one"]}\n- The reference board (every website gathered): {SITES["zero"]}\n\n'
        '| Option | Folder | Model | Seed |\n|---|---|---|---|\n' + ''.join(f'| {l} | `{f}/` | {m} | {s} |\n' for f, l, s, m in OPTIONS)
        + '\nIn each option folder: `CONCEPT.md`, `PRINCIPLES.md`, `BUILD-PLAN.md`, `research/`, `concepts/`, `reviews/` (the reviewers\' verdicts, firings included), `critique/`, and `preview/`.\n\n'
          '`BRIEF.md` is the brief, `prompts/` holds every role\'s instructions, `PROCESS.md` tells how the round ran, `references/` is the ranked board, `tools/` and `swarm-view/` are the scripts that ran it.\n\n'
          'Left out on purpose: raw agent logs, scratch and retired files, the owner\'s private notes to the teams, and screenshots that show the capture machine\'s location.\n').encode('utf-8'))
    (d / '.nojekyll').write_bytes(b'')
    WROTE.update({d / 'index.html', d / 'README.md', d / '.nojekyll'})
    return d, n, pill(d), settle(d)


def private(root):
    """Lines in staged documents and scripts that must not be published."""
    hits = [f'{p.relative_to(root)}: a private file was staged' for p in root.rglob('*') if p.name in NEVER]
    for p in root.rglob('*'):
        if p.name in ('publish-all.py', 'gallery.py'): continue   # they hold these very word lists
        if not p.is_file() or '.git' in p.parts or p.suffix.lower() not in TEXT | {'.html', '.json'} or p.stat().st_size > 3_000_000: continue
        if any(x in p.parts for x in ('data', 'vendor', 'assets', 'films', 'graph')): continue
        t = p.read_text(encoding='utf-8', errors='replace')
        for rx in PRIVATE:
            for m in re.finditer(rx, t):
                if m.group(0) in ALLOWED_IPS or re.match(r'\d+\.\d+\.\d+\.\d+$', m.group(0)) and (m.group(0).startswith(('0.', '1.', '2.', '3.')) and t[max(0, m.start() - 12):m.start()].lower().rstrip().endswith(('v', 'version', 'r', 'three', '@'))): continue
                hits.append(f'{p.relative_to(root)}: {t[max(0, m.start() - 40):m.end() + 30]!r}')
    return hits


if __name__ == '__main__':
    only = [a for a in sys.argv[1:] if not a.startswith('-')]   # e.g. one: stage just that site
    for build in (zero_point_one, one):
        if only and build.__name__.replace('_', '-') not in only: continue
        d, n, pills, stale = build()
        size = sum(p.stat().st_size for p in d.rglob('*') if p.is_file() and '.git' not in p.parts)
        big = [f'{p.relative_to(d)} {p.stat().st_size >> 20} MB' for p in d.rglob('*') if p.is_file() and p.stat().st_size > 45_000_000]
        print(f'{d.name}: {n} files, {size >> 20} MB, corner links on {pills} pages, {stale} stale files moved aside; files over 45 MB: {big}')
        if '--check' in sys.argv:
            hits = private(d)
            print(f'  private-text check: {len(hits)} hit(s)'); [print('   ', h[:230]) for h in hits[:14]]
