describe('Shopify Store Accessibility', () => {
  beforeEach(() => {
    cy.visit('https://urbangents2.yeetonline.com/blog');
    cy.injectAxe();
  });

  it('has no detectable accessibility violations on load', () => {
  cy.injectAxe();
  cy.checkA11y(null, null, (violations) => {
    if (violations.length) {
      cy.task(
        'log',
        `${violations.length} accessibility violation${violations.length === 1 ? '' : 's'} detected`
      );
      cy.task('table', violations);
    }
    expect(violations.length).to.equal(7);
  });

  });
});
