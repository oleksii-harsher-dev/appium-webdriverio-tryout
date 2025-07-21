const base = require('./wdio.base.conf');

exports.config = {
  ...base.config,
  specs: ['./test/specs/search.test.js'],
  maxInstances: 1,
  capabilities: [{
    'platformName': 'Android',
    'appium:platformVersion': '13.0',
    'appium:deviceName': 'emulator-5554',
    'appium:automationName': 'UiAutomator2',
    'appium:app': '/Users/oberlin/Documents/wiki-project/config/apps/Wikipedia.apk',
    'appium:appPackage': 'org.wikipedia',
    'appium:appActivity': 'org.wikipedia.main.MainActivity'
  }]
};
