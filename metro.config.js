const { getDefaultConfig } = require('expo/metro-config');
const { swap } = require('./scripts/lang');

const config = getDefaultConfig(__dirname);
config.resolver.resolveRequest = (ctx, name, platform) => ctx.resolveRequest(ctx, swap(ctx.originModulePath, name), platform);
module.exports = config;
