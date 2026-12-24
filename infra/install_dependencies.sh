#!/bin/bash
set -euo pipefail

dnf install -y docker git awscli

systemctl enable docker
systemctl start docker

usermod -aG docker ec2-user

docker --version
git --version
aws --version

echo "Docker installation completed" > /var/log/login-app-setup-complete
