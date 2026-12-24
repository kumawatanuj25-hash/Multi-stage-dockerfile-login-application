#!/bin/bash
set -euo pipefail

AWS_REGION="ap-south-1"
PARAMETER_NAME="/login-app/JWT_SECRET"

: "${IMAGE_TAG:?IMAGE_TAG is required}"
: "${PUBLIC_IP:?PUBLIC_IP is required}"

JWT_SECRET=$(aws ssm get-parameter \
  --name "$PARAMETER_NAME" \
  --with-decryption \
  --region "$AWS_REGION" \
  --query "Parameter.Value" \
  --output text)

CLIENT_IMAGE="anuj2529/login-app-client:${IMAGE_TAG}"
SERVER_IMAGE="anuj2529/login-app-server:${IMAGE_TAG}"

docker pull "$SERVER_IMAGE"
docker pull "$CLIENT_IMAGE"

mkdir -p /opt/login-app/data

docker rm -f app-server app-client 2>/dev/null || true

docker run -d \
  --name app-server \
  --restart unless-stopped \
  -p 5000:5000 \
  -e NODE_ENV=production \
  -e PORT=5000 \
  -e JWT_SECRET="$JWT_SECRET" \
  -e JWT_EXPIRES_IN=1h \
  -e CORS_ORIGIN="http://${PUBLIC_IP}:8080" \
  -e DATA_DIR=/app/data \
  -v /opt/login-app/data:/app/data \
  "$SERVER_IMAGE"

docker run -d \
  --name app-client \
  --restart unless-stopped \
  -p 8080:8080 \
  -e PORT=8080 \
  -e API_URL="http://${PUBLIC_IP}:5000" \
  "$CLIENT_IMAGE"

unset JWT_SECRET
docker ps
