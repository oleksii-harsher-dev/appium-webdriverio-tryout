exports.config = {
  runner: 'local',
  port: 4723,
  maxInstances: 2,
  logLevel: 'info',
  framework: 'mocha',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  services: [],
  reporters: [
    ['allure', {
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false,
    }]
  ],
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  },
  afterTest: async function (test, context, { passed }) {
    if (!passed) {
      const timestamp = new Date().toISOString()
      const fileName = `./reports/screenshots/${timestamp}.png`;
      await driver.saveScreenshot(fileName);
    }
  }
}
