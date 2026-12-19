import { describe, expect, it } from 'vitest'
import { parseSiteContent, siteContent } from '../content/load'
import raw from '../../content/site.content.json'

describe('site content', () => {
  it('parses the published content file', () => {
    expect(parseSiteContent(raw).brand.name).toBe('C-VERSE')
  })

  it('keeps the six approved courses', () => {
    expect(siteContent.curriculum.courses.map((c) => c.name.en)).toEqual([
      'Think Digital',
      'Browser Games',
      'Computer Mathematics(DSA)',
      'Build Your Website',
      'Build your BackEnd',
      'Build Your WebApp',
    ])
  })

  it('omits WebApp day 64', () => {
    const webapp = siteContent.curriculum.courses.find((c) => c.slug === 'build-your-webapp')
    expect(webapp?.days.some((d) => d.day === 64)).toBe(false)
    expect(webapp?.days.some((d) => d.day === 63)).toBe(true)
    expect(webapp?.days.some((d) => d.day === 65)).toBe(true)
  })

  it('uses printed contact labels from the brief', () => {
    expect(siteContent.contact.whatsappPrinted).toBe('88838 24177')
    expect(siteContent.contact.phonePrinted).toBe('86103 28099')
    expect(siteContent.contact.email).toBe('hi@cverse.co.in')
    expect(siteContent.contact.whatsappHref).toBe('https://wa.me/918883824177')
    expect(siteContent.contact.phoneHref).toBe('tel:+918610328099')
  })

  it('does not publish unconfirmed projects, games, or socials', () => {
    expect(siteContent.projects.items).toEqual([])
    expect(siteContent.games.items).toEqual([])
    expect(siteContent.socials.every((s) => s.url === null)).toBe(true)
  })

  it('publishes only consented approved stories with chapters', () => {
    for (const story of siteContent.stories.items) {
      expect(story.consent).toBe(true)
      expect(story.status).toBe('approved')
      expect(story.chapters.length).toBeGreaterThan(0)
    }
    const founder = siteContent.stories.items.find((item) => item.slug === 'founder')
    expect(founder?.featured).toBe(true)
    expect(siteContent.stories.featuredId).toBe('founder')
  })
})
