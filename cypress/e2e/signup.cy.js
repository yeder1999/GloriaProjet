import HomePage from '../pages/Home.page';

describe('Inscription Glowria', () => {

    const homePage = new HomePage();

    it('Redirection vers la page inscription', () => {

        homePage.visit();

        homePage.inscription('test@example.com');

        cy.url().should('include', '/signup');

    });

});