#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/config.sh"

INSTANCE_PROFILE="LoginAppEC2InstanceProfile"

echo "Checking for existing EC2 instance..."

INSTANCE_ID=$(aws ec2 describe-instances \
  --region "$AWS_REGION" \
  --filters \
    "Name=tag:Project,Values=LoginApplication" \
    "Name=tag:Name,Values=$INSTANCE_NAME" \
    "Name=instance-state-name,Values=pending,running,stopped" \
  --query "Reservations[0].Instances[0].InstanceId" \
  --output text)

if [[ "$INSTANCE_ID" != "None" && "$INSTANCE_ID" != "null" ]]; then
  echo "Existing instance found: $INSTANCE_ID"

  STATE=$(aws ec2 describe-instances \
    --region "$AWS_REGION" \
    --instance-ids "$INSTANCE_ID" \
    --query "Reservations[0].Instances[0].State.Name" \
    --output text)

  if [[ "$STATE" == "stopped" ]]; then
    aws ec2 start-instances --region "$AWS_REGION" --instance-ids "$INSTANCE_ID"
  fi
else
  echo "Creating new EC2 instance..."

  AMI_ID=$(aws ssm get-parameter \
    --region "$AWS_REGION" \
    --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \
    --query "Parameter.Value" \
    --output text)

  VPC_ID=$(aws ec2 describe-vpcs \
    --region "$AWS_REGION" \
    --filters "Name=is-default,Values=true" \
    --query "Vpcs[0].VpcId" \
    --output text)

  if [[ "$VPC_ID" == "None" || "$VPC_ID" == "null" ]]; then
    echo "Default VPC not found."
    exit 1
  fi

  SG_ID=$(aws ec2 describe-security-groups \
    --region "$AWS_REGION" \
    --filters "Name=group-name,Values=$SECURITY_GROUP_NAME" "Name=vpc-id,Values=$VPC_ID" \
    --query "SecurityGroups[0].GroupId" \
    --output text)

  if [[ "$SG_ID" == "None" || "$SG_ID" == "null" ]]; then
    SG_ID=$(aws ec2 create-security-group \
      --region "$AWS_REGION" \
      --group-name "$SECURITY_GROUP_NAME" \
      --description "Login Application access" \
      --vpc-id "$VPC_ID" \
      --query GroupId \
      --output text)
  fi

  aws ec2 authorize-security-group-ingress \
    --region "$AWS_REGION" \
    --group-id "$SG_ID" \
    --ip-permissions \
      "IpProtocol=tcp,FromPort=8080,ToPort=8080,IpRanges=[{CidrIp=0.0.0.0/0}]" \
      "IpProtocol=tcp,FromPort=5000,ToPort=5000,IpRanges=[{CidrIp=0.0.0.0/0}]" \
    2>/dev/null || true

  USER_DATA=$(base64 -w 0 "$SCRIPT_DIR/install_dependencies.sh")

  INSTANCE_ID=$(aws ec2 run-instances \
    --region "$AWS_REGION" \
    --image-id "$AMI_ID" \
    --instance-type "$INSTANCE_TYPE" \
    --security-group-ids "$SG_ID" \
    --iam-instance-profile "Name=$INSTANCE_PROFILE" \
    --user-data "file://$SCRIPT_DIR/install_dependencies.sh" \
    --count 1 \
    --block-device-mappings "DeviceName=/dev/xvda,Ebs={VolumeSize=$VOLUME_SIZE,VolumeType=gp3,DeleteOnTermination=true}" \
    --tag-specifications "ResourceType=instance,Tags=[{Key=Name,Value=$INSTANCE_NAME},{Key=Project,Value=LoginApplication}]" \
    --query "Instances[0].InstanceId" \
    --output text)

  echo "Created instance: $INSTANCE_ID"
fi

aws ec2 wait instance-running \
  --region "$AWS_REGION" \
  --instance-ids "$INSTANCE_ID"

echo "INSTANCE_ID=$INSTANCE_ID" >> "$GITHUB_ENV"

PUBLIC_IP=$(aws ec2 describe-instances \
  --region "$AWS_REGION" \
  --instance-ids "$INSTANCE_ID" \
  --query "Reservations[0].Instances[0].PublicIpAddress" \
  --output text)

echo "PUBLIC_IP=$PUBLIC_IP" >> "$GITHUB_ENV"
echo "EC2 instance: $INSTANCE_ID"
echo "Public IP: $PUBLIC_IP"

