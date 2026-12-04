import { expect, test } from '@playwright/test'

test.describe('starter template smoke', () => {
  test('loads home page and key sections', async ({ page }, testInfo) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Web Starter Template/i)
    await expect(
      page.getByRole('heading', { name: /clean foundation for real product work/i }),
    ).toBeVisible()
    await expect(page.locator('#main-content')).toBeVisible()

    const primaryNav = page.getByRole('navigation', { name: 'Primary' })
    if (testInfo.project.name.includes('mobile')) {
      await expect(primaryNav).toHaveCount(0)
    } else {
      await expect(primaryNav).toBeVisible()
    }
  })

  test('theme toggle switches dark mode', async ({ page }) => {
    await page.goto('/')
    const html = page.locator('html')
    const initialIsDark = await html.evaluate((el) => el.classList.contains('dark'))
    await page.getByRole('button', { name: /toggle theme/i }).click()
    await page.getByRole('menuitem', { name: initialIsDark ? /light/i : /dark/i }).click()
    await expect
      .poll(() => html.evaluate((el) => el.classList.contains('dark')))
      .toBe(!initialIsDark)
  })

  test('dialog opens and closes', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /open dialog/i }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('heading', { name: /invite teammate/i })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })

  test('contact form accepts input and submits locally', async ({ page }) => {
    await page.goto('/')
    await page.getByLabel('Name').fill('Jane Smith')
    await page.getByLabel('Email').fill('jane@example.com')
    await page.getByLabel('Message').fill('Building a reusable starter.')
    await page.getByRole('button', { name: /send message/i }).click()
    await expect(page.getByRole('status')).toContainText(/form submitted locally/i)
  })

  test('responsive layout has no horizontal overflow', async ({ page }) => {
    await page.goto('/')
    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    })
    expect(hasOverflow).toBe(false)
  })

  test('basic accessibility checks', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.getByRole('main')).toBeVisible()
    await page.keyboard.press('Tab')
    const focused = await page.evaluate(() => {
      const el = document.activeElement
      return el ? el.tagName.toLowerCase() : ''
    })
    expect(focused).not.toBe('')
  })
})
