const OnboardingPage = driver.isIOS
    ? require('../pageobjects/onboarding.page.ios')
    : require('../pageobjects/onboarding.page.android')

const SearchPage = driver.isIOS
    ? require('../pageobjects/search.page.ios')
    : require('../pageobjects/search.page.android')


module.exports = { OnboardingPage, SearchPage };

describe('Search in Wikipedia test', () => {
    let searchPage;

    before(async () => {
        searchPage = await OnboardingPage.skipTutorial();
    });

    it('should open Wikipedia app, search for query and verify its result presence', async () => {
        let searchQuery = "Netflix";

        await searchPage.searchFor(searchQuery);
        const results = await searchPage.searchResults;

        const firstResult = await results[1].getText()

        expect(firstResult).toBeClickable();
        expect(firstResult).toContain(searchQuery); // Skipping searchResults[0] as on iOS app it contains default label "No recent searches yet"
    });
});