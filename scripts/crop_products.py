import os
from PIL import Image

BASE_DIR = "public/images/products"
OUT_DIR = "public/images/products/cropped"
os.makedirs(OUT_DIR, exist_ok=True)

def crop_card(src_rel: str, layout: str, card_idx: int, out_slug: str):
    """
    Crop the clean square/rect product photo out of a 1-card, 2-card, or 3-card Ugaoo screenshot.
    """
    im = Image.open(os.path.join(BASE_DIR, src_rel))
    w, h = im.size

    # Vertical bounds: skip top border & bottom text/buttons
    y1 = int(h * 0.03)
    y2 = int(h * 0.72)

    if layout == "3":
        # 3 cards across
        boxes = [
            (int(w * 0.012), int(w * 0.313)),
            (int(w * 0.332), int(w * 0.633)),
            (int(w * 0.652), int(w * 0.953)),
        ]
        x1, x2 = boxes[card_idx]
    elif layout == "2":
        # 2 cards across
        boxes = [
            (int(w * 0.020), int(w * 0.465)),
            (int(w * 0.495), int(w * 0.945)),
        ]
        x1, x2 = boxes[card_idx]
    elif layout == "1":
        # 1 card
        x1 = int(w * 0.035)
        x2 = int(w * 0.91)
    else:
        raise ValueError(f"Unknown layout: {layout}")

    cropped = im.crop((x1, y1, x2, y2))
    out_path = os.path.join(OUT_DIR, f"{out_slug}.jpg")
    cropped.save(out_path, quality=92)
    print(f"Saved {out_path} ({cropped.size})")

CROPS = [
    # --- SOIL ---
    ("soil/soil-1.jpg", "3", 0, "garden-red-soil"),
    ("soil/soil-1.jpg", "3", 1, "organic-veggie-mix-5kg"),
    ("soil/soil-2.jpg", "3", 0, "perlite-250gm"),
    ("soil/soil-2.jpg", "3", 1, "cactus-succulent-potting-mix"),
    ("soil/soil-3.jpg", "3", 0, "garden-soil-mix"),
    ("soil/soil-3.jpg", "3", 1, "pot-o-mix-5kg"),
    ("soil/soil-3.jpg", "3", 2, "cocopeat-block"),
    ("soil/soil-4.jpg", "2", 0, "featherlite-200g"),
    ("soil/soil-5.jpg", "1", 0, "moss-500g"),
    ("soil/soil-6.jpg", "3", 0, "decompressed-coco-peat-powder"),
    ("soil/soil-6.jpg", "3", 1, "hydrostone-leca-balls-6l"),

    # --- PESTICIDE ---
    ("pesticide/pesticide-1.jpg", "1", 0, "neem-oil-100ml"),
    ("pesticide/pesticide-2.jpg", "3", 0, "mealy-shield-100ml"),
    ("pesticide/pesticide-2.jpg", "3", 1, "herbal-ant-repellent-spray"),
    ("pesticide/pesticide-2.jpg", "3", 2, "ant-repellent-gel-50ml"),
    ("pesticide/pesticide-3.jpg", "2", 0, "mealybug-magic-spray"),
    ("pesticide/pesticide-3.jpg", "2", 1, "neem-guard-500ml"),

    # --- FERTILIZER ---
    ("soil/soil-1.jpg", "3", 2, "bone-meal"),
    ("soil/soil-2.jpg", "3", 2, "tulsi-pushti-1kg"),
    ("soil/soil-4.jpg", "2", 1, "goat-manure-1kg"),
    ("soil/soil-6.jpg", "3", 2, "rooting-hormone-powder-50g"),
    ("fertilizer/fertilizer-1.jpg", "3", 0, "rose-royale-fertiliser-500gm"),
    ("fertilizer/fertilizer-1.jpg", "3", 1, "potash-meal-1kg"),
    ("fertilizer/fertilizer-1.jpg", "3", 2, "epsom-salt-1kg"),
    ("fertilizer/fertilizer-2.jpg", "3", 0, "plant-food-green-sticks"),
    ("fertilizer/fertilizer-2.jpg", "3", 1, "vermicompost"),
    ("fertilizer/fertilizer-2.jpg", "3", 2, "cow-manure"),
    ("fertilizer/fertilizer-3.jpg", "3", 1, "plant-food-green-bloom-sticks"),
    ("fertilizer/fertilizer-3.jpg", "3", 2, "mustard-cake-powder"),
    ("fertilizer/fertilizer-4.jpg", "3", 0, "rootmaster-sticks"),
    ("fertilizer/fertilizer-4.jpg", "3", 1, "humic-acid-powder-1kg"),
    ("fertilizer/fertilizer-4.jpg", "3", 2, "bio-dap-fertilizer"),
    ("fertilizer/fertilizer-5.jpg", "3", 0, "neem-cake-powder"),
    ("fertilizer/fertilizer-5.jpg", "3", 1, "plant-tonic-spray-500ml"),
    ("fertilizer/fertilizer-5.jpg", "3", 2, "plant-food-bloom-sticks"),
    ("fertilizer/fertilizer-6.jpg", "3", 0, "npk-00-52-34"),
    ("fertilizer/fertilizer-6.jpg", "3", 1, "lucky-bamboo-fertilizer"),
    ("fertilizer/fertilizer-6.jpg", "3", 2, "npk-19-19-19"),
    ("fertilizer/fertilizer-7.jpg", "1", 0, "grow-tab"),
    ("fertilizer/fertilizer-8.jpg", "1", 0, "plant-fertilizer-pellets-1kg"),
    ("fertilizer/fertilizer-9.jpg", "3", 0, "leafresh-plant-shampoo-100ml"),
    ("fertilizer/fertilizer-9.jpg", "3", 1, "humic-acid-spray-500ml"),
    ("fertilizer/fertilizer-9.jpg", "3", 2, "humic-fulvic-liquid-1l"),

    # --- GARDENING DECOR ---
    ("gardening-decor/gardening-decor-1.jpg", "3", 0, "pebbles-white-1kg"),
    ("gardening-decor/gardening-decor-1.jpg", "3", 1, "sustee-watermeter"),
    ("gardening-decor/gardening-decor-1.jpg", "3", 2, "onyx-ruby-polished-pebbles-1kg"),
    ("gardening-decor/gardening-decor-2.jpg", "1", 0, "onyx-yellow-polished-pebbles-1kg"),
    ("gardening-decor/gardening-decor-3.jpg", "1", 0, "black-polished-pebbles-1kg"),
    ("gardening-decor/gardening-decor-4.jpg", "1", 0, "onyx-sea-blue-polished-pebbles-1kg"),
    ("gardening-decor/gardening-decor-5.jpg", "1", 0, "pebbles-coloured-1kg"),
    ("gardening-decor/gardening-decor-6.jpg", "1", 0, "onyx-mixed-colors-polished-pebbles-1kg"),
]

if __name__ == "__main__":
    for src_rel, layout, idx, slug in CROPS:
        crop_card(src_rel, layout, idx, slug)
    print(f"Total cropped: {len(CROPS)}")
