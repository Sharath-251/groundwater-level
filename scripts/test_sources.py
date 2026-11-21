import urllib.request
import ssl
import json
import socket

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,application/json,*/*;q=0.8'
}

targets = [
    ('India-WRIS Portal', 'https://indiawris.gov.in/'),
    ('India-WRIS Ground Water Web App', 'https://indiawris.gov.in/wris/#/groundWater'),
    ('India-WRIS Downloads Portal', 'https://indiawris.gov.in/wris/#/Download'),
    ('IMD Pune Portal', 'https://www.imdpune.gov.in/'),
    ('IMD Pune 0.25 NetCDF Gridded Rain', 'https://www.imdpune.gov.in/cmpg/Griddata/Rainfall_25_NetCDF.html'),
    ('IMD Pune 0.25 Binary Gridded Rain', 'https://www.imdpune.gov.in/cmpg/Griddata/Rainfall_25_Bin.html'),
    ('data.gov.in Home', 'https://data.gov.in/'),
    ('data.gov.in API Catalog', 'https://api.data.gov.in/'),
    ('KSNDMC Portal (Karnataka)', 'https://www.ksndmc.org/'),
    ('KSNDMC Daily Rain Report', 'https://www.ksndmc.org/ReportLibrary.aspx'),
]

print("=== TESTING DATA SOURCES CONNECTIVITY ===")
for name, url in targets:
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, context=ctx, timeout=8) as resp:
            content_type = resp.headers.get('Content-Type', 'Unknown')
            sample_bytes = resp.read(2048)
            print(f"[REACHABLE] {name}")
            print(f"  URL: {url}")
            print(f"  HTTP Status: {resp.status}")
            print(f"  Content-Type: {content_type}")
            print(f"  Sample bytes read: {len(sample_bytes)}")
    except urllib.error.HTTPError as he:
        print(f"[HTTP ERROR] {name}")
        print(f"  URL: {url}")
        print(f"  Status: {he.code} {he.reason}")
    except Exception as e:
        print(f"[UNREACHABLE] {name}")
        print(f"  URL: {url}")
        print(f"  Error: {e}")
    print("-" * 50)
