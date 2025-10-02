# Docker Setup for Perle Segmentation Backend

This document explains how to run the Perle Segmentation backend using Docker.

## Prerequisites

- Docker and Docker Compose installed on your system
- Git (to clone the repository)

## Quick Start

### Production Mode

1. **Build and start all services:**

   ```bash
   docker-compose up --build
   ```

2. **Access the application:**
   - API: http://localhost:3001
   - Health check: http://localhost:3001/health
   - MongoDB: localhost:27017

### Development Mode

1. **Start with development configuration:**

   ```bash
   docker-compose --profile dev up --build
   ```

2. **Or use the override file for development:**
   ```bash
   docker-compose up --build
   ```

## Services

### Application Service

- **Container**: `perle-segmentation-app`
- **Port**: 3001
- **Environment**: Production
- **Features**: TypeScript compilation, optimized build

### Development Service

- **Container**: `perle-segmentation-app-dev`
- **Port**: 3002 (when using dev profile)
- **Environment**: Development
- **Features**: Hot reloading, source code mounting

### MongoDB Service

- **Container**: `perle-segmentation-mongodb`
- **Port**: 27017
- **Database**: perle_segmentation
- **Credentials**: admin/password123

## Environment Variables

The application uses the following environment variables:

- `NODE_ENV`: Environment (development/production)
- `PORT`: Application port (default: 3001)
- `MONGODB_URI`: MongoDB connection string

## Docker Commands

### Build and Run

```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d --build

# Start only specific services
docker-compose up mongodb app
```

### Development

```bash
# Start with development profile
docker-compose --profile dev up --build

# View logs
docker-compose logs -f app

# Execute commands in running container
docker-compose exec app sh
```

### Management

```bash
# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Rebuild specific service
docker-compose build app

# View running containers
docker-compose ps
```

## Database

### MongoDB Access

```bash
# Connect to MongoDB container
docker-compose exec mongodb mongosh

# Or connect from host
mongosh mongodb://admin:password123@localhost:27017/perle_segmentation?authSource=admin
```

### Data Persistence

- MongoDB data is persisted in a Docker volume named `mongodb_data`
- Data survives container restarts and rebuilds
- To reset database: `docker-compose down -v`

## Troubleshooting

### Common Issues

1. **Port already in use:**

   ```bash
   # Check what's using the port
   lsof -i :3001
   # Kill the process or change the port in docker-compose.yml
   ```

2. **MongoDB connection issues:**

   - Ensure MongoDB service is running: `docker-compose ps`
   - Check MongoDB logs: `docker-compose logs mongodb`
   - Verify connection string in environment variables

3. **Build failures:**
   ```bash
   # Clean build
   docker-compose build --no-cache
   # Or remove all containers and images
   docker system prune -a
   ```

### Logs

```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs app
docker-compose logs mongodb

# Follow logs in real-time
docker-compose logs -f app
```

## Production Deployment

For production deployment:

1. **Update environment variables:**

   - Set secure MongoDB credentials
   - Configure proper MONGODB_URI
   - Set NODE_ENV=production

2. **Use production compose file:**

   ```bash
   docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
   ```

3. **Consider using:**
   - External MongoDB service
   - Load balancer
   - SSL/TLS termination
   - Health checks and monitoring

## File Structure

```
.
├── Dockerfile              # Production Docker image
├── Dockerfile.dev          # Development Docker image
├── docker-compose.yml      # Main compose configuration
├── docker-compose.override.yml  # Local development overrides
├── .dockerignore           # Files to exclude from build context
└── README-Docker.md        # This documentation
```
