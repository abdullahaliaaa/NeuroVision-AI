import os
import uuid
from datetime import datetime

def generate_filename(original_filename):
    ext = original_filename.rsplit('.', 1)[1].lower() if '.' in original_filename else 'jpg'
    return f"{uuid.uuid4().hex}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.{ext}"

def format_confidence(confidence):
    return f"{confidence * 100:.1f}%"

def clean_old_files(upload_folder, max_files=50):
    files = sorted(
        [os.path.join(upload_folder, f) for f in os.listdir(upload_folder)],
        key=os.path.getmtime
    )
    while len(files) > max_files:
        os.remove(files.pop(0))

def get_file_size_mb(filepath):
    return round(os.path.getsize(filepath) / (1024 * 1024), 2)
