import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import numpy as np

os.makedirs('public/images/products', exist_ok=True)
os.makedirs('public/images/ingredients', exist_ok=True)
os.makedirs('public/images/brand', exist_ok=True)

CANVAS_W = 600
CANVAS_H = 1100
BASELINE_Y = 980

def create_shadow(width, height):
    shadow = Image.new('RGBA', (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(shadow)
    cx = CANVAS_W // 2
    cy = BASELINE_Y
    rx = width * 0.44
    ry = 22
    draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=(0, 0, 0, 120))
    draw.ellipse([cx - rx * 1.35, cy - ry * 1.5, cx + rx * 1.35, cy + ry * 1.5], fill=(0, 0, 0, 60))
    return shadow.filter(ImageFilter.GaussianBlur(16))

# Load NOVA
nova_src = Image.open('images/nova_bottle_perfect.png')
nw, nh = nova_src.size
target_h = 820
target_w = int(nw * (target_h / nh))
nova_resized = nova_src.resize((target_w, target_h), Image.Resampling.LANCZOS)

# Base shadow
shadow = create_shadow(target_w, target_h)

# 1. NOVA product
nova_canvas = Image.new('RGBA', (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
nova_canvas.paste(shadow, (0, 0), shadow)
pos_x = (CANVAS_W - target_w) // 2
pos_y = BASELINE_Y - target_h + 12
nova_canvas.paste(nova_resized, (pos_x, pos_y), nova_resized)
nova_canvas.save('public/images/products/nova.png')
print('Nova product saved!')

# White logo
white_logo = Image.open('public/images/brand/lushio_logo_white.png')

# Helper to build spray variants (GUARD, BLOOM)
def create_spray_variant(name, hue_rgb, subtitle, net_qty):
    arr = np.array(nova_resized, dtype=np.float32)
    h, w, _ = arr.shape
    
    # Label region
    y_start, y_end = int(h * 0.38), int(h * 0.92)
    x_start, x_end = int(w * 0.22), int(w * 0.78)
    
    rgb = arr[:, :, :3]
    alpha = arr[:, :, 3]
    
    # Green label detection
    is_label = (rgb[:, :, 1] > rgb[:, :, 0] * 1.05) & (rgb[:, :, 1] > rgb[:, :, 2] * 1.05)
    
    variant_arr = arr.copy()
    for y in range(y_start, min(y_end, h)):
        for x in range(x_start, min(x_end, w)):
            if is_label[y, x] and alpha[y, x] > 80:
                gray = 0.299 * rgb[y, x, 0] + 0.587 * rgb[y, x, 1] + 0.114 * rgb[y, x, 2]
                norm_gray = gray / 255.0
                target = np.array(hue_rgb) * (norm_gray * 1.25)
                variant_arr[y, x, :3] = np.clip(target, 0, 255)
                
    variant_img = Image.fromarray(variant_arr.astype(np.uint8))
    
    overlay = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    
    # Place logo
    lw = int(w * 0.44)
    lh = int(lw * white_logo.size[1] / white_logo.size[0])
    l_resized = white_logo.resize((lw, lh), Image.Resampling.LANCZOS)
    overlay.paste(l_resized, ((w - lw) // 2, int(h * 0.44)), l_resized)
    
    # Vertical wordmark
    letters = list(name)
    start_y = int(h * 0.55)
    step_y = int(h * 0.042)
    for i, ch in enumerate(letters):
        draw.text((w // 2, start_y + i * step_y), ch, fill=(255, 255, 255, 245), anchor='mm')
    
    draw.text((w // 2, int(h * 0.78)), subtitle.upper(), fill=(255, 255, 255, 220), anchor='mm')
    draw.text((w // 2, int(h * 0.88)), f'Net Qty: {net_qty}', fill=(255, 255, 255, 200), anchor='mm')
    
    composed = Image.alpha_composite(variant_img, overlay)
    
    canvas = Image.new('RGBA', (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    canvas.paste(shadow, (0, 0), shadow)
    canvas.paste(composed, (pos_x, pos_y), composed)
    canvas.save(f'public/images/products/{name.lower()}.png')
    print(f'{name} product saved!')

create_spray_variant('GUARD', [242, 163, 27], 'Botanical Pest Spray', '250 ml')
create_spray_variant('BLOOM', [232, 106, 154], 'Flowering Plant Food', '250 ml')

# Pouch creator for TERRA & MEADOW
def create_pouch_product(name, bg_color, accent_color, subtitle, net_wt):
    pw, ph = 380, 680
    pouch = Image.new('RGBA', (pw, ph), (0, 0, 0, 0))
    draw = ImageDraw.Draw(pouch)
    
    # Stand-up pouch silhouette: slightly tapered top, rounded bottom corners
    pouch_pts = [
        (40, 60), (pw - 40, 60),  # top zip seal
        (pw - 25, 120), (pw - 20, ph - 80),
        (pw - 40, ph - 20), (40, ph - 20),
        (20, ph - 80), (25, 120)
    ]
    draw.polygon(pouch_pts, fill=bg_color)
    
    # Zip seal band at top
    draw.rectangle([35, 60, pw - 35, 80], fill=accent_color)
    draw.line([35, 70, pw - 35, 70], fill=(255, 255, 255, 180), width=2)
    
    # Front label panel
    label_margin_x = 55
    label_y0 = 150
    label_y1 = ph - 60
    draw.rounded_rectangle([label_margin_x, label_y0, pw - label_margin_x, label_y1], radius=16, fill=accent_color)
    
    # Inner label decorative border
    draw.rounded_rectangle([label_margin_x + 8, label_y0 + 8, pw - label_margin_x - 8, label_y1 - 8], radius=12, outline=(255, 255, 255, 120), width=1)
    
    # Brand logo
    lw = int(pw * 0.45)
    lh = int(lw * white_logo.size[1] / white_logo.size[0])
    l_resized = white_logo.resize((lw, lh), Image.Resampling.LANCZOS)
    pouch.paste(l_resized, ((pw - lw) // 2, label_y0 + 35), l_resized)
    
    # Vertical product name
    letters = list(name)
    start_y = label_y0 + 155
    step_y = 38
    for i, ch in enumerate(letters):
        draw.text((pw // 2, start_y + i * step_y), ch, fill=(255, 255, 255, 250), anchor='mm')
    
    # Subtitle and net weight
    draw.text((pw // 2, label_y1 - 80), subtitle.upper(), fill=(255, 255, 255, 230), anchor='mm')
    draw.text((pw // 2, label_y1 - 40), f'Net Wt: {net_wt}', fill=(255, 255, 255, 210), anchor='mm')
    
    # 3D shading on pouch
    shade = Image.new('RGBA', (pw, ph), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shade)
    # Side shadows for volume
    for i in range(25):
        alpha = int((25 - i) * 3)
        s_draw.line([(25 + i, 80), (20 + i, ph - 60)], fill=(0, 0, 0, alpha))
        s_draw.line([(pw - 25 - i, 80), (pw - 20 - i, ph - 60)], fill=(0, 0, 0, alpha))
    pouch = Image.alpha_composite(pouch, shade)
    
    # Position in canvas
    canvas = Image.new('RGBA', (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    pouch_shadow = create_shadow(pw, ph)
    canvas.paste(pouch_shadow, (0, 0), pouch_shadow)
    px = (CANVAS_W - pw) // 2
    py = BASELINE_Y - ph + 30
    canvas.paste(pouch, (px, py), pouch)
    canvas.save(f'public/images/products/{name.lower()}.png')
    print(f'{name} pouch saved!')

# TERRA: Vermicompost pouch (#3A2416 / #8A5A33 / #E8D2B0)
create_pouch_product('TERRA', (58, 36, 22, 255), (138, 90, 51, 255), 'Vermicompost Soil Conditioner', '1 kg')

# MEADOW: Cow Manure pouch (#6B5A1E / #D8B35A / #FFF1C9)
create_pouch_product('MEADOW', (107, 90, 30, 255), (216, 179, 90, 255), 'Enriched Cow Manure', '1 kg')

# STICKS: Plant Food Sticks Pack (#0F5D63 / #3FB8B5 / #CFF1EE)
def create_sticks_pack():
    pw, ph = 320, 720
    pack = Image.new('RGBA', (pw, ph), (0, 0, 0, 0))
    draw = ImageDraw.Draw(pack)
    
    # Modern tall sleek box / tube
    draw.rounded_rectangle([30, 60, pw - 30, ph - 30], radius=24, fill=(15, 93, 99, 255))
    # Accent top cap
    draw.rounded_rectangle([30, 60, pw - 30, 140], radius=24, fill=(63, 184, 181, 255))
    
    # Logo
    lw = int(pw * 0.5)
    lh = int(lw * white_logo.size[1] / white_logo.size[0])
    l_resized = white_logo.resize((lw, lh), Image.Resampling.LANCZOS)
    pack.paste(l_resized, ((pw - lw) // 2, 175), l_resized)
    
    # Vertical name
    letters = list('STICKS')
    start_y = 310
    step_y = 38
    for i, ch in enumerate(letters):
        draw.text((pw // 2, start_y + i * step_y), ch, fill=(255, 255, 255, 250), anchor='mm')
    
    # Graphic of sticks
    for i in range(5):
        sx = pw // 2 - 40 + i * 20
        draw.rounded_rectangle([sx - 4, 550, sx + 4, 620], radius=3, fill=(63, 184, 181, 255))
    
    draw.text((pw // 2, 645), 'SLOW-RELEASE PLANT FOOD', fill=(255, 255, 255, 230), anchor='mm')
    draw.text((pw // 2, 675), 'Pack of 30 Sticks', fill=(255, 255, 255, 210), anchor='mm')
    
    # Shading
    shade = Image.new('RGBA', (pw, ph), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shade)
    for i in range(20):
        alpha = int((20 - i) * 4)
        s_draw.line([(30 + i, 60), (30 + i, ph - 30)], fill=(0, 0, 0, alpha))
        s_draw.line([(pw - 30 - i, 60), (pw - 30 - i, ph - 30)], fill=(0, 0, 0, alpha))
    pack = Image.alpha_composite(pack, shade)
    
    canvas = Image.new('RGBA', (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    pack_shadow = create_shadow(pw, ph)
    canvas.paste(pack_shadow, (0, 0), pack_shadow)
    px = (CANVAS_W - pw) // 2
    py = BASELINE_Y - ph + 25
    canvas.paste(pack, (px, py), pack)
    canvas.save('public/images/products/sticks.png')
    print('Sticks pack saved!')

create_sticks_pack()

print('ALL 6 PRODUCTS GENERATED SUCCESSFULLY!')
