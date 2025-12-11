describe("Test OrangeHRM", () => {
    beforeEach(() => {
        cy.visit(
            "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
        );
    });

    it("TC01_Dropdown, checkbox, dan radio button di OrangeHRM", () => {
        cy.get('input[name="username"]').type("Admin");
        cy.get('input[name="password"]').type("admin123");
        cy.get('button[type="submit"]').click();
        cy.url().should("include", "/dashboard");

        cy.contains("My Info").click();

        cy.get('input[name="firstName"]').clear().type("Achmad");
        cy.get('input[name="middleName"]').clear().type("Kurniawan");

        cy.contains("Nationality").parent().next().click();
        cy.contains(".oxd-select-dropdown", "Indonesian").click();

        cy.contains(".oxd-radio-wrapper", "Male").click({ force: true });

        cy.get('#app input[value="2"]').check({ force: true });

        cy.contains("button", "Save").click();

        cy.contains("Successfully Updated").should("be.visible");
    });
});
