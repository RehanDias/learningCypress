describe("Swag Labs Login Page", () => {
    beforeEach(() => {
        cy.visit("https://www.saucedemo.com/");
    });

    it("Berhasil login dengan user standard_user", () => {
        cy.get('[data-test="username"]').type("standard_user");
        cy.get('[data-test="password"]').type("secret_sauce");
        cy.get('[data-test="login-button"]').click();
        cy.url().should("include", "/inventory.html");
        cy.get('[data-test="title"]')
            .should("be.visible")
            .and("contain.text", "Products");

        cy.get('[data-test="header-container"]').should("be.visible");
        cy.get("#react-burger-menu-btn").should("be.visible");
        cy.get('[data-test="inventory-container"]').should("exist");
        cy.get('[data-test="inventory-item"]').should(
            "have.length.at.least",
            1
        );
    });

    it("Gagal login dengan password salah", () => {
        cy.get('[data-test="username"]').type("standard_user");
        cy.get('[data-test="password"]').type("wrong_password");
        cy.get('[data-test="login-button"]').click();

        cy.get('[data-test="error"]')
            .should("be.visible")
            .and("contain.text", "Username and password do not match");
    });

    it("Harus tampil error ketika input kosong", () => {
        cy.get('[data-test="login-button"]').click();

        cy.get('[data-test="error"]')
            .should("be.visible")
            .and("contain.text", "Username is required");
    });
});
