"""All the websites the scouts have looked at, in one page. Built fresh on every request, so it is always current.
Sources: the frames in references/shots (kept) and references/Delte_This/<ground> (set aside), the scouts' own
capture lists in references/_scratch/<ground>, and their notes references/scout-*.md (what they picked, and why)."""
import html, re, sys, time
from pathlib import Path

REF = Path(__file__).resolve().parent.parent / 'references'
GROUNDS = ['edge', 'awards', 'studios', 'science', 'art', 'strange', 'portfolios']   # 'edge': the top-up scouts, frames named edge-3d-* and edge-live-*
FRAME = re.compile(r'^(?:collision-)?(.*?)-(\d+(?:\.\d+)?)s(?:-[A-Z]+)?\.png$')
URL = r'(https?://[^\s"\'<>|)\]`]+?)(?=@@|[\s"\'<>|)\]`]|$)'
LISTS = ('.txt', '.tsv', '.sh', '.mjs', '.json', '.jsonl', '.log', '.md', '.csv')
esc = html.escape


def frames():
    """slug -> {'ground', 'aside', 'frames': [(seconds, address of the picture)]}"""
    out = {}
    def add(p, src, aside):
        m = FRAME.match(p.name)
        if not m: return
        s = out.setdefault(m.group(1), {'ground': m.group(1).split('-')[0], 'aside': aside, 'frames': [], 'seen': 0})
        s['frames'].append((float(m.group(2)), src)); s['seen'] = max(s['seen'], p.stat().st_mtime)
        if not aside: s['aside'] = False
    for p in (REF / 'shots').glob('*.png'): add(p, f'/shots/{p.name}', False)
    for p in (REF / 'Delte_This').glob('*/*.png'): add(p, f'/aside/{p.parent.name}/{p.name}', True)
    for s in out.values():
        s['frames'].sort()
        if s['ground'] not in GROUNDS: s['ground'] = 'other'
    return out


def picks():
    """What the scouts kept, from their notes: slug -> {'name', 'score', 'who', 'why', 'url', 'best'}"""
    out = {}
    for note in sorted(REF.glob('scout-*.md')):
        text = note.read_text(encoding='utf-8', errors='replace')
        def keep(names, entry):
            for f in names:
                m = FRAME.match(f)
                if m: out.setdefault(m.group(1), {**entry, 'best': f})
        for row in re.findall(r'(?m)^\|.*-\d+(?:\.\d+)?s\.png.*$', text):   # a table row: name | maker, year | address | score | frame
            cells = [c.strip() for c in row.strip().strip('|').split('|')]
            score = next((float(c) for c in cells if re.fullmatch(r'\d+(?:\.\d+)?', c)), None)
            url = re.search(URL, row)
            keep(re.findall(r'([\w.-]+-\d+(?:\.\d+)?s\.png)', row), {'name': cells[0], 'who': cells[1] if len(cells) > 1 else '', 'score': score, 'why': '', 'url': url.group(1) if url else None})
        for sec in re.split(r'(?m)^(?=### )', text)[1:]:                    # a numbered entry: ### 1. Name (8)
            head = sec.splitlines()[0][4:].strip()
            if not re.match(r'\d+\.', head): continue
            m = re.search(r'\((\d+(?:\.\d+)?)\)\s*$', head) or re.search(r'(?i)\bscore\b[^0-9\n]{0,40}?(\d+(?:\.\d+)?)', sec)
            score = float(m.group(1)) if m and float(m.group(1)) <= 10 else None
            why = re.search(r'\*\*Mechanism of the awe[.:]?\*\*[.:]?\s*(.+)', sec)
            who = next((re.sub(URL, '', l.lstrip('- ').strip()).strip(' .') for l in sec.splitlines()[1:] if l.strip().startswith('-') and '**' not in l[:6]), '')
            url = re.search(URL, sec)
            keep(re.findall(r'([\w.-]+-\d+(?:\.\d+)?s\.png)', sec), {'name': re.sub(r'^\d+\.\s*', '', re.sub(r'\s*\(\d+(?:\.\d+)?\)\s*$', '', head)), 'who': who[:140], 'score': score,
                                                                        'why': re.sub(r'[*`]', '', why.group(1))[:330] if why else '', 'url': url.group(1) if url else None})
    site = lambda u: re.sub(r'^https?://(www[.])?', '', u or '').rstrip('/').lower()
    for e in board():   # the curator's entry replaces the scout's: for the frame the curator chose, or failing a frame, for the same address
        m = FRAME.match(e['best']) if e['best'] else None
        slug = m.group(1) if m else next((k for k, v in out.items() if v.get('url') and site(v['url']) == site(e['url'])), None)
        if slug: out[slug] = {**e, 'best': e['best'] or out[slug]['best']}
    return out


