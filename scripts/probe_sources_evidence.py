import urllib.request
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE
headers = {'User-Agent': 'Mozilla/5.0'}

urls = [
    ('PyPI hydroswift', 'https://pypi.org/pypi/hydroswift/json'),
    ('India-WRIS', 'https://indiawris.gov.in/'),
    ('IMD Pune 0.25 NetCDF', 'https://www.imdpune.gov.in/cmpg/Griddata/Rainfall_25_NetCDF.html'),
    ('data.gov.in API sample', 'https://api.data.gov.in/resource/35985678-0d79-46b4-9ed6-6f13308a1d24?format=json&limit=2'),
    ('KSNDMC ReportLibrary', 'https://www.ksndmc.org/ReportLibrary.aspx'),
    ('Jal Shakti Abhiyan', 'https://jsactr.mowr.gov.in/')
]

out = ['# Phase 0 Evidence: Polite Source Probe Responses\n\n**Date Captured:** 2026-11-26\n\n']
for name, url in urls:
    out.append(f'## {name}\n- **URL:** `{url}`\n')
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, context=ctx, timeout=8) as r:
            ctype = r.headers.get('Content-Type')
            body = r.read(500).decode('utf-8', errors='ignore').replace('\r', '').strip()
            out.append(f'- **HTTP Status:** {r.status}\n- **Content-Type:** {ctype}\n- **Snippet:**\n```text\n{body[:350]}\n```\n\n')
    except urllib.error.HTTPError as he:
        err_body = he.read(300).decode('utf-8', errors='ignore').strip()
        out.append(f'- **HTTP Error:** {he.code} {he.reason}\n- **Response:** `{err_body}`\n\n')
    except Exception as e:
        out.append(f'- **Error:** `{e}`\n\n')

with open('docs/evidence/phase0-source-tests.md', 'w', encoding='utf-8') as f:
    f.writelines(out)

print('Saved docs/evidence/phase0-source-tests.md')
