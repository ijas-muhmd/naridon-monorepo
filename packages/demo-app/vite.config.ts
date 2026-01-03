import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'

// Custom plugin to handle @ alias resolution for ui-components files
function uiComponentsAliasPlugin(): Plugin {
  const uiComponentsSrc = path.resolve(__dirname, "../ui-components/src")
  const demoAppSrc = path.resolve(__dirname, "./src")
  
  // #region agent log
  const log = (location: string, message: string, data: any, hypothesisId: string, runId: string = 'run1') => {
    fetch('http://127.0.0.1:7243/ingest/5d966868-d93f-42c4-b934-dcee7d20ae4f', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        location,
        message,
        data,
        timestamp: Date.now(),
        sessionId: 'debug-session',
        runId,
        hypothesisId
      })
    }).catch(() => {});
  };
  // #endregion
  
  return {
    name: 'ui-components-alias',
    enforce: 'pre', // Run before other plugins
    resolveId(id, importer) {
      // #region agent log
      log('vite.config.ts:resolveId', 'resolveId called', { id, importer, uiComponentsSrc, demoAppSrc }, 'A', 'post-fix');
      // #endregion
      
      if (!importer) {
        // #region agent log
        log('vite.config.ts:resolveId', 'No importer, returning null', { id }, 'A', 'post-fix');
        // #endregion
        return null
      }
      
      // Normalize paths for comparison (handle both Windows and Unix paths)
      const importerNormalized = path.normalize(importer).replace(/\\/g, '/').toLowerCase()
      const uiComponentsSrcNormalized = path.normalize(uiComponentsSrc).replace(/\\/g, '/').toLowerCase()
      const demoAppSrcNormalized = path.normalize(demoAppSrc).replace(/\\/g, '/').toLowerCase()
      
      // Check if importer is from ui-components
      const isFromUiComponents = importerNormalized.includes(uiComponentsSrcNormalized) ||
        importerNormalized.includes('ui-components/src') ||
        importerNormalized.includes('ui-components\\src')
      
      // #region agent log
      log('vite.config.ts:resolveId', 'Path analysis', {
        isFromUiComponents,
        id,
        idIsAbsolute: path.isAbsolute(id),
        idNormalized: path.isAbsolute(id) ? path.normalize(id).replace(/\\/g, '/').toLowerCase() : null
      }, 'D', 'post-fix');
      // #endregion
      
      if (isFromUiComponents) {
        let importPath: string
        let resolvedPath: string
        
        // Case 1: id is still @/ import (not yet resolved by Vite)
        if (id.startsWith('@/')) {
          importPath = id.replace(/^@\//, '')
          resolvedPath = path.resolve(uiComponentsSrc, importPath)
          // #region agent log
          log('vite.config.ts:resolveId', 'Handling @/ import from ui-components', {
            importPath,
            resolvedPath
          }, 'C', 'post-fix');
          // #endregion
        }
        // Case 2: id is already resolved to demo-app path (Vite resolved it first)
        else if (path.isAbsolute(id)) {
          const idNormalized = path.normalize(id).replace(/\\/g, '/').toLowerCase()
          // Check if it points to demo-app/src
          if (idNormalized.includes(demoAppSrcNormalized)) {
            // Extract the relative path from demo-app/src
            const relativePath = path.relative(demoAppSrc, id).replace(/\\/g, '/')
            // Re-resolve to ui-components/src
            resolvedPath = path.resolve(uiComponentsSrc, relativePath)
            // #region agent log
            log('vite.config.ts:resolveId', 'Re-resolving from demo-app to ui-components', {
              originalId: id,
              relativePath,
              resolvedPath
            }, 'D', 'post-fix');
            // #endregion
          } else {
            // Already pointing to correct location or somewhere else, let it through
            // #region agent log
            log('vite.config.ts:resolveId', 'Path already correct or external, returning null', {
              id
            }, 'D', 'post-fix');
            // #endregion
            return null
          }
        } else {
          // Not an @/ import and not absolute, let other resolvers handle it
          // #region agent log
          log('vite.config.ts:resolveId', 'Not @/ and not absolute, returning null', {
            id
          }, 'A', 'post-fix');
          // #endregion
          return null
        }
        
        // Try different file extensions (prioritize .tsx and .ts)
        const extensions = ['.tsx', '.ts', '.jsx', '.js', '']
        for (const ext of extensions) {
          const fullPath = ext ? resolvedPath + ext : resolvedPath
          try {
            const exists = fs.existsSync(fullPath)
            // #region agent log
            log('vite.config.ts:resolveId', 'Checking file existence', {
              fullPath,
              exists,
              extension: ext
            }, 'C', 'post-fix');
            // #endregion
            if (exists) {
              const finalPath = path.resolve(fullPath)
              // #region agent log
              log('vite.config.ts:resolveId', 'File found, returning path', {
                finalPath,
                originalId: id
              }, 'C', 'post-fix');
              // #endregion
              return finalPath
            }
          } catch (e) {
            // #region agent log
            log('vite.config.ts:resolveId', 'Error checking file', {
              fullPath,
              error: String(e)
            }, 'C', 'post-fix');
            // #endregion
          }
        }
        
        // #region agent log
        log('vite.config.ts:resolveId', 'File not found after trying all extensions', {
          resolvedPath,
          id
        }, 'C', 'post-fix');
        // #endregion
      }
      
      // Let Vite's default alias or other resolvers handle it
      // #region agent log
      log('vite.config.ts:resolveId', 'Returning null, letting default resolver handle', {
        id,
        importer
      }, 'D', 'post-fix');
      // #endregion
      return null
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [uiComponentsAliasPlugin(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "ui-components/src": path.resolve(__dirname, "../ui-components/src"),
    },
    preserveSymlinks: false,
  },
})
