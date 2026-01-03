const path = require('path')
const fs = require('fs')

// #region agent log
const logPath = path.resolve(__dirname, '../../../.cursor/debug.log')
const log = (message, data) => {
  const logEntry = JSON.stringify({
    location: 'postcss.config.cjs',
    message,
    data,
    timestamp: Date.now(),
    sessionId: 'debug-session',
    runId: 'postcss-debug',
    hypothesisId: 'PostCSS'
  }) + '\n'
  try {
    fs.appendFileSync(logPath, logEntry)
  } catch (e) {
    // Ignore log errors
  }
}
// #endregion

// Resolve from root node_modules (monorepo hoisting)
// From packages/demo-app, go up 2 levels to reach naridon-monorepo/node_modules
const rootNodeModules = path.resolve(__dirname, '../../node_modules')

// #region agent log
log('PostCSS config loading', {
  __dirname,
  rootNodeModules,
  rootExists: fs.existsSync(rootNodeModules),
  localNodeModules: path.resolve(__dirname, 'node_modules'),
  localExists: fs.existsSync(path.resolve(__dirname, 'node_modules'))
})
// #endregion

// Try to require from root first, then local
let tailwindcss, autoprefixer
let tailwindcssPath, autoprefixerPath

try {
  // #region agent log
  log('Attempting to resolve tailwindcss from root', { rootNodeModules })
  // #endregion
  tailwindcssPath = require.resolve('tailwindcss', { paths: [rootNodeModules] })
  // #region agent log
  log('Resolved tailwindcss path', { tailwindcssPath, exists: fs.existsSync(tailwindcssPath) })
  // #endregion
  tailwindcss = require(tailwindcssPath)
  // #region agent log
  log('Successfully loaded tailwindcss', { 
    tailwindcssType: typeof tailwindcss,
    hasDefault: tailwindcss && typeof tailwindcss.default !== 'undefined'
  })
  // #endregion
} catch (e) {
  // #region agent log
  log('Error loading tailwindcss from root', { 
    error: String(e),
    message: e.message,
    stack: e.stack
  })
  // #endregion
  try {
    // Fallback to local node_modules
    tailwindcssPath = require.resolve('tailwindcss')
    tailwindcss = require(tailwindcssPath)
    // #region agent log
    log('Loaded tailwindcss from local', { tailwindcssPath })
    // #endregion
  } catch (e2) {
    // #region agent log
    log('Failed to load tailwindcss from local', { error: String(e2) })
    // #endregion
    throw e2
  }
}

try {
  autoprefixerPath = require.resolve('autoprefixer', { paths: [rootNodeModules] })
  autoprefixer = require(autoprefixerPath)
  // #region agent log
  log('Successfully loaded autoprefixer', { autoprefixerPath })
  // #endregion
} catch (e) {
  autoprefixer = require('autoprefixer')
  // #region agent log
  log('Loaded autoprefixer from local', {})
  // #endregion
}

// Handle default export if needed
if (tailwindcss && typeof tailwindcss.default === 'function') {
  tailwindcss = tailwindcss.default
}
if (autoprefixer && typeof autoprefixer.default === 'function') {
  autoprefixer = autoprefixer.default
}

// #region agent log
log('PostCSS config final state', {
  tailwindcssType: typeof tailwindcss,
  autoprefixerType: typeof autoprefixer,
  tailwindcssPath,
  autoprefixerPath
})
// #endregion

module.exports = {
  plugins: {
    tailwindcss,
    autoprefixer,
  },
}

