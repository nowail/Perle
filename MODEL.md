## Data Model

### User

- **name**: string – display name
- **email**: string – unique
- **role**: 'annotator' | 'admin' | 'viewer'
- **createdAt/updatedAt**: Date

### Project

- **name**: string
- **description**: string (optional)
- **createdBy**: ObjectId(User)
- **status**: 'active' | 'completed' | 'archived'
- **createdAt/updatedAt**: Date

### Image

- **projectId**: ObjectId(Project)
- **uri**: string – URL or storage path
- **width**: number – pixels
- **height**: number – pixels
- **metadata**: object (optional)
- **createdAt/updatedAt**: Date

### Annotation

- **projectId**: ObjectId(Project)
- **imageId**: ObjectId(Image)
- **label**: string – semantic class or tag
- **annotatorId**: ObjectId(User)
- **mask**: Mask (one of below)
- **bbox**: { x, y, width, height } normalized in [0,1] (optional)
- **area**: number – pixel area (optional cache; computed if missing)
- **createdAt/updatedAt**: Date

### Mask (union)

- **PolygonMask**
  - `type`: 'polygon'
  - `rings`: Array of rings; each ring is array of `[x,y]` normalized in [0,1]
    - `rings[0]` outer boundary; subsequent rings are holes
- **RleMask**
  - `type`: 'rle'
  - `size`: `[height, width]`
  - `counts`: COCO-style RLE string
- **BitmapMask**
  - `type`: 'bitmap'
  - `size`: `[height, width]`
  - `data`: base64-encoded PNG (single-channel mask)

### Indexing & Queries

- Annotation indexed by `label`, `annotatorId`, `imageId`, and `projectId` for efficient retrieval.
- Area rank for an annotation computed relative to all annotations on the same `imageId`.

