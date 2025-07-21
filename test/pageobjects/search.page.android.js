import BasePage from "./base.page.js";

class SearchPage extends BasePage {
  get searchInputField() {
    return $('#search_src_text');
  }

   get searchContainer() {
    return $('#search_container');
  }

  get searchResults() {
    return $$("//android.widget.ListView[contains(@resource-id,'search_results_list')]/descendant::android.widget.TextView[contains(@resource-id,'page_list_item_title')]");
  }

  async searchFor(searchQuery) {
    await this.searchContainer.waitForDisplayed
    await this.searchContainer.click();
    await this.searchInputField.click();
    
    await this.searchInputField.addValue(searchQuery);
  }
}

module.exports = new SearchPage();