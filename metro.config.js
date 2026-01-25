const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require('uniwind/metro');
const { resolve } = require('metro-resolver');
const path = require("path");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName.startsWith('@/')) {
    const newPath = path.resolve(__dirname, moduleName.slice(2));
    return resolve(context, newPath, platform);
  }

  if (moduleName.startsWith('~/')) {
    const newPath = path.resolve(__dirname, 'src', moduleName.slice(2));
    return resolve(context, newPath, platform);
  }

  if (moduleName.startsWith('app/')) {
    const newPath = path.resolve(__dirname, 'src', 'app', moduleName.slice(4));
    return resolve(context, newPath, platform);
  }

  return context.resolveRequest(context, moduleName, platform);
};

module.exports = withUniwindConfig(config, {
  cssEntryFile: './global.css',
});
