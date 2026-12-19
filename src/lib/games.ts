const PREFIX = 'cverse-game:'

export function gameSessionKey(slug: string): string {
  return `${PREFIX}${slug}`
}

export function readGameCopy(slug: string): string | null {
  try {
    return sessionStorage.getItem(gameSessionKey(slug))
  } catch {
    return null
  }
}

export function writeGameCopy(slug: string, html: string): void {
  sessionStorage.setItem(gameSessionKey(slug), html)
}

export function clearGameCopy(slug: string): void {
  sessionStorage.removeItem(gameSessionKey(slug))
}

export function downloadHtml(filename: string, html: string): void {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function applyBeginnerTheme(
  html: string,
  colours: { avatar: string; theme: string; background: string }
): string {
  const style = `<style id="cverse-beginner-theme">:root{--cverse-avatar:${colours.avatar};--cverse-theme:${colours.theme};--cverse-bg:${colours.background};}body{background:var(--cverse-bg);}</style>`
  if (html.includes('id="cverse-beginner-theme"')) {
    return html.replace(/<style id="cverse-beginner-theme">[\s\S]*?<\/style>/, style)
  }
  if (html.includes('</head>')) return html.replace('</head>', `${style}</head>`)
  return `${style}${html}`
}
