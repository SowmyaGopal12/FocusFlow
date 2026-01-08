# make_icons.py
from PIL import Image, ImageDraw, ImageFont
import os

def create_simple_icon(size, filename):
    # Create image with white background
    img = Image.new('RGB', (size, size), color='white')
    draw = ImageDraw.Draw(img)
    
    # Draw a colored rectangle
    margin = 2
    draw.rectangle(
        [margin, margin, size - margin, size - margin],
        fill=(102, 126, 234)  # Purple color #667eea
    )
    
    # Try to add text
    try:
        # Try to use a larger font and scale down
        font_size = max(10, size // 2)
        font = ImageFont.truetype("arial.ttf", font_size)
    except:
        # Fallback to default font
        font = ImageFont.load_default()
    
    # Add "F" text
    text = "F"
    text_width = draw.textlength(text, font=font)
    text_height = font_size
    
    # Center the text
    x = (size - text_width) / 2
    y = (size - text_height) / 2
    
    draw.text((x, y), text, fill=(255, 255, 255), font=font)
    
    # Save
    img.save(filename, 'PNG')
    print(f"✅ Created {filename} ({size}x{size})")

# Create icons
os.makedirs("icons", exist_ok=True)
create_simple_icon(16, "icons/icon16.png")
create_simple_icon(48, "icons/icon48.png")
create_simple_icon(128, "icons/icon128.png")