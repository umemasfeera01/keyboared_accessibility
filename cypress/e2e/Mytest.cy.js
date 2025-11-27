describe('Responsive Test - Device Aliases', () => {
  it('Displays correctly on iPhone X', () => {
    cy.viewport('iphone-x');
    cy.visit('https://docs.cypress.io/app/get-started/why-cypress');
    cy.get('.navbar_logo').should('be.visible');
  });
  it("verifying Title",()=>{
    cy.visit('https://docs.cypress.io/app/get-started/why-cypress');
    cy.title().should('eq','Cypress testing solutions | Cypress Documentation | Cypress Documentation')
  })
});
