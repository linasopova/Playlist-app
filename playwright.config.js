import 'dotenv/config';

export default {
  use: {
    baseURL: process.env.BASE_URL,
    headless: true,
  },
  testDir: 'tests',
};