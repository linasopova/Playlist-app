import { test, expect } from '@playwright/test';
import { PlaylistAppPage } from '../pages/app.page';

test.describe('Search Functionality', () => {

  test('Search input filters available tracks', async ({ page }) => {
    const app = new PlaylistAppPage(page);
    
    await page.goto('/');

    const allTracks = await app.getTrackTitles();

    expect(allTracks.length).toBeGreaterThan(1);

    await app.search('sum');

    const filteredTracks = await app.getTrackTitles();

    expect(filteredTracks.length).toBeLessThan(allTracks.length);
  });

  test('Only matching tracks are displayed when user types', async ({ page }) => {
    const app = new PlaylistAppPage(page);

    await page.goto('/');

    const allTracks = await app.getTrackTitles();

    await app.search('m');

    const filteredTracks = await app.getTrackTitles();

    expect(filteredTracks.length).toBeLessThanOrEqual(allTracks.length);

    for (const track of filteredTracks) {
      expect(track.toLowerCase()).toContain('m');
    }
  });
});