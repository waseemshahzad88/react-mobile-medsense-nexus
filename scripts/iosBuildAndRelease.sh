#!/bin/bash

# Clean the Node environment
rm -rf ./node_modules
rm -rf ./package-lock.json ./yarn.lock ./Gemfile.lock

# Clean the iOS environment
cd ios
rm -rf ./build ./export ./Medsense.xcarchive ./Pods
rm -rf ./Podfile.lock
cd ..

# Increment the build number in the package.json file
node ./scripts/incrementBuildNumber.js

# Set the iOS build number according to what is in the package.json file
./scripts/iosSetBuildNumber.sh

# Rebuild dependencies
cd ios
pod install
cd ..

# iOS build
cd ios
xcodebuild clean -workspace ./Medsense.xcworkspace -scheme Medsense
xcodebuild archive -workspace ./Medsense.xcworkspace -scheme Medsense -archivePath ./Medsense.xcarchive
xcodebuild -exportArchive -archivePath ./Medsense.xcarchive -exportPath ./export -exportOptionsPlist ./exportOptionsAdHoc.plist -allowProvisioningUpdates

# Upload the build to firebase
firebase appdistribution:distribute ./export/Medsense.ipa --app 1:991277269617:ios:62c70c534cd03b8c4991d0 --groups "medsense-engineering"
