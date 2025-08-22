#!/usr/bin/env bash -e

# Extract version and build numbers from the package.json file.
PACKAGE_VERSION=$(cat ./package.json | grep version | head -1 | awk -F: '{ print $2 }' | sed 's/[\",]//g' | tr -d '[[:space:]]')
BUILD_NUMBER=$(cat ./package.json | grep build | head -1 | awk -F: '{ print $2 }' | sed 's/[\",]//g' | tr -d '[[:space:]]')

# Enter the iOS directory
cd ios

# Update iOS project with AGVTool.
agvtool new-marketing-version ${PACKAGE_VERSION#*v}
agvtool new-version -all $BUILD_NUMBER

# Update the MARKETING_VERSION for the project file.
sed -i '' "/MARKETING_VERSION/s/\(MARKETING_VERSION = \).*/\1${PACKAGE_VERSION#*v};/" "./Medsense.xcodeproj/project.pbxproj"

# Log
ECHO iOS build version is: $PACKAGE_VERSION
ECHO iOS build number is: $BUILD_NUMBER
ECHO
