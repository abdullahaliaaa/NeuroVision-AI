import os
from PIL import Image
import numpy as np

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}
TARGET_SIZE = (224, 224)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def load_and_preprocess(image_path, target_size=TARGET_SIZE):
    img = Image.open(image_path).convert('RGB')
    img = img.resize(target_size)
    img_array = np.array(img, dtype=np.float32)
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

def save_upload(file, upload_folder):
    os.makedirs(upload_folder, exist_ok=True)
    filename = f"{os.urandom(8).hex()}_{file.filename}"
    filepath = os.path.join(upload_folder, filename)
    file.save(filepath)
    return filename, filepath
