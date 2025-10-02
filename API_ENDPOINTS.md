# API Endpoints Documentation

## Project APIs

### Create a project

- **POST** `/api/projects`
- **Body**: `{ name: string, description?: string, createdBy: ObjectId }`
- **Response**: Project object with populated createdBy field

### Get all projects

- **GET** `/api/projects`
- **Response**: Array of projects with populated createdBy field

### Get project details

- **GET** `/api/projects/:id`
- **Response**: Project object with populated createdBy field

### Update project

- **PATCH** `/api/projects/:id`
- **Body**: `{ name?: string, description?: string, status?: 'active' | 'completed' | 'archived' }`
- **Response**: Updated project object

## Image APIs

### Upload image to a project

- **POST** `/api/images`
- **Body**: `{ projectId: ObjectId, uri: string, width: number, height: number, metadata?: any }`
- **Response**: Image object

### List images in a project

- **GET** `/api/images/project/:projectId`
- **Response**: Array of images for the specified project

### Get single image

- **GET** `/api/images/:id`
- **Response**: Image object with populated projectId field

## Annotation APIs

### Save an annotation

- **POST** `/api/annotations`
- **Body**: `{ projectId: ObjectId, imageId: ObjectId, label: string, annotatorId: ObjectId, mask: Mask, bbox?: BBox, area?: number }`
- **Response**: Annotation object

### Query annotations

- **GET** `/api/annotations?label=<label>&annotatorId=<userId>&imageId=<imageId>&projectId=<projectId>`
- **Response**: Array of annotations with populated fields

### Get annotation by ID

- **GET** `/api/annotations/:id`
- **Response**: Annotation object with populated fields

### Get annotations of an image sorted by area

- **GET** `/api/annotations/image/:imageId/rank`
- **Response**: Array of annotations sorted by area (descending)

### Get relative rank by area within an image

- **GET** `/api/annotations/:id/rank`
- **Response**: `{ annotationId: string, area: number, rank: number, total: number, imageId: ObjectId }`

## Data Models

### User

```typescript
{
  _id: ObjectId,
  name: string,
  email: string,
  role: 'annotator' | 'admin' | 'viewer',
  createdAt: Date,
  updatedAt: Date
}
```

### Project

```typescript
{
  _id: ObjectId,
  name: string,
  description?: string,
  createdBy: ObjectId (ref: User),
  status: 'active' | 'completed' | 'archived',
  createdAt: Date,
  updatedAt: Date
}
```

### Image

```typescript
{
  _id: ObjectId,
  projectId: ObjectId (ref: Project),
  uri: string,
  width: number,
  height: number,
  metadata?: any,
  createdAt: Date,
  updatedAt: Date
}
```

### Annotation

```typescript
{
  _id: ObjectId,
  projectId: ObjectId (ref: Project),
  imageId: ObjectId (ref: Image),
  label: string,
  annotatorId: ObjectId (ref: User),
  mask: Mask,
  bbox?: BBox,
  area: number,
  createdAt: Date,
  updatedAt: Date
}
```

## Mask Types

### PolygonMask

```typescript
{
  type: 'polygon',
  rings: Array<Array<[number, number]>> // First ring is outer boundary, subsequent are holes
}
```

### RleMask

```typescript
{
  type: 'rle',
  size: [number, number], // [height, width]
  counts: string // COCO-style RLE string
}
```

### BitmapMask

```typescript
{
  type: 'bitmap',
  size: [number, number], // [height, width]
  data: string // base64-encoded PNG (single-channel mask)
}
```

### BBox (Optional)

```typescript
{
  x: number,
  y: number,
  width: number,
  height: number
}
```

## Environment Variables

- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 3001)
