#!/bin/bash
set -e

echo "Starting SonarQube..."

exec /opt/sonarqube/bin/linux-x86-64/sonar.sh console

