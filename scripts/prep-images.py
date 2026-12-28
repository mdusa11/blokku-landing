# Lee una lista de {key,file,crop?,w,q?,jpg?} por stdin y escribe {key: data URI} por stdout.
# WebP (la mitad de peso) salvo las que pidan jpg.
import sys, json, base64, io
from PIL import Image
spec = json.load(sys.stdin)
out = {}
for s in spec:
    im = Image.open(s['file']).convert('RGBA')
    if s.get('crop'):
        im = im.crop(tuple(s['crop']))
    bg = Image.new('RGB', im.size, (14, 26, 70))
    bg.paste(im, mask=im.split()[3])
    w = s.get('w', 360)
    h = round(bg.height * w / bg.width)
    bg = bg.resize((w, h), Image.LANCZOS)
    buf = io.BytesIO()
    jpg = s.get('jpg')
    if jpg:
        bg.save(buf, 'JPEG', quality=s.get('q', 70), optimize=True, progressive=True)
    else:
        bg.save(buf, 'WEBP', quality=s.get('q', 74), method=6)
    out[s['key']] = f"data:image/{'jpeg' if jpg else 'webp'};base64," + base64.b64encode(buf.getvalue()).decode()
json.dump(out, sys.stdout)
