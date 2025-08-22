// metro.config.js
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

module.exports = mergeConfig(defaultConfig, {
  transformer: {
    getTransformOptions: async () => ({
      transform: { experimentalImportSupport: false, inlineRequires: true },
    }),
  },
  resolver: {
    // Allow deep imports like @babel/runtime/helpers/*
    unstable_enablePackageExports: false,
  },
});



// const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
// const path = require('path');

// const defaultConfig = getDefaultConfig(__dirname);

// const customConfig = {
//   transformer: {
//     ...defaultConfig.transformer,
//     getTransformOptions: async () => ({
//       transform: {
//         experimentalImportSupport: false,
//         inlineRequires: true,
//       },
//     }),
//   },
//   resolver: {
//     ...defaultConfig.resolver,
//     sourceExts: [...defaultConfig.resolver.sourceExts, 'jsx', 'ts', 'tsx'],
//     resolveRequest: (context, moduleName, platform) => {
//       // Fix css-tree requiring "./generic"
//       if (
//         moduleName === './generic' &&
//         context.originModulePath.includes('css-tree')
//       ) {
//         return {
//           filePath: path.resolve(
//             __dirname,
//             'node_modules/css-tree/lib/lexer/generic.js'
//           ),
//           type: 'sourceFile',
//         };
//       }
//       return context.resolveRequest(context, moduleName, platform);
//     },
//   },
// };

// module.exports = mergeConfig(defaultConfig, customConfig);
