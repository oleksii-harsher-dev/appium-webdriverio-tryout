import BasePage from "./base.page.js";
import SearchPage from './search.page.ios.js';

class OnboardingPage extends BasePage {
  get skipButton() {
    return $('-ios class chain:**/XCUIElementTypeButton[`label == "Skip"`]');
  }

  async skipTutorial() {
    await this.skipButton.click();
    return SearchPage;
  }
}

module.exports = new OnboardingPage();