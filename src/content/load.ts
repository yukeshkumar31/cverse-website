import raw from '../../content/site.content.json'
import { siteContentSchema, type SiteContent } from './schema'

function formatZodError(error: unknown): string {
  if (error && typeof error === 'object' && 'issues' in error) {
    const issues = (error as { issues: Array<{ path: (string | number)[]; message: string }> }).issues
    return issues.map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`).join('\n')
  }
  return String(error)
}

export function parseSiteContent(input: unknown): SiteContent {
  const result = siteContentSchema.safeParse(input)
  if (!result.success) {
    throw new Error(`Invalid content/site.content.json\n${formatZodError(result.error)}`)
  }
  return result.data
}

export const siteContent = parseSiteContent(raw)
