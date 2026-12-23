#!/usr/bin/env python3
"""Trace Divider_Ornate_R and Divider_Mid with potrace (x4 supersample),
measure strand band centres per pixel profile, save SVGs."""
import subprocess, os
from PIL import Image

OUT = os.path.dirname(os.path.abspath(__file__))

def load_ink(path):
    img = Image.open(path).convert("RGBA")
    alpha = img.getchannel("A")
    if alpha.getextrema() != (255, 255):
        base = Image.new("RGB", img.size, (0, 0, 0))
        base.paste(img.convert("RGB"), mask=alpha)
        img = base.convert("RGB")
    else:
        img = img.convert("RGB")
    # ink = the bright line pixels. Lines are gray ~165 on black. Use inverse:
    # light = luminance, ink_mask = light above threshold → keep as white ink on black.
    gray = img.convert("L")
    return gray

def measure(gray, name):
    w, h = gray.size
    px = gray.load()
    # y-profile: count pixels brighter than 100 (line pixels) per row
    row_counts = []
    for y in range(h):
        c = sum(1 for x in range(w) if px[x, y] > 100)
        row_counts.append(c)
    # band = consecutive rows with count > 3 (a strand spans wide)
    bands = []
    for y, c in enumerate(row_counts):
        if c > 3:
            if bands and y - bands[-1][-1] <= 1:
                bands[-1].append(y)
            else:
                bands.append([y])
    print(f"== {name} ({w}x{h}) — bright-row bands (y0-y1, centre, thickness):")
    for b in bands:
        c = (b[0] + b[-1]) / 2
        print(f"   {b[0]}-{b[-1]}  centre {c:.1f} ({c/h*100:.2f}%)  th {b[-1]-b[0]+1} ({ (b[-1]-b[0]+1)/h*100:.2f}%)")
    return bands

def trace(gray, name, ss=4, thr=0.5):
    w, h = gray.size
    big = gray.resize((w * ss, h * ss), Image.LANCZOS)
    bp = big.load()
    # binarize: ink = pixel luminance > 100 (bright line) → make it BLACK on white for potrace
    out = Image.new("L", big.size, 255)
    op = out.load()
    for y in range(big.size[1]):
        for x in range(big.size[0]):
            if bp[x, y] > 100:
                op[x, y] = 0
    pgm = os.path.join(OUT, f"{name}.pgm")
    out.save(pgm)
    svg = os.path.join(OUT, f"{name}.svg")
    r = subprocess.run(
        ["potrace", "-s", "-b", "svg", "-t", str(thr), "-u", "1", "-O", "1",
         "--alphamax", "0", "--turdsize", "4", pgm, "-o", svg],
        capture_output=True, text=True)
    if r.returncode != 0:
        print("potrace err:", r.stderr); return None
    with open(svg) as f:
        content = f.read()
    content = content.replace('fill="black"', 'fill="var(--dov-line-strong)"')
    with open(svg, "w") as f:
        f.write(content)
    n_paths = content.count("<path")
    i = content.find('viewBox="')
    vb = content[i:i + 60].split('"')[1] if i >= 0 else "?"
    print(f"traced {name}: viewBox {vb}, paths {n_paths}")
    return svg

# Divider_Mid: 663x100
g = load_ink(os.path.join(OUT, "mid.png"))
measure(g, "mid")
trace(g, "mid")

# Divider_Ornate_R: 236x198
o = load_ink(os.path.join(OUT, "ornate_r.png"))
measure(o, "ornate_r")
trace(o, "ornate_r")