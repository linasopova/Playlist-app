export class PlaylistAppPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByRole('textbox', { name: 'Search' });
    this.tracklistItems = page.locator('#tracklist div[class*="MuiGrid-container"]');
    this.addButton = page.getByRole('button', { name: '+' });
    this.playlistItems = page.locator('#playlist div[class*="MuiGrid-container"]');
    this.totalDuration = page.locator('#playlist-duration');
    this.durationItemInPlaylist = page.locator('#playlist div[class*="MuiTypography-root"]')
  }

  async goto() {
    await this.page.goto('/');
  }

  async search(text) {
    await this.searchInput.fill('');
    await this.searchInput.pressSequentially(text);
  }

  async addTrack() {
    await this.addButton.first().click();
  }

  async getTrackTitles() {
    return await this.tracklistItems.allTextContents();
  }

  async getPlaylistTitles() {
    return await this.playlistItems.allTextContents();
  }

  async getPlaylistDurations() {
    return await this.durationItemInPlaylist.allTextContents();
  }

  async getTotalDuration() {
    const text = await this.totalDuration.textContent();
    return Number(text?.replace(/\D/g, ''));
  }

}