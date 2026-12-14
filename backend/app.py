from flask import Flask, jsonify, request
from flask_cors import CORS
from food_recognition import detect

app = Flask(__name__)
CORS(app)

@app.route("/detect", methods=["POST"])
def detect_route():
    file = request.files.get("image")
    if not file:
        return jsonify({"error": "No image"}), 400
    try:
        return jsonify(detect(file))
    except Exception as e:
        print(e)
        return jsonify({"error": "Could not read image"}), 500

if __name__ == "__main__":
    app.run(port=5000)