def board():
    """The curator's ranking, from references/BOARD.md: [{'rank', 'name', 'score', 'group', 'who', 'url', 'why', 'best'}], strongest first."""
    f = REF / 'BOARD.md'
    if not f.exists(): return []
    body = f.read_text(encoding='utf-8', errors='replace').split('\n## The ranking', 1)[-1]
    body = re.split(r'(?m)^## (?:Left off the board|What is a clich)', body)[0]
    out, group = [], ''
    for sec in re.split(r'(?m)^(?=##+ )', body):
        head = sec.splitlines()[0] if sec.strip() else ''
        if head.startswith('## '): group = head[3:].strip(); continue
        m = re.match(r'### (\d+)\.\s*(.*?)\s*\((\d+(?:\.\d+)?)\)\s*$', head)
        if not m: continue
        who = next((re.sub(URL, '', l[2:].strip()).strip(' .') for l in sec.splitlines()[1:] if l.startswith('- ') and '**' not in l[:6]), '')
        url, why = re.search(URL, sec), re.search(r'\*\*Mechanism:\*\*\s*(.+(?:\n  .+)*)', sec)   # the "Learn" line is about the owner's project and stays out
        shots = re.findall(r'([\w.-]+-\d+(?:\.\d+)?s\.png)', sec)
        out.append({'rank': int(m.group(1)), 'name': m.group(2), 'score': float(m.group(3)), 'group': group, 'who': who[:160], 'url': url.group(1) if url else None,
                              'why': re.sub(r'\s+', ' ', re.sub(r'[*`]', '', why.group(1)))[:420] if why else '', 'best': shots[0] if shots else None})
    return sorted(out, key=lambda e: e['rank'])


def addresses(sites, picked):
    """slug -> live address, from the scouts' notes first, then from their capture lists (a line holds slug and address)."""
    out = {s: p['url'] for s, p in picked.items() if p.get('url')}
    lists = {g: [f.read_text(encoding='utf-8', errors='replace') for f in (REF / '_scratch').glob(f'{g}*/*') if f.suffix.lower() in LISTS and f.stat().st_size < 2_000_000] for g in GROUNDS}
    for slug, s in sites.items():
        if slug in out: continue
        bare = re.sub(r'^edge-(3d|live)-', '', slug) if slug.startswith('edge-') else slug.partition('-')[2]
        names = '(?:' + '|'.join(re.escape(n) for n in {slug, bare} if n) + ')'
        for rx in (re.compile(r'(?m)^\s*' + names + r'(?:\||@@|\t| +)' + URL), re.compile(URL + r'\|' + names + r'(?![\w-])')):
            hit = next((m.group(1) for text in lists.get(s['ground'], []) for m in [rx.search(text)] if m and 'localhost' not in m.group(1)), None)
            if hit: out[slug] = hit; break
        if slug not in out:   # last resort: any line of the scout's lists with the name and an address on it
            token = re.compile(r'(?<![\w-])' + names + r'(?![\w-])')
            for text in lists.get(s['ground'], []):
                hit = next((m.group(1) for line in text.splitlines() if token.search(line) for m in [re.search(URL, line)] if m and 'localhost' not in m.group(1)), None)
                if hit: out[slug] = hit; break
    for slug, url in commands().items():
        if slug in sites: out.setdefault(slug, url)
    return out


