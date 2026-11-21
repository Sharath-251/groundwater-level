import urllib.request
import ssl
import json
import re

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

def check_imd():
    print("--- 1. Testing IMD Pune 0.25 Gridded NetCDF ---")
    url = "https://www.imdpune.gov.in/cmpg/Griddata/Rainfall_25_NetCDF.html"
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
            body = resp.read().decode('utf-8', errors='ignore')
            # Look for download links or forms
            nc_links = re.findall(r'href=[\'"]([^\'"]+\.nc)[\'"]', body, re.IGNORECASE)
            zip_links = re.findall(r'href=[\'"]([^\'"]+\.zip)[\'"]', body, re.IGNORECASE)
            forms = re.findall(r'<form[\s\S]*?</form>', body, re.IGNORECASE)
            print("HTTP Status:", resp.status)
            print("Found .nc links:", nc_links[:5])
            print("Found .zip links:", zip_links[:5])
            print("Forms count:", len(forms))
            if "login" in body.lower():
                print("Mentions login: Yes")
            if "captcha" in body.lower():
                print("Mentions captcha: Yes")
            
            # Look for actual file links on IMD Pune
            any_hrefs = re.findall(r'href=[\'"]([^\'"]+)[\'"]', body)
            filtered = [h for h in any_hrefs if 'rf' in h.lower() or 'grid' in h.lower() or 'nc' in h.lower() or 'download' in h.lower()]
            print("Relevant links in page:", filtered[:10])
    except Exception as e:
        print("IMD Error:", e)

def check_wris():
    print("\n--- 2. Testing India-WRIS ---")
    url = "https://indiawris.gov.in/wris/#/Download"
    try:
        req = urllib.request.Request("https://indiawris.gov.in/wris/", headers=headers)
        with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
            body = resp.read().decode('utf-8', errors='ignore')
            print("India WRIS Main page status:", resp.status)
            if "login" in body.lower():
                print("Mentions login/register: Yes")
    except Exception as e:
        print("WRIS Error:", e)

def check_datagov():
    print("\n--- 3. Testing data.gov.in / NDAP ---")
    # Search data.gov.in catalog for rainfall and jal shakti
    search_urls = [
        ("Rainfall API/Catalog", "https://data.gov.in/api/1/catalog/suggest?q=rainfall"),
        ("Groundwater Catalog", "https://data.gov.in/api/1/catalog/suggest?q=groundwater"),
        ("Jal Shakti Abhiyan Catalog", "https://data.gov.in/api/1/catalog/suggest?q=jal+shakti+abhiyan")
    ]
    for label, s_url in search_urls:
        try:
            req = urllib.request.Request(s_url, headers=headers)
            with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
                data = resp.read()
                print(f"{label}: Status {resp.status}, Content-Type: {resp.headers.get('Content-Type')}, Bytes: {len(data)}")
                try:
                    js = json.loads(data.decode('utf-8'))
                    print(f"  JSON keys/results: {list(js.keys()) if isinstance(js, dict) else len(js)}")
                except:
                    pass
        except Exception as e:
            print(f"{label} Error: {e}")

def check_ksndmc():
    print("\n--- 4. Testing KSNDMC (Karnataka State) ---")
    url = "https://www.ksndmc.org/ReportLibrary.aspx"
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
            body = resp.read().decode('utf-8', errors='ignore')
            print("KSNDMC ReportLibrary Status:", resp.status)
            # Check for ASP.NET ViewState / forms
            viewstate = "__VIEWSTATE" in body
            print("ASP.NET WebForms / ViewState detected:", viewstate)
            # Find select dropdowns
            selects = re.findall(r'<select[^>]*name=[\'"]([^\'"]+)[\'"]', body)
            print("Dropdown filters:", selects)
    except Exception as e:
        print("KSNDMC Error:", e)

if __name__ == '__main__':
    check_imd()
    check_wris()
    check_datagov()
    check_ksndmc()
