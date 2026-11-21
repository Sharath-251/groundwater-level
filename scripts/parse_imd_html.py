import urllib.request
import ssl
import re

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

url = 'https://www.imdpune.gov.in/cmpg/Griddata/Rainfall_25_NetCDF.html'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req, context=ctx, timeout=10) as r:
    html = r.read().decode('utf-8', errors='ignore')

print("Page HTML length:", len(html))
# Find all href and form action
hrefs = re.findall(r'href=[\'"]([^\'"]+)[\'"]', html, re.IGNORECASE)
forms = re.findall(r'<form[^>]*>', html, re.IGNORECASE)
inputs = re.findall(r'<input[^>]*>', html, re.IGNORECASE)
selects = re.findall(r'<select[^>]*>[\s\S]*?</select>', html, re.IGNORECASE)

print("Forms:", forms)
print("Inputs:", inputs[:5])
print("Selects count:", len(selects))
print("Sample hrefs:")
for h in hrefs[:20]:
    print(" ", h)
