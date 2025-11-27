describe('Add to Cart Test', () => {
  it('should add an item to the cart and verify it', () => {
    // 1. Visit the homepage or product page
    cy.visit('https://urbangents2.yeetonline.com/shop'); // replace with your actual URL

    // 2. Navigate to a product (adjust selector as needed)
    cy.get('.generic-card').first().click();


    cy.visit("https://urbangents2.yeetonline.com/collections/necklace/elegant-camel-overcoat")

    // 3. Click "Add to Cart" button
    cy.contains('Add To Cart').click();

   

    // 4. Open the cart or go to cart page
    cy.get('.shopping-cart').click();

    // 5. Assert that the item appears in the cart
    cy.get('.cart-quantity').should('have.length.at.least', 1);

    // Optional: Assert item name or quantity
    // cy.get('[data-testid="cart-item-name"]')
    //   .first()
    //   .should('contain.text', 'Product Name'); // Replace with expected name
  });
});
