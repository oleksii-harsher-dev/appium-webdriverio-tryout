import BasePage from "./base.page.js";
import SearchPage from './search.page.android.js';

class OnboardingPage extends BasePage {
  get skipButton() {
    return $('#fragment_onboarding_skip_button');
  }

  async skipTutorial() {
    await this.skipButton.click();
    return SearchPage;
  }
}

module.exports = new OnboardingPage();