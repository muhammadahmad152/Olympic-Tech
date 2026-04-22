from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/route', methods=['POST'])
def route():
    data = request.json
    
    return jsonify({
        "fastest": "Ride - 15 min",
        "cheapest": "Bus - Rs 40",
        "balanced": "Bus + Auto"
    })

app.run(port=5000)