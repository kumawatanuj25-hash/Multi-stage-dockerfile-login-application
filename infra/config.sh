#!/bin/bash

AWS_REGION="ap-south-1"
INSTANCE_TYPE="t3.micro"
INSTANCE_NAME="login-app-ec2"
SECURITY_GROUP_NAME="login-app-sg"
VOLUME_SIZE=8

CLIENT_IMAGE="anuj2529/login-app-client"
SERVER_IMAGE="anuj2529/login-app-server"

CLIENT_PORT=8080
SERVER_PORT=5000
