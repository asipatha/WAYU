# After "STATIC=1 node build.mjs": packs the site into index.html + admin.html (+ content.json, sitemap.xml)
import base64, json, os, re, shutil
src, out = '../wayu-static', '../wayu-single'
SITE = 'https://asipatha.github.io/WAYU/'
os.makedirs(out, exist_ok=True)
rd = lambda p: open(f'{src}/{p}', encoding='utf8').read()
icon = 'data:image/svg+xml;base64,' + base64.b64encode(open(f'{src}/favicon.svg', 'rb').read()).decode()
css = rd('assets/style.css')
def make(page, js, name, extra):
    h = rd(page)
    code = rd(f'assets/{js}.js').replace('favicon.svg', icon).replace('</script', '<\\/script')
    for a, b in extra: code = code.replace(a, b)
    h = re.sub(r'<link rel="icon"[^>]*>', lambda m: f'<link rel="icon" href="{icon}">', h)
    h = re.sub(r'<link rel="stylesheet" href="(\.\./|\./)assets/style.css">', lambda m: f'<style>{css}</style>', h)
    h = re.sub(r'<script src="[^"]*assets/\w+\.js" defer></script>', '', h)
    h = h.replace('</body>', '<script>' + code + '</script></body>')
    open(f'{out}/{name}', 'w', encoding='utf8').write(h)
make('index.html', 'app', 'index.html', [])
make('admin/index.html', 'admin', 'admin.html', [('"../"', '"./"'), ('==="admin"', '==="admin.html"')])
shutil.copy(f'{src}/content.json', f'{out}/content.json')
urls = [''] + [f'?page={p}' for p in ('gallery', 'map', 'stays', 'book')] + [f"?d={d['id']}" for d in json.loads(rd('content.json'))['destinations']]
open(f'{out}/sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{SITE}{u}</loc></url>\n' for u in urls) + '</urlset>\n')
