// Metro config — built on an exFAT external drive, which auto-creates AppleDouble
// "._" companion files. Exclude them so Metro/Expo Router never tries to bundle them.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const blockAppleDouble = /(^|[/\\])\._[^/\\]*$/;
config.resolver.blockList = Array.isArray(config.resolver.blockList)
  ? [...config.resolver.blockList, blockAppleDouble]
  : config.resolver.blockList
    ? [config.resolver.blockList, blockAppleDouble]
    : [blockAppleDouble];

module.exports = config;
