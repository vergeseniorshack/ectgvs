// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/** Include glob selecting every file below one worktree-relative folder. */
export function folderIncludePattern(path: string): string {
  const normalized = path.replace(/^\/+|\/+$/gu, '')
  return normalized === '' ? '**' : `${normalized}/**`
}
