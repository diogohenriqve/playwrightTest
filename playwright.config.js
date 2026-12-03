const config = {
  use: {
    baseURL: 'https://demo.realworld.show',
    headless: true,
    launchOptions: {
      slowMo: 50,
    },
    screenshot: 'only-on-failure',
    video: 'on',
    trace: 'on',
  },
  testDir: './test',
  retries: 2,
  timeout: 60000,
  workers: 3, 
  projects: [
    {
      name: 'Chromium_600x800',
      use: {
        browserName: 'chromium',
        viewport: { width: 600, height: 800 },
      },
    },
    {
      name: 'Chromium_1280x720',
      use: {
        browserName: 'chromium',
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
      },
    },
  ],
}

module.exports = config