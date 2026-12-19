from rembg import remove
from PIL import Image
import io

print("Testing rembg...")
# Create a small dummy image
img = Image.new('RGB', (100, 100), color = 'red')
img_byte_arr = io.BytesIO()
img.save(img_byte_arr, format='PNG')
img_byte_arr = img_byte_arr.getvalue()

output = remove(img_byte_arr)
print("Success!")
