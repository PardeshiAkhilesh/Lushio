import urllib.request
import re
import os

os.makedirs("public/fonts", exist_ok=True)

# Fetch google font css to get the exact woff2 urls
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}

def get_font(url_css, font_prefix):
    req = urllib.request.Request(url_css, headers=headers)
    with urllib.request.urlopen(req) as resp:
        css = resp.read().decode('utf-8')
    
    # find latin block woff2
    # Example src: url(https://fonts.gstatic.com/s/...) format('woff2');
    urls = re.findall(r'src:\s*url\((https://fonts\.gstatic\.com/s/[^)]+)\)\s*format\(\'woff2\'\)', css)
    print(f"Found {len(urls)} woff2 URLs for {font_prefix}")
    if urls:
        # download the last one (usually latin)
        font_url = urls[-1]
        out_path = f"public/fonts/{font_prefix}.woff2"
        req_font = urllib.request.Request(font_url, headers=headers)
        with urllib.request.urlopen(req_font) as f_in, open(out_path, "wb") as f_out:
            f_out.write(f_in.read())
        print(f"Saved {out_path} ({os.path.getsize(out_path)} bytes)")

get_font("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&display=swap", "BricolageGrotesque-800")
get_font("https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap", "Outfit-Variable")
