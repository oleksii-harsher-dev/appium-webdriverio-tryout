import BasePage from "./base.page.js";

class SearchPage extends BasePage {
  get searchInputField() {
    return $('-ios class chain:**/XCUIElementTypeSearchField[`name == "Search Wikipedia"`]');
  }

  get searchResults() {
    return $$('//XCUIElementTypeOther[@name="Activate to dismiss"]/descendant::XCUIElementTypeCell/descendant::XCUIElementTypeStaticText');
  }

  async searchFor(searchQuery) {
    await this.searchInputField.waitForDisplayed
    await this.searchInputField.clearValue();
    await this.searchInputField.click();
    
    for (const char of searchQuery) {
      await this.searchInputField.addValue(char);
      await browser.pause(200);
    }
  }
}

module.exports = new SearchPage();