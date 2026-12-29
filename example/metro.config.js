const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "..");
const localNodeModules = path.resolve(projectRoot, "node_modules");

const config = getDefaultConfig(projectRoot);

// Allow Metro to resolve the local akara-tamagui package linked via "file:..".
config.watchFolders = [workspaceRoot];

// Prefer example/node_modules first while keeping hierarchical lookup enabled
// so nested deps like react-native/node_modules/@react-native/virtualized-lists resolve.
config.resolver.nodeModulesPaths = [localNodeModules];
config.resolver.extraNodeModules = {
  react: path.resolve(localNodeModules, "react"),
  "react-dom": path.resolve(localNodeModules, "react-dom"),
  "react-native": path.resolve(localNodeModules, "react-native"),
  "react-native-web": path.resolve(localNodeModules, "react-native-web"),
  "@tamagui/core": path.resolve(localNodeModules, "@tamagui/core"),
  "@tamagui/button": path.resolve(localNodeModules, "@tamagui/button"),
  "@tamagui/input": path.resolve(localNodeModules, "@tamagui/input"),
};

module.exports = config;