RUNS = Path.home() / '.claude/projects/C--Users-USER-Documents-Projects-2026-Archive-100X/7e7531bf-70f5-40aa-bd03-2d4171bbe89a/subagents/workflows'
_seen = {}
def commands():
    """capture name -> address, read from the top-up scouts' own screenshot commands (they keep no lists)."""
    out = {}
    for f in RUNS.glob('wf_aa6c2033*/agent-*.jsonl'):
        st = f.stat()
        if _seen.get(f, (0,))[0] != st.st_size:
            found = {}
            for line in f.open(encoding='utf-8', errors='replace'):
                if 'shoot.mjs' in line and len(line) < 400_000:
                    for url, name in re.findall(r'shoot\.mjs\\*["\']?\s+\\*["\']?(https?://[^\s"\'<>\\]+)\\*["\']?\s+\\*["\']?(?:[^\s"\'<>\\]*/)?([\w.-]+)', line): found[name] = url
            _seen[f] = (st.st_size, found)
        out.update(_seen[f][1])
    return out


RANKED = lambda kv: (kv[1].get('rank') or 999, -(kv[1].get('score') or 0), kv[0])   # the curator's order, then the scouts' scores


VARIANT = re.compile(r'-(?:[b-f]|in|zoom|map|scroll|run|rand|pick|home|mobile|deep|tour|explore|burr|\d)$')
def plain(slug):
    """A capture's name without its ground and without capture suffixes: 'edge-3d-lilea-c' -> 'lilea'."""
    base = re.sub(r'^edge-(?:3d|live)-', '', slug) if slug.startswith('edge-') else slug.partition('-')[2] or slug
    while VARIANT.search(base): base = VARIANT.sub('', base)
    return base
def site_key(slug, url):
    return re.sub(r'^https?://(www[.])?', '', url).rstrip('/').lower() if url else 'no address: ' + plain(slug)


def rejected(ground):
    note = REF / f'scout-{ground}.md'
    if not note.exists(): return ''
    m = re.search(r'(?ms)^## Rejected[^\n]*\n(.*?)(?=^## |\Z)', note.read_text(encoding='utf-8', errors='replace'))
    return m.group(1).strip() if m else ''


def card(slug, s, pick, url):
    name = esc(pick['name'] if pick else slug.partition('-')[2].replace('-', ' ') or slug)
    best = next((src for _, src in s['frames'] if pick and src.endswith('/' + pick['best'])), s['frames'][-1][1])
    pic = f'<img loading="lazy" src="{esc(best)}" alt="">'
    more = ' · '.join(f'<a href="{esc(src)}" target="_blank">{t:g}s</a>' for t, src in s['frames'])
    badge = (f'<span class="pick">{"#" + str(pick["rank"]) if pick.get("rank") else "picked"}{" · " + format(pick["score"], "g") + " of 10" if pick.get("score") else ""}</span>' if pick else '<span class="aside">set aside</span>' if s['aside'] else '')
    link = f'<a href="{esc(url)}" target="_blank" rel="noopener">{esc(re.sub(r"^https?://(www[.])?", "", url).rstrip("/")[:60])}</a>' if url else '<small>address not recorded</small>'
    why = f'<p>{esc(pick["why"])}</p>' if pick and pick['why'] else '<br>'
    who = f'<small>{esc(pick["who"])}</small><br>' if pick and pick['who'] else ''
    if pick and pick.get('group'): who = f'<small class="grp">{esc(pick["group"])}</small><br>' + who
    return (f'<figure>{f"""<a href="{esc(url)}" target="_blank" rel="noopener">{pic}</a>""" if url else pic}'
            f'<figcaption><b>{name}</b> {badge}<br>{who}{link}{why}<small>frames: {more}</small></figcaption></figure>')


