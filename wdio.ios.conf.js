const base = require('./wdio.base.conf');

exports.config = {
  ...base.config,
  specs: ['./test/specs/search.test.js'],
  maxInstances: 1,
  capabilities: [{
    platformName: 'iOS',
    'appium:platformVersion': '17.2',          
    'appium:deviceName': 'iPhone 14',           
    'appium:automationName': 'XCUITest',
    'appium:app': '/Users/oberlin/Documents/wiki-project/config/apps/Wikipedia.app',
    'appium:noReset': false,
    'appium:wdaLaunchTimeout': 120000,
    'appium:wdaConnectionTimeout': 120000,
  }]
};
