import sys, os
from PIL import Image, ImageDraw
out = sys.argv[1]; cols = int(sys.argv[2]); files = sys.argv[3:]
W = 640; H = 360
rows = (len(files) + cols - 1) // cols
sheet = Image.new('RGB', (cols * W, rows * H), (0, 0, 0))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f).convert('RGB').resize((W, H), Image.LANCZOS)
    x = (i % cols) * W; y = (i // cols) * H
    sheet.paste(im, (x, y))
    d.text((x + 8, y + 6), os.path.basename(f), fill=(255, 255, 0))
sheet.save(out)
