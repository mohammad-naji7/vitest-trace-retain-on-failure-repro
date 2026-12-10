import { beforeEach, expect, test } from 'vitest'
import { page } from 'vitest/browser'

beforeEach(() => {
  document.body.innerHTML = ''
})

for (let i = 0; i < 40; i++) {
  test(`renders list 10-${i}`, async () => {
    const items = Array.from({ length: 20 }, (_, n) => `<li>Item ${i}-${n}</li>`).join('')
    document.body.innerHTML = `<h1>List ${i}</h1><ul>${items}</ul><button>Add</button>`

    await expect.element(page.getByRole('heading', { name: `List ${i}` })).toBeVisible()
    await expect.element(page.getByText(`Item ${i}-19`)).toBeInTheDocument()
    await expect.element(page.getByRole('button', { name: 'Add' })).toBeEnabled()
  })
}
