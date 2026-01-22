#!/bin/bash
# QuestDo Android Environment Setup Script
# Run this inside the Docker container to verify/update Android SDK

set -e

echo "====================================="
echo "QuestDo Android Environment Setup"
echo "====================================="

# Verify Java installation
echo ""
echo "Checking Java installation..."
java -version

# Verify Android SDK
echo ""
echo "Checking Android SDK..."
echo "ANDROID_HOME: $ANDROID_HOME"

# List installed packages
echo ""
echo "Installed SDK packages:"
sdkmanager --list_installed

# Accept all licenses
echo ""
echo "Accepting SDK licenses..."
yes | sdkmanager --licenses 2>/dev/null || true

# Update SDK components if needed
echo ""
echo "Checking for SDK updates..."
sdkmanager --update

# Verify platform-tools
echo ""
echo "Verifying ADB installation..."
adb --version

echo ""
echo "====================================="
echo "Environment setup complete!"
echo "====================================="
echo ""
echo "To connect a physical Android device:"
echo "1. Enable USB debugging on your device"
echo "2. Connect via USB and run: adb devices"
echo ""
echo "To use Expo Go app:"
echo "1. Install Expo Go from Play Store"
echo "2. Run: npx expo start"
echo "3. Scan the QR code with Expo Go"
echo ""
