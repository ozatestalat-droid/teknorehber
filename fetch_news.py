"""RSS kaynaklarından haberleri çekip news.json dosyasına yazar."""
import json, re, html, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

FEEDS = {
    "Webtekno": "https://www.webtekno.com/rss.xml",
    "DonanımHaber": "https://www.donanimhaber.com/rss/tum/",
    "LOG": "https://www.log.com.tr/feed/",
}
CATS = {
    "ai": r"yapay zek|\bopenai|chatgpt|\bclaude\b|anthropic|\bgemini|copilot|deepseek",
    "phone": r"telefon|iphone|galaxy [szam]\d|\bpixel \d|redmi|\bpoco\b",
    "tablet": r"\btablet|\bipad|galaxy tab|matepad|xiaomi pad",
}
ATOM = "{http://www.w3.org/2005/Atom}"

def clean(s):
    s = html.unescape(re.sub(r"<[^>]+>", " ", s or ""))
    return re.sub(r"\s+", " ", s).strip()

def iso(s):
    for f in (parsedate_to_datetime, datetime.fromisoformat):
        try:
            d = f(s.strip())
            return (d if d.tzinfo else d.replace(tzinfo=timezone.utc)).astimezone(timezone.utc).isoformat()
        except Exception:
            pass
    return ""

def parse(data, source):
    root = ET.fromstring(data.strip())
    out = []
    for it in root.findall(".//item") + root.findall(f".//{ATOM}entry"):
        get = lambda *n: next((it.findtext(x) for x in n if it.findtext(x)), "")
        title = clean(get("title", ATOM + "title"))
        link = get("link").strip()
        if not link:
            a = it.find(ATOM + "link")
            link = a.get("href", "") if a is not None else ""
        summary = clean(get("description", ATOM + "summary"))[:400]
        text = (title + " " + summary).replace("İ", "i").lower()
        cats = [c for c, rx in CATS.items() if re.search(rx, text)]
        if title and link and cats:
            out.append(dict(title=title, link=link, summary=summary, source=source,
                            date=iso(get("pubDate", ATOM + "updated")), cats=cats))
    return out

def main():
    try:
        old = json.load(open("news.json", encoding="utf-8"))
    except Exception:
        old = {"updated": None, "items": []}
    fresh, ok = [], 0
    for name, url in FEEDS.items():
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (TeknoRehber)"})
            got = parse(urllib.request.urlopen(req, timeout=30).read(), name)
            fresh += got; ok += 1
            print(name, len(got), "haber")
        except Exception as e:
            print("HATA", name, e)
    if not ok:
        raise SystemExit("Hiçbir kaynağa ulaşılamadı")
    byl = {n["link"]: n for n in old["items"] + fresh}
    items, count = [], {c: 0 for c in CATS}
    for n in sorted(byl.values(), key=lambda n: n["date"], reverse=True):
        if any(count[c] < 50 for c in n["cats"]):
            items.append(n)
            for c in n["cats"]:
                count[c] += 1
    json.dump({"updated": datetime.now(timezone.utc).isoformat(), "items": items},
              open("news.json", "w", encoding="utf-8"), ensure_ascii=False)

if __name__ == "__main__":
    main()
