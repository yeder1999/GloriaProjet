class HomePage {

    elements = {
        accountLink: () => cy.get('a[aria-label="account"]'),

        email: () => cy.get('#newEmail'),

        inscriptionButton: () =>
            cy.get('input[type="submit"][value="Inscription"]')
    };

    visit() {
        cy.visit('https://glowria.com/');
    }

    cliquerCompte() {
        this.elements.accountLink().click();
    }

    saisirEmail(email) {
        this.elements.email()
            .clear()
            .type(email);
    }

    cliquerInscription() {
        this.elements.inscriptionButton().click();
    }

    inscription(email) {
        this.cliquerCompte();
        this.saisirEmail(email);
        this.cliquerInscription();
    }
}

export default HomePage;