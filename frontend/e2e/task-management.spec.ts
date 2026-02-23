import { test, expect } from '@playwright/test';

test.describe('Task Management E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display task list page', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Task List');
    await expect(page.locator('text=Add New Task')).toBeVisible();
  });

  test('should navigate to create task page', async ({ page }) => {
    await page.click('text=Add New Task');
    await expect(page).toHaveURL(/.*tasks\/new/);
    await expect(page.locator('h1')).toContainText('Create New Task');
  });

  test('should create a new task', async ({ page }) => {
    // Navigate to create task page
    await page.click('text=Add New Task');
    
    // Fill in the form
    await page.fill('input[name="title"]', 'E2E Test Task');
    await page.fill('textarea[name="description"]', 'This is a test task created by E2E test');
    await page.fill('input[name="dueDate"]', '2024-12-31');
    
    // Submit the form
    await page.click('button[type="submit"]');
    
    // Should redirect to task list
    await expect(page).toHaveURL('/');
    
    // Should see the new task in the list
    await expect(page.locator('text=E2E Test Task')).toBeVisible();
  });

  test('should validate required fields', async ({ page }) => {
    await page.click('text=Add New Task');
    
    // Try to submit without title
    await page.click('button[type="submit"]');
    
    // Should show validation error
    await expect(page.locator('text=Title is required')).toBeVisible();
  });
});
