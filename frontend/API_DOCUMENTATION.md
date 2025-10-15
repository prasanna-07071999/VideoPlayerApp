# API Documentation

# Get all Overlays
http://<your-backend-host>/api
Endpoints
Get All Overlays
URL: /overlays
Method: GET
Description: Retrieves a list of all overlay objects.
Response:
json
[
  {
    "_id": "unique-overlay-id",
    "type": "text|image|video",
    "content": "overlay content or URL",
    "x": 100,
    "y": 150,
    "size": 1.2
  },
  ...
]

# Get Single Overlay
URL: /overlays/<overlay_id>
Method: GET
Description: Retrieves details of a specific overlay.
Response:
json
{
  "_id": "unique-overlay-id",
  "type": "text|image|video",
  "content": "overlay content or URL",
  "x": 100,
  "y": 150,
  "size": 1.2
}

# Create Overlay
URL: /overlays
Method: POST
Description: Creates a new overlay.
Request Body:
json
{
  "type": "text|image|video",
  "content": "overlay content or URL",
  "x": 100,
  "y": 150,
  "size": 1.2
}
Response:
json
{
  "message": "Overlay created successfully",
  "overlay_id": "unique-overlay-id"
}

# Update Overlay
URL: /overlays/<overlay_id>
Method: PUT
Description: Updates an overlay’s data.
Request Body: (similar to create)
Response:

json
{
  "message": "Overlay updated successfully"
}

# Delete Overlay
URL: /overlays/<overlay_id>
Method: DELETE
Description: Deletes the specified overlay.
Response:
json
{
  "message": "Overlay deleted successfully"
}

# Clear All Overlays
URL: /overlays/clear
Method: POST
Description: Deletes all overlays from the database.
Response:
json
{
  "message": "All overlays cleared"
}

# Seed Overlays
URL: /overlays/seed
Method: POST
Description: Adds sample overlays for testing.
Response:
json
{
  "message": "Sample overlays added"
}