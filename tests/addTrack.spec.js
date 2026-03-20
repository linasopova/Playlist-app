import { test, expect } from '@playwright/test';
import { PlaylistAppPage } from '../pages/app.page';

test.describe('Adding track Functionality', () => {

  test('Clicking on the "+" button adds only a single track to the playlist', async ({ page }) => {
    const app = new PlaylistAppPage(page);

    await page.goto('/');

    const numberOfTracksBeforeAdding = await app.playlistItems.count();

    await app.addTrack();

    await expect(app.playlistItems).toHaveCount(numberOfTracksBeforeAdding + 1);
  });

  test('Track can be added to playlist using "+" button', async ({ page }) => {
    const app = new PlaylistAppPage(page);

    await page.goto('/');

    const allTracks = await app.getTrackTitles();
    const firstTrack = allTracks[0];

    await app.addTrack();

    const playlistTracks = await app.getPlaylistTitles();
    const clean = str => str.replace(/[+-]$/, '')

    expect(playlistTracks.map(clean)).toContain(clean(firstTrack));
  });
});