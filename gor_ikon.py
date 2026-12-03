#!/usr/bin/env python3
"""Ikoner för Skrivkoden: ett papperskort med en tjock guld-bock.
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

BG = (31, 95, 139)       # --accent
PAPER = (251, 247, 239)
GULD = (242, 176, 30)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(im)
    # papperskortet
    x0, y0, x1, y1 = int(S * .14), int(S * .22), int(S * .86), int(S * .78)
    d.rounded_rectangle([x0, y0, x1, y1], radius=int(S * .07), fill=PAPER)
    # guld-bocken, två tjocka streck
    w = max(4, int(S * .085))
    d.line([(int(S * .31), int(S * .50)), (int(S * .44), int(S * .64))], fill=GULD, width=w, joint="curve")
    d.line([(int(S * .44), int(S * .64)), (int(S * .70), int(S * .36))], fill=GULD, width=w, joint="curve")
    # rundade ändar
    r = w // 2
    for px, py in ((.31, .50), (.44, .64), (.70, .36)):
        d.ellipse([S * px - r, S * py - r, S * px + r, S * py + r], fill=GULD)
    if maskable:
        full = Image.new("RGB", (S, S), BG)
        inner = im.resize((int(S * .78), int(S * .78)), Image.LANCZOS)
        full.paste(inner, (int(S * .11), int(S * .11)))
        im = full
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(192, maskable=True).save(os.path.join(PUB, "icon-maskable-192.png"))
    print("ikoner klara")


main()
