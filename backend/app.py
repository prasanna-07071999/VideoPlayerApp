from flask import Flask, request, jsonify
from flask_pymongo import PyMongo
from bson.objectid import ObjectId
from flask_cors import CORS

app = Flask(__name__)

# MongoDB configuration - adjust URI if needed
app.config["MONGO_URI"] = "mongodb://localhost:27017/overlays"

mongo = PyMongo(app)
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}})

@app.route("/")
def home():
    return "Flask backend running"

@app.route('/clear-seed-data')
def clear_seed():
    mongo.db.overlays.delete_many({})
    return "All overlays cleared."

@app.route('/seed-data')
def seed_data():
    video_overlays = [
        {
    "type": "text",
    "content": "Welcome!",
    "x": 10,
    "y": 20,
    "size": 24
  },
  {
    "type": "image",
    "content": "https://res.cloudinary.com/dbalstzto/image/upload/v1760167776/Top_5_AI_Chatbots-7121010_an7ahz.jpg",
    "x": 200,
    "y": 100,
    "size": 80
  },
  {
    "type": "video",
    "content": "https://www.w3schools.com/html/mov_bbb.mp4",
    "x": 300,
    "y": 200,
    "size": 150
  },
  {
    "type": "text",
    "content": "Another Text",
    "x": 50,
    "y": 150,
    "size": 20
  },
  {
    "type": "image",
    "content": "https://res.cloudinary.com/dbalstzto/image/upload/v1757823893/2589601_Mailb_Mailbox_Apple_Pie_003-da802ff7a8984b2fa9aa0535997ab246_i5haml.jpg",
    "x": 100,
    "y": 250,
    "size": 50
  },
  {
    "type": "video",
    "content": "https://www.w3schools.com/html/movie.mp4",
    "x": 400,
    "y": 50,
    "size": 120
  }
    ]
    try:
        result = mongo.db.overlays.insert_many(video_overlays)
        print('Inserted IDs:', result.inserted_ids)
        return f"Inserted {len(result.inserted_ids)} overlays"
    except Exception as e:
        print("Seed data error:", e)
        return str(e)

# Read all overlays
@app.route("/api/overlays", methods=["GET"])
def get_overlays():
    overlays = list(mongo.db.overlays.find())
    for overlay in overlays:
        overlay["_id"] = str(overlay["_id"])
    return jsonify(overlays)

# Create overlay
@app.route("/api/overlays", methods=["POST"])
def create_overlay():
    data = request.json
    result = mongo.db.overlays.insert_one(data)
    return jsonify({"_id": str(result.inserted_id)}), 201



# Update overlay by ID
@app.route("/api/overlays/<overlay_id>", methods=["PUT"])
def update_overlay(overlay_id):
    data = request.json
    result = mongo.db.overlays.update_one({"_id": ObjectId(overlay_id)}, {"$set": data})
    if result.matched_count == 0:
        return jsonify({"error": "Overlay not found"}), 404
    return jsonify({"msg": "Overlay updated"})

# Delete overlay by ID
@app.route("/api/overlays/<overlay_id>", methods=["DELETE"])
def delete_overlay(overlay_id):
    result = mongo.db.overlays.delete_one({"_id": ObjectId(overlay_id)})
    if result.deleted_count == 0:
        return jsonify({"error": "Overlay not found"}), 404
    return jsonify({"msg": "Overlay deleted"})

if __name__ == "__main__":
    app.run(debug=True)
