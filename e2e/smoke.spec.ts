import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const routes = [
  '/',
  '/curriculum',
  '/curriculum/think-digital',
  '/projects',
  '/stories',
  '/stories/founder',
  '/games',
  '/knock',
  '/privacy-policy',
  '/terms',
]

async function openNavIfNeeded(page: Page) {
  const menu = page.getByRole('button', { name: /open menu|மெனு திற/i })
  if (await menu.isVisible()) await menu.click()
}

for (const route of routes) {
  test(`loads ${route}`, async ({ page }) => {
    await page.goto(route)
    await expect(page.locator('#main')).toBeVisible()
    await openNavIfNeeded(page)
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible()
  })
}

test('nav order and language switch', async ({ page }) => {
  await page.goto('/')
  await openNavIfNeeded(page)
  const labels = await page.getByRole('navigation', { name: 'Primary' }).getByRole('link').allTextContents()
  expect(labels).toEqual(['Hi', 'Curriculum', 'Projects', 'Stories', 'Games', 'Knock'])
  await page.getByRole('button', { name: 'தமிழ்' }).click()
  await openNavIfNeeded(page)
  await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'பாடத்திட்டம்' })).toBeVisible()
})

test('knock uses verified contact links', async ({ page }) => {
  await page.goto('/knock')
  await expect(page.getByRole('link', { name: /88838 24177/ })).toHaveAttribute('href', 'https://wa.me/918883824177')
  await expect(page.getByRole('link', { name: /86103 28099/ })).toHaveAttribute('href', 'tel:+918610328099')
  await expect(page.getByRole('link', { name: /hi@cverse.co.in/ })).toHaveAttribute('href', 'mailto:hi@cverse.co.in')
})

test('home has no scholarship claims', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText(/75%/)).toHaveCount(0)
  await expect(page.getByText(/IGNITE/i)).toHaveCount(0)
})

test('theme switch toggles light and dark', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('button', { name: /switch to light theme|ஒளி தோற்றத்திற்கு மாற்று/i }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.getByRole('button', { name: /switch to dark theme|இருள் தோற்றத்திற்கு மாற்று/i }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('axe on hi', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([])
})
