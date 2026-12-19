import os
from rembg import remove
from PIL import Image, ImageDraw
import numpy as np

# Load original
input_path = 'public/assets/asset-24.jpg'
img = Image.open(input_path).convert('RGBA')
width, height = img.size

# Ensure output directory exists
os.makedirs('public/assets/confession-layers', exist_ok=True)

def save_layer(image, name):
    output_path = f'public/assets/confession-layers/{name}.png'
    image.save(output_path)
    print(f'Saved: {output_path}')

# TV Box for masking (including antenna and frame)
# Original TV was around (233, 416, 266, 177)
# Antenna extends upwards.
tv_mask_box = (200, 320, 540, 630)

# 1. SKY LAYER
sky_layer = img.copy()
mask = Image.new('L', (width, height), 0)
draw = ImageDraw.Draw(mask)
# Sky is roughly upper 40%
draw.rectangle([0, 0, width, int(height * 0.42)], fill=255)
# REMOVE TV from sky
draw.rectangle(tv_mask_box, fill=0)
sky_layer.putalpha(mask)
save_layer(sky_layer, 'sky')

# 2. GROUND LAYER
ground_layer = img.copy()
mask = Image.new('L', (width, height), 0)
draw = ImageDraw.Draw(mask)
# Ground is lower 60%
draw.rectangle([0, int(height * 0.40), width, height], fill=255)
# REMOVE TV from ground
draw.rectangle(tv_mask_box, fill=0)
ground_layer.putalpha(mask)
save_layer(ground_layer, 'ground')

# 3. TV LAYER (Using rembg)
# Precise TV coordinates: Left 233, Top 416, Width 266, Height 177
# We add a small padding for rembg to breathe
pad = 20
tv_box = (233 - pad, 416 - pad, 233 + 266 + pad, 416 + 177 + pad)
tv_crop = img.crop(tv_box)
tv_removed = remove(tv_crop)
# Place it back
tv_full = Image.new('RGBA', (width, height), (0, 0, 0, 0))
tv_full.paste(tv_removed, (tv_box[0], tv_box[1]))
save_layer(tv_full, 'tv')

# 4. RABBIT LAYER (Using rembg)
# Precise Rabbit coordinates: Left 344, Top 564, Width 49, Height 144
pad_r = 15
rabbit_box = (344 - pad_r, 564 - pad_r, 344 + 49 + pad_r, 564 + 144 + pad_r)
rabbit_crop = img.crop(rabbit_box)
rabbit_removed = remove(rabbit_crop)
# Place it back
rabbit_full = Image.new('RGBA', (width, height), (0, 0, 0, 0))
rabbit_full.paste(rabbit_removed, (rabbit_box[0], rabbit_box[1]))
save_layer(rabbit_full, 'rabbit')
