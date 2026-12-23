import { test, expect, _electron as electron } from '@playwright/test';
import * as path from 'path';

test('opens the application window', async () => {
 const app = await electron.launch({ args: [path.join(__dirname, '..', '..')] });
 try {
  const window = await app.firstWindow();
  await expect(window).toHaveTitle('electron-react-typescript-webpack');
  await expect(window.getByRole('link', { name: 'Learn React' })).toBeVisible();
 } finally {
  await app.close();
 }
});
