# Development Mistakes and Lessons Learned

## Project: CheatSheets Hub - React + Vite Application

This document summarizes the mistakes encountered during project setup and development, along with the solutions and lessons learned.

---

## 1. Missing Dependencies (node_modules)

### Mistake
- Running `npm start` resulted in error: `'vite' is not recognized as an internal or external command`
- The `node_modules` folder was missing or incomplete

### Root Cause
- Dependencies were not installed after cloning/setting up the project
- Previous installation may have failed or been interrupted

### Solution
```bash
npm install
```

### Lesson Learned
- Always verify `node_modules` exists before running npm scripts
- Check if `package-lock.json` exists to ensure dependencies are properly tracked
- Use `Test-Path node_modules` in PowerShell to verify installation

---

## 2. ENOTEMPTY Error During npm install

### Mistake
```
npm error code ENOTEMPTY
npm error syscall rmdir
npm error path node_modules\immer
npm error errno -4051
npm error ENOTEMPTY: directory not empty, rmdir 'node_modules\immer'
```

### Root Cause
- Windows file system locking issues
- Some files in `node_modules` were locked by another process
- Corrupted or incomplete previous installation

### Solution
```powershell
# Remove node_modules completely
Remove-Item -Path "node_modules" -Recurse -Force

# Clear npm cache
npm cache clean --force

# Remove package-lock.json and reinstall
Remove-Item -Path "package-lock.json" -Force
npm install
```

### Lesson Learned
- On Windows, file locking can cause npm install issues
- Always clear cache and remove `node_modules` completely when encountering ENOTEMPTY errors
- Use `-Force` flag in PowerShell to handle locked files
- Consider using `rimraf` or similar tools for cross-platform compatibility

---

## 3. react-syntax-highlighter Vite Resolution Issues

### Mistake
```
[plugin:vite:import-analysis] Failed to resolve entry for package "react-syntax-highlighter". 
The package may have incorrect main/module/exports specified in its package.json.
```

### Root Cause
- `react-syntax-highlighter` has problematic package.json exports
- Vite's static analysis couldn't resolve the package entry point
- The package uses CommonJS exports that don't work well with Vite's ESM-first approach
- Attempts to use `/dist/esm/index.js` path failed because the file structure didn't match

### Attempted Solutions (That Didn't Work)
1. Adding to `optimizeDeps.include` - Still failed resolution
2. Using resolve alias - File paths didn't exist
3. Dynamic imports with `/dist/esm` paths - Files didn't exist at those paths
4. Custom Vite plugin - Complex and didn't resolve the issue

### Final Solution
**Simplified approach**: Removed `react-syntax-highlighter` dependency and used a simple `<pre><code>` block with styling instead.

```jsx
// Before (problematic)
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, vs } from 'react-syntax-highlighter/dist/esm/styles/prism';

// After (working)
<pre className="p-5 text-sm overflow-x-auto font-mono">
  <code>{code}</code>
</pre>
```

### Alternative Solutions (For Future Reference)
1. **Use a Vite-compatible alternative**:
   - `shiki` - Modern syntax highlighter with excellent Vite support
   - `prism-react-renderer` - Works better with Vite
   - `highlight.js` - Well-maintained alternative

2. **If you must use react-syntax-highlighter**:
   - Use dynamic imports at runtime (not build time)
   - Consider using a Vite plugin specifically designed for this package
   - Check package version compatibility with Vite

### Lesson Learned
- Some npm packages are not compatible with Vite's ESM-first approach
- Always check package compatibility before adding dependencies
- Sometimes simpler solutions (plain HTML/CSS) are better than complex libraries
- Research alternative packages that work better with modern build tools
- Test package imports early in development, not after building complex features

---

## 4. Port Already in Use Error

### Mistake
```
Error: Port 4028 is already in use
```

### Root Cause
- Previous dev server instance wasn't properly terminated
- Multiple Node.js processes running simultaneously
- Process didn't exit cleanly after Ctrl+C

### Solution

**Method 1: Find and kill specific port**
```powershell
Get-NetTCPConnection -LocalPort 4028 -ErrorAction SilentlyContinue | 
  Select-Object -ExpandProperty OwningProcess | 
  ForEach-Object { Stop-Process -Id $_ -Force }
```

**Method 2: Kill all Node.js processes**
```powershell
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | 
  Stop-Process -Force
```

**Method 3: One-liner**
```powershell
Get-NetTCPConnection -LocalPort 4028 -ErrorAction SilentlyContinue | 
  Select-Object -ExpandProperty OwningProcess | 
  Stop-Process -Force
```

### Lesson Learned
- Always properly terminate dev servers (Ctrl+C in terminal)
- Check for running processes before starting a new server
- Use `Get-NetTCPConnection` to find processes using specific ports
- Consider using different ports for different projects to avoid conflicts
- Add a script to `package.json` to kill processes before starting

