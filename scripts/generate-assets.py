"""
Asset Generator Script for MoodFlow

Creates placeholder PNG files for the app icons.
In production, replace these with proper designed assets.

Run with: python scripts/generate-assets.py
"""

import os
import base64

# Minimal valid purple PNG (1x1 pixel)
purple_pixel_png = base64.b64decode(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=='
)

script_dir = os.path.dirname(os.path.abspath(__file__))
assets_dir = os.path.join(script_dir, '..', 'assets')

os.makedirs(assets_dir, exist_ok=True)

assets = [
    'icon.png',
    'splash.png',
    'adaptive-icon.png',
    'favicon.png',
    'notification-icon.png'
]

for asset in assets:
    file_path = os.path.join(assets_dir, asset)
    with open(file_path, 'wb') as f:
        f.write(purple_pixel_png)
    print(f'Created: {asset}')

print('\nPlaceholder assets created successfully!')
print('Note: Replace these with proper designed assets for production.')
