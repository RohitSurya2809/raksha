# RAKSHA Guardian API Documentation

## Base URL
```
http://localhost:3001
```

## Endpoints

### 1. Health Check

Check if the API is online and operational.

**Endpoint:** `GET /health`

**Response:**
```json
{
  "status": "ok",
  "service": "RAKSHA Guardian API",
  "timestamp": "2026-01-08T08:38:00.000Z",
  "uptime": 123.456
}
```

**Status Codes:**
- `200` - API is healthy and running

---

### 2. Analyze Crop Image

Upload a crop image for disease/pest analysis.

**Endpoint:** `POST /api/guardian/protect`

**Request:**
- **Content-Type:** `multipart/form-data`
- **Body:**
  - `image` (file, required) - Image file (JPG, PNG, WebP, etc.)
  - Max file size: 10MB

**Example using curl:**
```bash
curl -X POST http://localhost:3001/api/guardian/protect \
  -F "image=@/path/to/crop-image.jpg"
```

**Example using JavaScript:**
```javascript
const formData = new FormData();
formData.append('image', fileInput.files[0]);

const response = await fetch('http://localhost:3001/api/guardian/protect', {
  method: 'POST',
  body: formData
});

const data = await response.json();
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "pest_detected": false,
    "disease_detected": true,
    "disease_name": "Early Blight",
    "severity": "High",
    "confidence_score": 92,
    "affected_area_percentage": 45,
    "organic_protectants": [
      "Neem oil spray (2-3 times per week)",
      "Remove and destroy infected leaves",
      "Apply copper-based fungicide"
    ],
    "chemical_protectants": [
      "Mancozeb",
      "Chlorothalonil",
      "Azoxystrobin"
    ],
    "prevention_measures": [
      "Improve air circulation",
      "Avoid overhead watering",
      "Rotate crops annually",
      "Use disease-resistant varieties"
    ],
    "model_name": "RAKSHA-Guardian-Mock-v1.0",
    "analysis_timestamp": "2026-01-08T08:38:12.345Z"
  }
}
```

**Error Responses:**

**400 Bad Request - No Image Provided:**
```json
{
  "error": "Bad Request",
  "message": "No image file provided. Please upload an image."
}
```

**400 Bad Request - Invalid File Type:**
```json
{
  "error": "Invalid File Type",
  "message": "Please upload an image file (JPG, PNG, etc.)"
}
```

**400 Bad Request - File Too Large:**
```json
{
  "error": "File Too Large",
  "message": "Image size must be less than 10MB"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Analysis Failed",
  "message": "RAKSHA could not analyze this image. Please try another photo."
}
```

---

## Data Types

### GuardianResult

| Field | Type | Description |
|-------|------|-------------|
| `pest_detected` | boolean | Whether a pest was detected |
| `disease_detected` | boolean | Whether a disease was detected |
| `pest_name` | string? | Name of detected pest (if applicable) |
| `disease_name` | string? | Name of detected disease (if applicable) |
| `severity` | string | Severity level: "Low", "Moderate", "High", or "Critical" |
| `confidence_score` | number | Confidence percentage (0-100) |
| `affected_area_percentage` | number | Estimated affected area (0-100) |
| `organic_protectants` | string[] | List of organic treatment options |
| `chemical_protectants` | string[] | List of chemical treatment options |
| `prevention_measures` | string[] | List of prevention recommendations |
| `model_name` | string | AI model identifier |
| `analysis_timestamp` | string | ISO 8601 timestamp of analysis |

---

## Rate Limiting

Currently no rate limiting is enforced in development. In production, consider implementing rate limiting to prevent abuse.

---

## CORS

The API allows cross-origin requests from:
- `http://localhost:3000` (Frontend development server)
- `http://localhost:3001` (Backend)

Additional origins can be configured in the backend `.env` file using the `ALLOWED_ORIGINS` variable.

---

## Error Handling

All errors follow a consistent format:

```json
{
  "error": "Error Type",
  "message": "Detailed error message"
}
```

Common HTTP status codes:
- `200` - Success
- `400` - Client error (bad request, invalid input)
- `404` - Endpoint not found
- `500` - Server error

---

## Mock AI vs. Real AI

The current implementation uses a **mock AI service** that returns deterministic but realistic responses based on simple image characteristics. This allows for rapid development and testing without requiring a real AI model.

### Integrating Real AI

To integrate a real AI model:

1. Edit `backend/src/services/aiGuardianService.ts`
2. Replace the `analyzeImage` function implementation with calls to your AI service
3. Keep the same function signature and return type
4. Options include:
   - Custom TensorFlow.js model
   - PyTorch model via Python API
   - Cloud services (Google Vision, AWS Rekognition)
   - PlantVillage API
   - Custom trained model

The frontend will work seamlessly with real AI as long as the response format matches the `GuardianResult` interface.


## Error Responses

- `400 Bad Request`: Missing image, unsupported file type, or file larger than 10MB.
- `500 Internal Server Error`: Unexpected analysis failure.
