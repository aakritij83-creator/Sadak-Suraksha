from flask import Flask, request, jsonify
from functools import wraps
import os
import random

app = Flask(__name__)

# Placeholder for actual YOLOv8 model loading
# try:
#     from ultralytics import YOLO
#     model = YOLO('best.pt')  # Load trained pothole detection model
# except ImportError:
#     model = None

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'ok', 'message': 'AI Microservice is running'})

@app.route('/detect', methods=['POST'])
def detect_pothole():
    if 'image' not in request.files:
        return jsonify({'error': 'No image provided'}), 400

    file = request.files['image']
    
    # In a real deployment:
    # results = model(file)
    # detections = results[0].boxes
    
    # Simulation:
    # 80% chance to detect a pothole, random confidence between 0.6 and 0.99
    num_potholes = random.choice([0, 1, 1, 2, 3])
    is_pothole = num_potholes > 0
    confidence = round(random.uniform(0.6, 0.99), 2) if is_pothole else 0.0
    
    # Determine severity based on simulated confidence
    severity = 'Low'
    if is_pothole:
        if confidence > 0.85:
            severity = 'High'
        elif confidence > 0.7:
            severity = 'Medium'
            
    return jsonify({
        'pothole_detected': is_pothole,
        'confidence_score': confidence,
        'num_potholes': num_potholes,
        'suggested_severity': severity
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    app.run(host='0.0.0.0', port=port)
