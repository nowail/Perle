# 🛠️ Node.js + Express REST API with TypeScript

A RESTful API for managing annotations with area-based ranking functionality.

## 📁 Project Structure

```
project-root/
│
├── src/
│   ├── controllers/      # Request handler logic
│   │   └── annotationController.ts
│   ├── models/           # Data models
│   │   └── Annotation.ts
│   ├── routes/           # API route definitions
│   │   └── annotationRoutes.ts
│   ├── setup/            # Database configuration
│   │   └── db.ts
│   └── index.ts          # Entry point of the server
│
├── tsconfig.json         # TypeScript configuration
├── package.json          # Project metadata and dependencies
└── .env                  # Environment variables
```

## ✅ Functional Requirements

### 1. Save an Annotation

- **Endpoint**: `POST /api/annotations`
- **Body**: `{ "label": "cat", "annotator": "john_doe", "width": 300, "height": 300 }`
- **Response**: Created annotation with calculated area

### 2. Retrieve an Annotation

- **By ID**: `GET /api/annotations/id/{id}`
- **By Label**: `GET /api/annotations/label/{label}`
- **By Annotator**: `GET /api/annotations/annotator/{annotator}`
- **All Annotations**: `GET /api/annotations`

### 3. Determine Relative Rank by Area

- **Endpoint**: `GET /api/annotations/{id}/rank`
- **Response**: Rank, area, and total annotations
- **Example**: Annotation A (300×300 = 90,000) → rank 1, Annotation B (100×200 = 20,000) → rank 2

## 🚀 Setup & Installation

### Prerequisites

- Node.js 18+
- MongoDB Atlas account

### Installation

```bash
# Install dependencies
npm install

# Create .env file
echo "MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/" > .env
echo "PORT=3000" >> .env

# Build the project
npm run build

# Start the server
npm start

# Or run in development mode
npm run dev
```

## 📊 API Endpoints

| Method | Endpoint                                 | Description                  |
| ------ | ---------------------------------------- | ---------------------------- |
| GET    | `/health`                                | Health check                 |
| POST   | `/api/annotations`                       | Create annotation            |
| GET    | `/api/annotations`                       | Get all annotations          |
| GET    | `/api/annotations/id/{id}`               | Get annotation by ID         |
| GET    | `/api/annotations/label/{label}`         | Get annotations by label     |
| GET    | `/api/annotations/annotator/{annotator}` | Get annotations by annotator |
| GET    | `/api/annotations/{id}/rank`             | Get annotation rank by area  |

## 🧪 Testing Examples

### Create Annotations

```bash
# Create first annotation (300×300 = 90,000 area)
curl -X POST http://localhost:3000/api/annotations \
  -H "Content-Type: application/json" \
  -d '{"label": "cat", "annotator": "john_doe", "width": 300, "height": 300}'

# Create second annotation (100×200 = 20,000 area)
curl -X POST http://localhost:3000/api/annotations \
  -H "Content-Type: application/json" \
  -d '{"label": "dog", "annotator": "jane_doe", "width": 100, "height": 200}'
```

### Test Ranking

```bash
# Get rank of first annotation (should be rank 1)
curl http://localhost:3000/api/annotations/{id}/rank

# Get rank of second annotation (should be rank 2)
curl http://localhost:3000/api/annotations/{id}/rank
```

### Retrieve Annotations

```bash
# Get all annotations
curl http://localhost:3000/api/annotations

# Get by label
curl http://localhost:3000/api/annotations/label/cat

# Get by annotator
curl http://localhost:3000/api/annotations/annotator/john_doe
```

## 🏗️ Architecture

### Clean Architecture Principles

- **Controllers**: Handle HTTP requests and responses
- **Models**: Define data structure and business logic
- **Routes**: Define API endpoints and middleware
- **TypeScript**: Strong typing throughout the application

### Area Calculation

- **Formula**: `area = width × height`
- **Automatic**: Calculated before saving to database
- **Ranking**: Sorted by area in descending order (largest first)

## 🔧 Environment Variables

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
PORT=3000
```

## 📝 Notes

- All annotations are stored in MongoDB
- Area is automatically calculated and stored
- Rankings are determined by area in descending order
- All endpoints return JSON responses
- Error handling included for all operations
