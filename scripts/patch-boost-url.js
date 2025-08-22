const fs = require("fs");
const path = require("path");

const targets = [
  "react-native-vision-camera",
  "react-native-reanimated",
  "react-native-screens",
  "react-native-gesture-handler",
  "react-native-date-picker",
  "react-native-encrypted-storage",
  "react-native-image-crop-picker",
  "react-native-tcp-socket",
  "react-native-svg",
  "react-native-safe-area-context",
  "react-native-wifi-reborn"
];

targets.forEach((pkg) => {
  const gradleFile = path.join(__dirname, `../node_modules/${pkg}/android/build.gradle`);
  if (!fs.existsSync(gradleFile)) {
    console.log(`⚠️ Skipping missing: ${pkg}`);
    return;
  }

  let content = fs.readFileSync(gradleFile, "utf8");
  console.log(`📄 Original ${pkg} build.gradle content:`, content);

  let needsPatch = false;

  // Ensure compileSdkVersion 34
  const sdkRegex = /compileSdkVersion\s+\d+/g;
  if (sdkRegex.test(content)) {
    content = content.replace(sdkRegex, 'compileSdkVersion 34');
    needsPatch = true;
    console.log(`✅ Updated compileSdkVersion to 34 for: ${pkg}`);
  }

  // Remove buildToolsVersion
  const buildToolsRegex = /buildToolsVersion\s+['"].*['"]/g;
  if (buildToolsRegex.test(content)) {
    content = content.replace(buildToolsRegex, '');
    needsPatch = true;
    console.log(`✅ Removed buildToolsVersion for: ${pkg}`);
  }

  // Patch buildConfig
  if (!(content.includes("buildFeatures") && content.includes("buildConfig true"))) {
    content = content.replace(
      /(compileSdkVersion.*?\n)/,
      `$1    buildFeatures {\n        buildConfig true\n    }\n`
    );
    needsPatch = true;
    console.log(`✅ Added buildConfig for: ${pkg}`);
  }

  // Patch namespace for packages
  const namespaces = {
    "react-native-reanimated": "com.swmansion.reanimated",
    "react-native-screens": "com.swmansion.rnscreens",
    "react-native-gesture-handler": "com.swmansion.gesturehandler",
    "react-native-date-picker": "com.henninghall.date_picker",
    "react-native-encrypted-storage": "com.emeraldsanto.encryptedstorage",
    "react-native-image-crop-picker": "com.reactnative.ivpusic.imagepicker",
    "react-native-tcp-socket": "com.asterinet.react.tcpsocket",
    "react-native-svg": "com.horcrux.svg",
    "react-native-safe-area-context": "com.th3rdwave.safeareacontext",
    "react-native-vision-camera": "com.mrousavy.camera",
    "react-native-wifi-reborn": "com.reactlibrary.wifi"
  };
  if (namespaces[pkg] && !/namespace\s+["'][^"']+["']/.test(content) && !pkg.startsWith('@react-native-firebase/')) {
    content = content.replace(
      /(android\s*\{)/,
      `$1\n    namespace "${namespaces[pkg]}"`
    );
    needsPatch = true;
    console.log(`✅ Added namespace for: ${pkg}`);
  }

  // Add Kotlin compiler options
  if (!content.includes('jvmTarget = "11"')) {
    content = content.replace(
      /(android\s*{[\s\S]*?)(})/,
      `$1    tasks.withType(org.jetbrains.kotlin.gradle.tasks.KotlinCompile).configureEach {\n        kotlinOptions {\n            jvmTarget = "11"\n            freeCompilerArgs += "-Xskip-metadata-version-check"\n        }\n    }\n$2`
    );
    needsPatch = true;
    console.log(`✅ Added Kotlin compiler options for: ${pkg}`);
  }

  // Patch Boost URL for react-native-vision-camera and react-native-reanimated
  if (pkg === "react-native-vision-camera" || pkg === "react-native-reanimated") {
    const boostRegex = /https:\/\/boostorg\.jfrog\.io\/artifactory\/main\/release\/\$\{transformedVersion\}\/source\/boost_\$\{BOOST_VERSION\}\.tar\.gz/g;
    const fixedUrl = "https://sourceforge.net/projects/boost/files/boost/${transformedVersion}/boost_${BOOST_VERSION}.tar.gz/download";
    if (boostRegex.test(content)) {
      content = content.replace(boostRegex, fixedUrl);
      needsPatch = true;
      console.log(`✅ Patched Boost URL in: ${pkg}`);
    } else {
      console.log(`ℹ️ No Boost URL patch needed for: ${pkg}`);
    }
  }

  // Patch react-native-reanimated specific configurations
  if (pkg === "react-native-reanimated") {
    // Disable assertMinimalReactNativeVersionTask
    const versionCheckRegex = /tasks\.register.*assertMinimalReactNativeVersionTask.*/g;
    if (versionCheckRegex.test(content)) {
      content = content.replace(versionCheckRegex, '// $& // Disabled to support React Native 0.72.17');
      needsPatch = true;
      console.log(`✅ Disabled assertMinimalReactNativeVersionTask for: ${pkg}`);
    }
  }

  // Patch ReanimatedKeyboardEventListener.java for react-native-reanimated
  if (pkg === "react-native-reanimated") {
    const javaFile = path.join(__dirname, "../node_modules/react-native-reanimated/android/src/main/java/com/swmansion/reanimated/keyboard/ReanimatedKeyboardEventListener.java");
    if (fs.existsSync(javaFile)) {
      let javaContent = fs.readFileSync(javaFile, "utf8");
      console.log(`📄 Original ${pkg} ReanimatedKeyboardEventListener.java content:`, javaContent);

      const actionBarRegex = /findViewById\(com\.swmansion\.reanimated\.R\.id\.action_bar_root\)/g;
      if (actionBarRegex.test(javaContent)) {
        javaContent = javaContent.replace(actionBarRegex, '// $& // Disabled due to missing R.id.action_bar_root');
        fs.writeFileSync(javaFile, javaContent, "utf8");
        console.log(`✅ Patched ${pkg} ReanimatedKeyboardEventListener.java to disable action_bar_root references`);
        console.log(`📄 Updated ${pkg} ReanimatedKeyboardEventListener.java content:`, javaContent);
        needsPatch = true;
      } else {
        console.log(`ℹ️ No action_bar_root patch needed for ${pkg} ReanimatedKeyboardEventListener.java`);
      }
    } else {
      console.log(`Error: ${pkg} ReanimatedKeyboardEventListener.java not found at ${javaFile}`);
    }
  }

  // Remove package attribute for all packages
  const manifestFile = path.join(__dirname, `../node_modules/${pkg}/android/src/main/AndroidManifest.xml`);
  if (fs.existsSync(manifestFile)) {
    let manifestContent = fs.readFileSync(manifestFile, "utf8");
    console.log(`📄 Original ${pkg} AndroidManifest.xml content:`, manifestContent);

    const packageRegex = /package\s*=\s*".*?"/;
    if (packageRegex.test(manifestContent)) {
      manifestContent = manifestContent.replace(packageRegex, '');
      fs.writeFileSync(manifestFile, manifestContent, "utf8");
      console.log(`✅ Removed package attribute from ${pkg} AndroidManifest.xml`);
      console.log(`📄 Updated ${pkg} AndroidManifest.xml content:`, manifestContent);
      needsPatch = true;
    } else {
      console.log(`ℹ️ No package attribute patch needed for ${pkg} AndroidManifest.xml`);
    }
  } else {
    console.log(`ℹ️ ${pkg} AndroidManifest.xml not found`);
  }

  if (needsPatch) {
    fs.writeFileSync(gradleFile, content, "utf8");
    console.log(`✅ Modified ${pkg} build.gradle`);
    console.log(`📄 Updated ${pkg} build.gradle content:`, content);
  } else {
    console.log(`ℹ️ No build.gradle patch needed for: ${pkg}`);
  }
});

// Patch react-native-vision-camera CameraDeviceDetails.kt
console.log("Patching react-native-vision-camera CameraDeviceDetails.kt...");
const cameraDeviceDetailsFile = path.join(__dirname, "../node_modules/react-native-vision-camera/android/src/main/java/com/mrousavy/camera/core/CameraDeviceDetails.kt");
if (fs.existsSync(cameraDeviceDetailsFile)) {
  let content = fs.readFileSync(cameraDeviceDetailsFile, "utf8");
  console.log(`📄 Original react-native-vision-camera CameraDeviceDetails.kt content:`, content);

  let needsPatch = false;

  // Add kotlin.math import
  if (!content.includes('import kotlin.math.*')) {
    content = content.replace(
      /(package com\.mrousavy\.camera\.core\n)/,
      `$1import kotlin.math.*\n`
    );
    needsPatch = true;
    console.log(`✅ Added kotlin.math import for: react-native-vision-camera CameraDeviceDetails.kt`);
  }

  if (needsPatch) {
    fs.writeFileSync(cameraDeviceDetailsFile, content, "utf8");
    console.log("✅ Modified react-native-vision-camera CameraDeviceDetails.kt");
    console.log("📄 Updated react-native-vision-camera CameraDeviceDetails.kt content:", content);
  } else {
    console.log("ℹ️ react-native-vision-camera CameraDeviceDetails.kt already patched");
  }
} else {
  console.log("Error: react-native-vision-camera CameraDeviceDetails.kt not found");
}

// Patch @react-native/gradle-plugin
console.log("Patching @react-native/gradle-plugin...");
const gradlePluginFile = path.join(__dirname, "../node_modules/@react-native/gradle-plugin/build.gradle.kts");
if (fs.existsSync(gradlePluginFile)) {
  let content = fs.readFileSync(gradlePluginFile, "utf8");
  console.log(`📄 Original @react-native/gradle-plugin build.gradle.kts content:`, content);

  let needsPatch = false;
  let newContent = content;

  // Remove duplicate KotlinCompile imports
  const importRegex = /^import org\.jetbrains\.kotlin\.gradle\.tasks\.KotlinCompile$/gm;
  const matches = content.match(importRegex);
  if (matches && matches.length > 1) {
    let firstImportIndex = content.indexOf(matches[0]);
    newContent = content.slice(0, firstImportIndex) + matches[0] + content.slice(firstImportIndex).replace(importRegex, '');
    needsPatch = true;
    console.log("✅ Removed duplicate KotlinCompile imports in @react-native/gradle-plugin");
  }

  // Remove duplicate freeCompilerArgs entries
  const flag = 'freeCompilerArgs += "-Xskip-metadata-version-check"';
  const flagRegex = /freeCompilerArgs\s*\+=\s*"-Xskip-metadata-version-check"/g;
  const flagMatches = newContent.match(flagRegex);
  if (flagMatches && flagMatches.length > 1) {
    let firstFlagIndex = newContent.indexOf(flagMatches[0]);
    newContent = newContent.slice(0, firstFlagIndex) + flagMatches[0] + newContent.slice(firstFlagIndex).replace(flagRegex, '');
    needsPatch = true;
    console.log("✅ Removed duplicate freeCompilerArgs entries in @react-native/gradle-plugin");
  }

  // Add Kotlin compiler options
  if (!newContent.includes(flag)) {
    if (!newContent.includes("import org.jetbrains.kotlin.gradle.tasks.KotlinCompile")) {
      let lastImportMatch;
      let match;
      while ((match = importRegex.exec(newContent)) !== null) {
        lastImportMatch = match;
      }
      let importInsertPos = lastImportMatch ? lastImportMatch.index + lastImportMatch[0].length : newContent.indexOf('\n', newContent.indexOf('*/') + 2) + 1;
      newContent = newContent.slice(0, importInsertPos) + '\nimport org.jetbrains.kotlin.gradle.tasks.KotlinCompile\n' + newContent.slice(importInsertPos);
      needsPatch = true;
      console.log("✅ Added KotlinCompile import in @react-native/gradle-plugin");
    }
    newContent += '\n\ntasks.withType<KotlinCompile>().configureEach {\n    kotlinOptions {\n        jvmTarget = "11"\n        ' + flag + '\n    }\n}\n';
    needsPatch = true;
    console.log("✅ Added Kotlin compiler options to @react-native/gradle-plugin");
  }

  if (needsPatch) {
    fs.writeFileSync(gradlePluginFile, newContent, "utf8");
    console.log("✅ Modified @react-native/gradle-plugin build.gradle.kts");
    console.log("📄 Updated @react-native/gradle-plugin build.gradle.kts content:", newContent);
  } else {
    console.log("ℹ️ No build.gradle.kts patch needed for: @react-native/gradle-plugin");
  }
}

// Generate patch-package files
console.log("Generating patch-package files...");
targets.forEach((pkg) => {
  console.log(`Running patch-package for ${pkg}...`);
  const { execSync } = require('child_process');
  try {
    execSync(`npx patch-package ${pkg}`, { stdio: 'inherit' });
    console.log(`✅ Generated patch for: ${pkg}`);
  } catch (error) {
    console.log(`⚠️ Failed to generate patch for ${pkg}: ${error.message}`);
  }
});