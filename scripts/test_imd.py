import urllib.request
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

urls = [
    'https://www.imdpune.gov.in/cmpg/Griddata/RF25_2023.nc',
    'https://www.imdpune.gov.in/cmpg/Griddata/RF25_2022.nc',
    'https://www.imdpune.gov.in/cmpg/Griddata/Rainfall_25_NetCDF.html',
    'http://www.imdpune.gov.in/cmpg/Griddata/Rainfall_25_NetCDF.html',
    'https://imdpune.gov.in/cmpg/Griddata/Rainfall_25_NetCDF.html'
]

for u in urls:
    try:
        req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, context=ctx, timeout=8) as r:
            ct = r.headers.get('Content-Type')
            print(f"SUCCESS {u} -> Status: {r.status}, Content-Type: {ct}")
    except Exception as e:
        print(f"FAILED {u} -> {e}")
