export type DiffLine = {
  type: 'same' | 'added' | 'removed'
  text: string
}

export function diffLines(original: string, modified: string): DiffLine[] {
  const a = original.split('\n')
  const b = modified.split('\n')
  const rows = a.length
  const cols = b.length
  const dp: number[][] = Array.from({ length: rows + 1 }, () => Array(cols + 1).fill(0))

  for (let i = rows - 1; i >= 0; i -= 1) {
    for (let j = cols - 1; j >= 0; j -= 1) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }

  const out: DiffLine[] = []
  let i = 0
  let j = 0
  while (i < rows && j < cols) {
    if (a[i] === b[j]) {
      out.push({ type: 'same', text: a[i] })
      i += 1
      j += 1
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ type: 'removed', text: a[i] })
      i += 1
    } else {
      out.push({ type: 'added', text: b[j] })
      j += 1
    }
  }
  while (i < rows) {
    out.push({ type: 'removed', text: a[i] })
    i += 1
  }
  while (j < cols) {
    out.push({ type: 'added', text: b[j] })
    j += 1
  }
  return out
}
