from flask import Flask, render_template, request, jsonify, session, redirect, url_for
from config import Config
from model.predictor import predict_image, predict_demo

app = Flask(__name__)
app.config.from_object(Config)
app.secret_key = Config.SECRET_KEY

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/contact')
def contact():
    return render_template('contact.html')

@app.route('/analyze', methods=['POST'])
def analyze():
    if 'image' not in request.files:
        return jsonify({'success': False, 'message': 'No image uploaded.'}), 400

    file = request.files['image']
    if not file.filename:
        return jsonify({'success': False, 'message': 'No file selected.'}), 400

    result = predict_image(file, app.config['UPLOAD_FOLDER'])

    if not result['success']:
        return jsonify({'success': False, 'message': result['message']}), 400

    session['predictions'] = result['predictions']
    session['filename'] = result['filename']
    return jsonify({
        'success': True,
        'redirect': url_for('result', filename=result['filename'])
    })

@app.route('/result/<filename>')
def result(filename):
    predictions = session.pop('predictions', None)
    if not predictions:
        return redirect(url_for('home'))
    return render_template('result.html', filename=filename, predictions=predictions)

@app.route('/demo', methods=['POST'])
def demo():
    result = predict_demo()
    session['predictions'] = result['predictions']
    session['filename'] = 'demo_sample.jpg'
    return jsonify({
        'success': True,
        'redirect': url_for('result', filename='demo_sample.jpg')
    })

@app.errorhandler(404)
def not_found(e):
    return render_template('error.html', error_code=404, error_message='Page not found.'), 404

@app.errorhandler(413)
def too_large(e):
    return render_template('error.html', error_code=413, error_message='File too large. Max 16MB allowed.'), 413

@app.errorhandler(500)
def server_error(e):
    return render_template('error.html', error_code=500, error_message='Internal server error. Please try again later.'), 500

if __name__ == '__main__':
    app.run(debug=Config.DEBUG, host=Config.HOST, port=Config.PORT)