---

## 5. Duplicate Object Key in vite.config.mjs

### Mistake
```
[WARNING] Duplicate key "resolve" in object literal [duplicate-object-key]
```

### Root Cause
- Accidentally added `resolve` configuration twice in `vite.config.mjs`
- Copy-paste error or merge conflict resolution mistake

### Solution
```javascript
// Before (duplicate)
export default defineConfig({
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  resolve: {  // ❌ Duplicate!
    dedupe: ['react', 'react-dom'],
  },
});

// After (fixed)
export default defineConfig({
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
});
```

### Lesson Learned
- Always review config files after making changes
- Use a linter/formatter to catch duplicate keys
- Be careful when merging code or copy-pasting configurations
- JavaScript objects can't have duplicate keys (last one wins)

---

## 6. Incorrect Import Path for Component

### Mistake
```
Failed to resolve import "./components/TopCheatSheetCard" from "src\pages\home-dashboard\index.jsx"
```

### Root Cause
- File was named `TopCheatSheet.jsx`
- Import statement referenced `TopCheatSheetCard` (wrong filename)
- Import paths must match actual filenames, not export names

### Solution
```javascript
// Before (wrong)
import TopCheatSheetCard from './components/TopCheatSheetCard';

// After (correct)
import TopCheatSheetCard from './components/TopCheatSheet';
```

**Note**: The component exports `TopCheatSheetCard`, but the import path must match the filename `TopCheatSheet.jsx`.

### Lesson Learned
- Import paths in JavaScript/React must match actual file names (case-sensitive)
- Export names can differ from file names, but import paths cannot
- Use consistent naming conventions: match filename with export name when possible
- Always verify file exists before importing
- Use IDE autocomplete to avoid typos in import paths

---

## 7. Route Import Path Mismatch

### Mistake
- Routes.jsx imported from `./pages/individual-cheat-sheet-page`
- Actual folder was named `individual-cheat-sheet`

### Solution
```javascript
// Fixed import path
import IndividualCheatSheetPage from './pages/individual-cheat-sheet';
```

### Lesson Learned
- Always verify folder names match import paths
- Use consistent naming conventions across the project
- Double-check imports after refactoring folder structure

---

## General Best Practices Learned

### 1. Dependency Management
- Always run `npm install` after cloning a project
- Clear cache when encountering installation issues
- Verify `node_modules` exists before running scripts
- Check package compatibility with your build tool (Vite, Webpack, etc.)

### 2. Error Handling
- Read error messages carefully - they often contain the solution
- Check file paths and names when imports fail
- Verify ports are available before starting servers
- Use proper process termination to avoid port conflicts

### 3. Configuration Files
- Review config files for syntax errors (duplicate keys, typos)
- Use linters and formatters to catch mistakes early
- Keep config files clean and well-organized
- Document non-obvious configurations

### 4. Import/Export Patterns
- Match import paths to actual file names
- Use consistent naming conventions
- Verify files exist before importing
- Use IDE features (autocomplete, go-to-definition) to verify paths

### 5. Development Workflow
- Test imports and dependencies early
- Kill processes properly before restarting
- Clear caches when encountering strange errors
- Keep a log of issues and solutions for future reference

---

## Tools and Commands Reference

### PowerShell Commands for Windows Development

**Check if port is in use:**
```powershell
Get-NetTCPConnection -LocalPort 4028
```

**Kill process on specific port:**
```powershell
Get-NetTCPConnection -LocalPort 4028 | 
  Select-Object -ExpandProperty OwningProcess | 
  Stop-Process -Force
```

**Kill all Node.js processes:**
```powershell
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | 
  Stop-Process -Force
```

**Check if folder exists:**
```powershell
Test-Path node_modules
```

**Clear npm cache:**
```powershell
npm cache clean --force
```

**Remove node_modules:**
```powershell
Remove-Item -Path "node_modules" -Recurse -Force
```

---

## Conclusion

Most of these mistakes were related to:
1. **File system and process management** (Windows-specific issues)
2. **Package compatibility** (react-syntax-highlighter with Vite)
3. **Configuration errors** (duplicate keys, wrong paths)
4. **Import/export mismatches** (filename vs export name)

The key takeaway is to:
- **Read error messages carefully** - they often point to the solution
- **Verify file paths and names** - many errors are simple typos
- **Test early and often** - catch issues before they compound
- **Keep a log** - document solutions for future reference
- **Use proper tooling** - linters, formatters, and IDE features help prevent mistakes

---

**Date Created**: January 2026  
**Project**: CheatSheets Hub  
**Tech Stack**: React 18, Vite 5, Tailwind CSS, React Router v6

