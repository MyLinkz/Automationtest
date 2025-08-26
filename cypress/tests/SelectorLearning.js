describe('Element interaction', () => {
    it('Should be able to complete the form', () => {
        // visit form login
        cy.visit("/login")

        // Access Username = ID
        cy.get("#username").type("tomsmith")

        //Access Password = Attribute
        cy.get("[name='password']").type("SuperSecretPassword!")

        //Accsess btn Login = Attribute and tag name
        cy.get("button[type='submit']").click()

        //Debug 
        cy.wait(3000)

    });

});