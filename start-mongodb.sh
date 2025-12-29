#!/bin/bash

# Start MongoDB using docker run (if docker-compose is not available)
echo "Starting MongoDB container..."

docker run -d \
  --name weather-app-mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_DATABASE=weather-app \
  --restart unless-stopped \
  mongo:7.0

echo "MongoDB container started!"
echo "To stop: docker stop weather-app-mongodb"
echo "To remove: docker rm weather-app-mongodb"

