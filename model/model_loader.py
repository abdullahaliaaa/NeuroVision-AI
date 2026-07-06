import os
import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input, decode_predictions
import numpy as np
from PIL import Image

MODEL = None

def get_model():
    global MODEL
    if MODEL is None:
        MODEL = MobileNetV2(weights='imagenet')
    return MODEL

def load_image(image_path, target_size=(224, 224)):
    img = Image.open(image_path).convert('RGB')
    img = img.resize(target_size)
    img_array = np.array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = preprocess_input(img_array)
    return img_array

def predict(image_path, top_k=5):
    model = get_model()
    img_array = load_image(image_path)
    predictions = model.predict(img_array, verbose=0)
    decoded = decode_predictions(predictions, top=top_k)[0]
    return [
        {'label': class_id, 'description': desc, 'confidence': float(conf)}
        for (class_id, desc, conf) in decoded
    ]
