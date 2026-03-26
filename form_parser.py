import urllib.request, re
html = urllib.request.urlopen("https://docs.google.com/forms/d/e/1FAIpQLSfC84iAyZZwMkeK69IPL5kCJ3IRZEYpH8sjU8bMYthzoFAGJg/viewform").read().decode("utf-8")
matches = re.findall(r'\[\d+,"([^"]+)",null,\d+,\[\[(\d+)', html)
with open("fields.txt", "w", encoding="utf-8") as f:
    for m in matches:
        f.write(f"{m[0]} -> entry.{m[1]}\n")
