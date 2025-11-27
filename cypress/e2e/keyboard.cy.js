describe('Shopify Store Accessibility', () => {
  beforeEach(() => {
    cy.visit('https://urbangents2.yeetonline.com');
    cy.injectAxe();
  });
 
   it('should move focus with Tab key', () => {
    cy.get('button[aria-label="cart-icon"]').tab()
    .should('have.focus'); // check next element is focused
   });

   it("logging in",()=>{
    cy.visit('https://urbangents2.yeetonline.com/login');
//    / Tab into email field and type email
   cy.get('input[type="email"]').tab()
  cy.focused().type('umemusfira33@gmail.com');

  // Tab into password field and type password
  cy.focused().tab().type('musfira222');

  // Tab into submit button and press Enter
   cy.focused().tab();
    cy.focused().trigger('keydown', { key: 'Enter' });

  // Assert successful login
  cy.visit('https://urbangents2.yeetonline.com/my-account/dashboard');
  cy.contains('My Account').should('be.visible');

});
});



  
