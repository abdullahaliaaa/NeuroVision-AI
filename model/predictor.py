import os
from model.model_loader import predict as model_predict
from utils.image_processing import allowed_file, save_upload
from werkzeug.utils import secure_filename

def predict_image(file, upload_folder, top_k=5):
    if not file or not file.filename:
        return {'success': False, 'message': 'No file provided.'}

    if not allowed_file(file.filename):
        return {'success': False, 'message': f'Invalid file type. Allowed: png, jpg, jpeg, gif, webp.'}

    filename, filepath = save_upload(file, upload_folder)

    try:
        predictions = model_predict(filepath, top_k=top_k)
        return {
            'success': True,
            'filename': filename,
            'predictions': predictions
        }
    except Exception as e:
        return {'success': False, 'message': f'Prediction failed: {str(e)}'}

def predict_demo():
    return {
        'success': True,
        'predictions': [
            {'label': 'n02124075', 'description': 'Egyptian cat', 'confidence': 0.89},
            {'label': 'n02123159', 'description': 'tabby cat', 'confidence': 0.06},
            {'label': 'n02123045', 'description': 'tiger cat', 'confidence': 0.03},
            {'label': 'n02127052', 'description': 'lynx', 'confidence': 0.01},
            {'label': 'n02120079', 'description': 'Siamese cat', 'confidence': 0.005},
        ]
    }
