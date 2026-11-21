import urllib.request
import urllib.parse
import json
import ssl
import sys

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

headers = {'User-Agent': 'Mozilla/5.0'}

queries = ['karnataka rainfall', 'groundwater karnataka', 'bengaluru rainfall', 'ksndmc']
for q in queries:
    url = f'https://data.opencity.in/api/3/action/package_search?q={urllib.parse.quote(q)}&rows=5'
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            results = data.get('result', {}).get('results', [])
            print(f"=== Query: {q} ({len(results)} results) ===")
            for r in results:
                print(" Title:", r.get('title'))
                print(" Name:", r.get('name'))
                for res in r.get('resources', []):
                    fmt = res.get('format', '')
                    rname = res.get('name', '')
                    rurl = res.get('url', '')
                    if 'csv' in fmt.lower() or 'csv' in rurl.lower() or 'xlsx' in fmt.lower():
                        print(f"   Resource ({fmt}): {rname} -> {rurl}")
    except Exception as e:
        print(f"Error querying {q}:", e)
