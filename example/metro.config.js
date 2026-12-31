const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "..");
const localNodeModules = path.resolve(projectRoot, "node_modules");
const anchorFile = path.resolve(projectRoot, "package.json");
const projectPrefix = projectRoot + path.sep;

const SINGLETON_PREFIXES = [
  "react",
  "react-dom",
  "react-native",
  "react-native-web",
  "@tamagui/",
];

function isSingletonModule(moduleName) {
  return SINGLETON_PREFIXES.some((prefix) =>
    prefix.endsWith("/")
      ? moduleName.startsWith(prefix)
      : moduleName === prefix || moduleName.startsWith(`${prefix}/`),
  );
}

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

// extraNodeModules is only a fallback, so imports from the symlinked parent repo
// (akara-tamagui "file:..") otherwise resolve the root node_modules/react and
// duplicate React/Tamagui in the bundle. Redirect singleton imports to example/.
const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    isSingletonModule(moduleName) &&
    context.originModulePath &&
    !context.originModulePath.startsWith(projectPrefix)
  ) {
    const nextContext = {
      ...context,
      originModulePath: anchorFile,
    };
    return (defaultResolveRequest ?? context.resolveRequest)(
      nextContext,
      moduleName,
      platform,
    );
  }

  return (defaultResolveRequest ?? context.resolveRequest)(
    context,
    moduleName,
    platform,
  );
};

module.exports = config;
