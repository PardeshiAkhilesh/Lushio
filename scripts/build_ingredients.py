import os
import math
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

os.makedirs('public/images/ingredients', exist_ok=True)

# Helper to create crisp water droplets
def create_droplet(size, color=(255, 255, 255, 220), inner_color=(180, 240, 255, 160)):
    im = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    r = size // 2 - 4
    cx, cy = size // 2, size // 2
    # Base circle with gradient
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=inner_color, outline=color, width=2)
    # Highlight
    hr = r // 3
    hx, hy = cx - r // 3, cy - r // 3
    draw.ellipse([hx - hr, hy - hr, hx + hr, hy + hr], fill=(255, 255, 255, 250))
    return im.filter(ImageFilter.GaussianBlur(0.8))

# Helper to create organic leaves
def create_leaf(w, h, color, vein_color):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    # Leaf path (two quadratic curves approximated by polygon)
    pts = []
    for t in np.linspace(0, 1, 30):
        # Left side
        x = w // 2 - math.sin(t * math.pi) * (w * 0.45)
        y = t * (h - 20) + 10
        pts.append((x, y))
    for t in np.linspace(1, 0, 30):
        # Right side
        x = w // 2 + math.sin(t * math.pi) * (w * 0.45)
        y = t * (h - 20) + 10
        pts.append((x, y))
    draw.polygon(pts, fill=color)
    # Central vein
    draw.line([(w // 2, 10), (w // 2, h - 10)], fill=vein_color, width=3)
    # Side veins
    for i in range(1, 5):
        vy = int(h * (0.2 + i * 0.15))
        offset_x = int(w * 0.35 * math.sin(i * 0.5))
        draw.line([(w // 2, vy), (w // 2 - offset_x, vy - 15)], fill=vein_color, width=2)
        draw.line([(w // 2, vy), (w // 2 + offset_x, vy - 15)], fill=vein_color, width=2)
    return im.filter(ImageFilter.GaussianBlur(1.0))

# Helper to create seaweed frond
def create_seaweed(w, h, color):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    pts = []
    for t in np.linspace(0, 1, 50):
        wave = math.sin(t * math.pi * 3) * (w * 0.25)
        x = w // 2 + wave
        y = t * (h - 20) + 10
        width = math.sin(t * math.pi) * (w * 0.3) + 10
        pts.append((x - width, y))
    for t in np.linspace(1, 0, 50):
        wave = math.sin(t * math.pi * 3) * (w * 0.25)
        x = w // 2 + wave
        y = t * (h - 20) + 10
        width = math.sin(t * math.pi) * (w * 0.3) + 10
        pts.append((x + width, y))
    draw.polygon(pts, fill=color)
    return im.filter(ImageFilter.GaussianBlur(1.2))

# Helper to create compost / soil crumb clusters
def create_soil_cluster(size, color=(58, 36, 22, 240)):
    im = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    np.random.seed(42)
    for _ in range(15):
        rx = np.random.randint(10, size - 20)
        ry = np.random.randint(10, size - 20)
        rad = np.random.randint(6, 18)
        c_var = tuple(np.clip(np.array(color[:3]) + np.random.randint(-15, 15, 3), 0, 255)) + (color[3],)
        draw.ellipse([rx, ry, rx + rad, ry + rad], fill=c_var)
    return im.filter(ImageFilter.GaussianBlur(0.8))

# Helper to create flower petal
def create_petal(w, h, color, edge_color):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    draw.ellipse([10, 10, w - 10, h - 10], fill=color, outline=edge_color, width=2)
    return im.filter(ImageFilter.GaussianBlur(0.8))

# Helper to create nutrient stick
def create_stick(w, h, color):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    draw.rounded_rectangle([10, 10, w - 10, h - 10], radius=8, fill=color)
    # highlights
    draw.line([(w // 2 - 4, 20), (w // 2 - 4, h - 20)], fill=(255, 255, 255, 120), width=3)
    return im.filter(ImageFilter.GaussianBlur(0.8))

# Save universe ingredients
# 1. NOVA
create_seaweed(160, 320, (39, 181, 115, 230)).save('public/images/ingredients/nova_seaweed.png')
create_leaf(180, 260, (23, 138, 77, 240), (14, 90, 48, 255)).save('public/images/ingredients/nova_leaf.png')
create_droplet(90).save('public/images/ingredients/droplet.png')

# 2. TERRA
create_soil_cluster(140, (58, 36, 22, 240)).save('public/images/ingredients/terra_soil.png')
create_leaf(100, 160, (39, 181, 115, 250), (15, 110, 60, 255)).save('public/images/ingredients/terra_sprout.png')

# 3. STICKS
create_stick(60, 220, (63, 184, 181, 240)).save('public/images/ingredients/sticks_item.png')
create_leaf(140, 200, (15, 93, 99, 230), (7, 60, 64, 255)).save('public/images/ingredients/sticks_leaf.png')

# 4. MEADOW
create_soil_cluster(130, (107, 90, 30, 240)).save('public/images/ingredients/meadow_soil.png')
create_petal(110, 160, (255, 193, 7, 240), (255, 152, 0, 255)).save('public/images/ingredients/meadow_petal.png')

# 5. GUARD
create_leaf(150, 240, (242, 163, 27, 230), (180, 110, 10, 255)).save('public/images/ingredients/guard_leaf.png')
create_droplet(110, (255, 225, 160, 230), (255, 240, 200, 150)).save('public/images/ingredients/guard_mist.png')

# 6. BLOOM
create_petal(120, 180, (232, 106, 154, 240), (200, 60, 120, 255)).save('public/images/ingredients/bloom_petal.png')
create_leaf(130, 220, (216, 75, 130, 230), (160, 30, 80, 255)).save('public/images/ingredients/bloom_stem.png')

print('ALL INGREDIENTS GENERATED SUCCESSFULLY!')
