#!/bin/bash

# Clean the Node environment
rm -rf ./node_modules
rm -rf ./package-lock.json ./yarn.lock ./Gemfile.lock

# Clean the Android environment
cd android
rm -rf ./.gradle ./.idea ./app/build ./build
rm -rf ./Gemfile.lock
cd ..

# Increment the build number in the package.json file
node ./scripts/incrementBuildNumber.js

# Rebuild dependencies
npm install

# Android build
cd android
./gradlew clean
./gradlew bundleMedsenseProduction

# Upload the build to firebase
firebase appdistribution:distribute ./app/build/outputs/apk/medsenseStaging/release/app-medsense-staging-release.apk \
    --app 1:991277269617:android:159b2d50e4e436a64991d0 \
    --groups "medsense-engineering"