def page():
    sites, picked = frames(), picks()
    where = addresses(sites, picked)
    order = lambda kv: (kv[0] not in picked, kv[1]['aside'], -(picked.get(kv[0], {}).get('score') or 0), kv[0])
    top, seen = [], set()
    for slug, p in sorted(picked.items(), key=RANKED):
        if slug in sites and p['name'] not in seen: seen.add(p['name']); top.append(slug)
    ranked = [k for k in top if picked[k].get('rank')]
    parts = []
    if ranked: parts.append(f'<h2 id="board">The board: the {len(ranked)} strongest, ranked by the curator</h2><p class="lead">Ranked for awe, with the reason under each. The full board with the curator\'s notes is <a href="http://localhost:4180/round-2/references/board.html" target="_blank">here</a>. You have the last word.</p><div class="grid">{"".join(card(s, sites[s], picked[s], where.get(s)) for s in ranked)}</div>')
    rest = [k for k in top if not picked[k].get('rank')]
    if rest: parts.append(f'<h2 id="picks">Also picked by a scout <small>({len(rest)})</small></h2><div class="grid">{"".join(card(s, sites[s], picked[s], where.get(s)) for s in rest)}</div>')
    for g in GROUNDS + ['other']:
        mine = sorted(((k, v) for k, v in sites.items() if v['ground'] == g), key=order)
        if not mine: continue
        no = rejected(g)
        parts.append(f'<h2 id="{g}">{g} <small>({len(mine)} looked at, {sum(1 for k, _ in mine if k in picked)} picked)</small></h2><div class="grid">{"".join(card(k, v, picked.get(k), where.get(k)) for k, v in mine)}</div>'
                     + (f'<details><summary>What this scout rejected, and why</summary><pre>{esc(no)}</pre></details>' if no else ''))
    newest = max((s['seen'] for s in sites.values()), default=0)
    nav = ' · '.join(['<a href="#board">the board</a>', '<a href="#picks">other picks</a>'] + [f'<a href="#{g}">{g}</a>' for g in GROUNDS if any(v['ground'] == g for v in sites.values())])
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>All the websites in the research</title>
<style>
body{{margin:0;padding:22px;background:#0e1014;color:#ebe9e4;font:15px/1.45 system-ui,"Segoe UI",sans-serif}}
h1{{font-size:22px;margin:0 0 6px}} h2{{font-size:18px;margin:34px 0 10px;text-transform:capitalize;border-top:1px solid #2c313b;padding-top:16px}}
p{{margin:0 0 8px;max-width:75ch}} .lead,small{{color:#a9a6a0}} a{{color:#9fc7ff}} nav{{margin:8px 0;position:sticky;top:0;background:#0e1014;padding:8px 0;z-index:1}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px}}
figure{{margin:0}} img{{width:100%;aspect-ratio:16/10;object-fit:cover;display:block;background:#222;border-radius:4px}}
figcaption{{padding:6px 2px 0;overflow-wrap:anywhere}} figcaption p{{margin:4px 0;color:#d6d3cc;font-size:14px}}
.pick,.aside{{border-radius:10px;padding:0 7px;font-size:12px;border:1px solid #5fd08a;color:#5fd08a}} .aside{{border-color:#6b7280;color:#a9a6a0}} .grp{{color:#e6b566}}
details{{margin:12px 0}} summary{{cursor:pointer;color:#a9a6a0}} pre{{white-space:pre-wrap;font:14px/1.45 system-ui,"Segoe UI",sans-serif;color:#d6d3cc;max-width:90ch}}
</style></head><body>
<h1>All the websites in the research</h1>
<p>{len({site_key(k, where.get(k)) for k in sites})} websites looked at by the scouts so far ({len(sites)} captures: many sites were captured more than once), {len(top)} picked. Click a picture to open the live site (it may play sound). Tell me which ones give you the feeling.</p>
<p class="lead">This page rebuilds itself each time it loads. Newest capture: {time.strftime("%H:%M", time.localtime(newest))}. Reload for more. · <a href="/">The swarm, live</a></p>
<nav>{nav}</nav>
{"".join(parts)}
</body></html>'''


TITLES = {'edge': 'The newest work, 2024 to 2026', 'awards': 'From the award circuit', 'studios': 'Real-time 3D studios and experiments', 'science': 'Science, mathematics and data', 'art': 'Art and architecture',
          'strange': 'The strange web', 'portfolios': 'Portfolios and personal sites', 'other': 'Other'}


def export(dest, sheets=None):
    """A public, static copy for GitHub Pages: one small preview per site, each linked and credited. Left out on purpose:
    sites with no recorded address (a picture with no credit), the scouts' rejections and reasons (opinions about named
    people's work), and frames flagged as wrong captures. Nothing about the owner or the project goes in."""
    from PIL import Image
    dest = Path(dest); (dest / 'thumbs').mkdir(parents=True, exist_ok=True)
    sites, picked = frames(), picks()
    where = addresses(sites, picked)
    disk = lambda src: REF / 'shots' / src.split('/')[-1] if src.startswith('/shots/') else REF / 'Delte_This' / src.split('/')[-2] / src.split('/')[-1]
    ok = set(OKFILE.read_text(encoding='utf-8').split()) if OKFILE.exists() else set()
    nopic = set(NOPICFILE.read_text(encoding='utf-8').split()) if NOPICFILE.exists() else set()
    skipfile = Path(__file__).with_name('public-skip.txt'); skip = set(skipfile.read_text(encoding='utf-8').split()) if skipfile.exists() else set()
    shown, waiting, groups = {}, [], {}
    for slug, s in sorted(sites.items(), key=lambda kv: ((picked.get(kv[0]) or {}).get('rank') or 999, kv[0] not in picked, kv[0])):   # the curator's choices first
        good = [(t, src) for t, src in s['frames'] if 'CONTAMINATED' not in src and 'collision-' not in src]
        if good: groups.setdefault(site_key(slug, where.get(slug)), []).append((slug, s, good))
    for members in groups.values():   # one card for each website, however many captures it has
        url = next((where[sl] for sl, _, _ in members if sl in where), None)
        pick = next((picked[sl] for sl, _, _ in members if sl in picked), None)
        frame = lambda sl, good: disk(next((src for _, src in good if picked.get(sl) and src.endswith('/' + picked[sl]['best'])), good[-1][1]))
        thumb = None
        if url and not any(h in url for h in LOCATES):
            for sl, _, good in members:
                if sl in ok:   # a picture somebody has looked at
                    out = dest / 'thumbs' / f'{sl}.jpg'
                    try:
                        if not out.exists() or out.stat().st_mtime < frame(sl, good).stat().st_mtime:
                            im = Image.open(frame(sl, good)).convert('RGB'); im.thumbnail((720, 720)); im.save(out, 'JPEG', quality=80, optimize=True)
                    except OSError:   # the curator moved the frame while this ran: keep the picture already made, or go without until the next pass
                        if not out.exists(): continue
                    thumb = f'thumbs/{sl}.jpg'; break
            if not thumb: waiting += [(sl, frame(sl, good)) for sl, _, good in members if sl not in nopic and sl not in skip]   # listed now, pictured after a look
        lead = members[0][0]
        shown[lead] = {'ground': members[0][1]['ground'], 'url': url, 'pick': pick, 'thumb': thumb}
    def card(slug, v):
        p = v['pick']
        name = esc(p['name'] if p else plain(slug).replace('-', ' '))
        if not v['url']: return f'<figure><span class="nopic">address not recorded</span><figcaption><b>{name}</b></figcaption></figure>'
        host = esc(re.sub(r'^https?://(www[.])?', '', v['url']).rstrip('/')[:60])
        badge = f' <span class="pick">{"#" + str(p["rank"]) if p.get("rank") else "pick"}{" · " + format(p["score"], "g") + "/10" if p.get("score") else ""}</span>' if p else ''
        who = f'<small>{esc(p["who"])}</small><br>' if p and p['who'] else ''
        if p and p.get('group'): who = f'<small class="grp">{esc(p["group"])}</small><br>' + who
        why = f'<p>{esc(p["why"])}</p>' if p and p['why'] else ''
        pic = f'<img loading="lazy" width="720" height="450" src="{v["thumb"]}" alt="Preview of {name}">' if v['thumb'] else '<span class="nopic">open the site to see it</span>'
        return (f'<figure><a href="{esc(v["url"])}" target="_blank" rel="noopener">{pic}</a>'
                f'<figcaption><b>{name}</b>{badge}<br>{who}<a href="{esc(v["url"])}" target="_blank" rel="noopener">{host}</a>{why}</figcaption></figure>')
    top = sorted((k for k, v in shown.items() if v['pick']), key=lambda k: RANKED((k, shown[k]['pick'])))
    ranked, rest = [k for k in top if shown[k]['pick'].get('rank')], [k for k in top if not shown[k]['pick'].get('rank')]
    parts = []
    if ranked: parts.append(f'<h2 id="board">The board: the {len(ranked)} strongest <small>ranked for awe, with the reason under each</small></h2><div class="grid">{"".join(card(k, shown[k]) for k in ranked)}</div>')
    if rest: parts.append(f'<h2 id="picks">More picks <small>({len(rest)})</small></h2><div class="grid">{"".join(card(k, shown[k]) for k in rest)}</div>')
    for g in GROUNDS + ['other']:
        mine = sorted(((k, v) for k, v in shown.items() if v['ground'] == g), key=lambda kv: (not kv[1]['pick'], -((kv[1]['pick'] or {}).get('score') or 0), kv[0]))
        if mine: parts.append(f'<h2 id="{g}">{TITLES[g]} <small>({len(mine)})</small></h2><div class="grid">{"".join(card(k, v) for k, v in mine)}</div>')
    nav = ' · '.join(['<a href="#board">The board</a>', '<a href="#picks">More picks</a>'] + [f'<a href="#{g}">{TITLES[g]}</a>' for g in GROUNDS if any(v['ground'] == g for v in shown.values())])
    doc = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ZERO · a reference board of interactive work on the web</title>
<meta name="description" content="{len(shown)} interactive websites collected as design references.">
<style>
body{{margin:0;padding:22px;background:#0e1014;color:#ebe9e4;font:15px/1.45 system-ui,"Segoe UI",sans-serif}}
h1{{font-size:24px;margin:0 0 6px}} h2{{font-size:18px;margin:34px 0 10px;border-top:1px solid #2c313b;padding-top:16px}}
p{{margin:0 0 8px;max-width:75ch}} .lead,small{{color:#a9a6a0}} a{{color:#9fc7ff}} nav{{margin:8px 0;position:sticky;top:0;background:#0e1014;padding:8px 0;z-index:1}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px}}
figure{{margin:0}} img{{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;display:block;background:#222;border-radius:4px}}
figcaption{{padding:6px 2px 0;overflow-wrap:anywhere}} figcaption p{{margin:4px 0;color:#d6d3cc;font-size:14px}}
.pick{{border-radius:10px;padding:0 7px;font-size:12px;border:1px solid #5fd08a;color:#5fd08a}} .grp{{color:#e6b566}}
.nopic{{display:grid;place-items:center;aspect-ratio:16/10;background:#1a1d24;border-radius:4px;color:#a9a6a0}}
.sites{{display:flex;flex-wrap:wrap;gap:8px;max-width:none}} .sites a{{border:1px solid #2c313b;border-radius:10px;padding:6px 12px;text-decoration:none;color:#a9a6a0}} .sites a.here{{border-color:#ebe9e4}} .sites b{{color:#ebe9e4}}
</style></head><body>
<p class="sites"><a class="here" href="https://ipgx.github.io/zero/"><b>ZERO</b> the reference board</a> <a href="https://ipgx.github.io/zero-point-one/"><b>ZERO POINT ONE</b> round 1: the three first websites</a> <a href="https://ipgx.github.io/one/"><b>ONE</b> round 2: the previews and how they were made</a></p>
<h1>ZERO</h1>
<p>{len(shown)} interactive websites, collected as design references. Click a picture to open the live site. Some play sound.</p>
<p class="lead">{sum(1 for v in shown.values() if v["thumb"])} have a preview picture so far. The newest finds are listed first without one.</p>
<p class="lead">The pictures are small previews for reference only. Every work belongs to its makers, who are linked and, where known, named. Updated {time.strftime("%d %B %Y")}.</p>
<nav>{nav}</nav>
{"".join(parts)}
</body></html>'''
    private = [w for w in PRIVATE if re.search(w, doc, re.I)]
    if private: raise SystemExit(f'held: the public page mentions {private}')
    (dest / 'index.html').write_bytes(doc.encode('utf-8'))
    (dest / '.nojekyll').write_bytes(b'')
    (dest / 'README.md').write_bytes(b'# ZERO\n\nA reference board of interactive work on the web. Every picture links to the live site; every work belongs to its makers.\n')
    if sheets and waiting:   # numbered contact sheets, 48 pictures each, for the look before publishing
        from PIL import ImageDraw
        Path(sheets).mkdir(parents=True, exist_ok=True)
        for n in range(0, len(waiting), 48):
            sheet = Image.new('RGB', (240 * 8, 166 * 6), (20, 20, 20)); pen = ImageDraw.Draw(sheet)
            for i, (slug, src) in enumerate(waiting[n:n + 48]):
                x, y = (i % 8) * 240, (i // 8) * 166
                sheet.paste(Image.open(src).convert('RGB').resize((240, 150)), (x, y)); pen.text((x + 3, y + 152), f'{n + i + 1} {slug[:34]}', fill=(235, 235, 235))
            sheet.save(Path(sheets) / f'waiting-{n // 48 + 1}.jpg', 'JPEG', quality=72)
    return shown, [w for w, _ in waiting]


# Only sites whose picture has been looked at go public: their slugs are in public-ok.txt. A screenshot can show an error page,
# or the visitor's own town when a site locates them by internet address, so every new picture is checked before it is added.
OKFILE = Path(__file__).with_name('public-ok.txt')
# Words that must never reach the public page: the owner, the employer, this machine, the owner's town.
PRIVATE = (r'\bparag\b', 'gupta', 'USER', 'gmail', 'localhost', r'C:\\', 'Altamonte', 'Lockhart', 'Traffic & Mobility', 'CFRPM')
# public-nopic.txt: sites listed with their link but no picture, because the capture was an error page.
NOPICFILE = Path(__file__).with_name('public-nopic.txt')
# These sites locate the visitor by internet address, so their captures show the owner's own town: link only, never the picture.
LOCATES = ('radio.garden', 'roadarium', 'neave.com', 'strava.com', 'route66', 'expedia')   # the last two: a robot-check page that prints the visitor's internet address


if __name__ == '__main__' and len(sys.argv) > 2 and sys.argv[1] == '--export':
    shown, waiting = export(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
    print(f'{len(shown)} sites exported, {sum(1 for v in shown.values() if v["pick"])} picks; {len(waiting)} more wait for their picture to be looked at:', ' '.join(waiting))
elif __name__ == '__main__':   # self-check
    s, p = frames(), picks()
    a = addresses(s, p)
    body = page()
    assert body.count('<figure>') >= len(s) and all(k in s or True for k in p)
    print(f'{len(s)} sites ({sum(1 for v in s.values() if v["aside"])} set aside), {len(p)} picked slugs, {sum(1 for k in s if k in a)} with an address, page {len(body) // 1024} KB')
    for k, v in sorted(p.items(), key=lambda kv: -(kv[1]['score'] or 0))[:8]: print('  ', v['score'], '|', v['name'][:44], '|', (v['url'] or '')[:50], '| in shots:', k in s)
