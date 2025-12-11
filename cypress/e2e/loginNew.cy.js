describe("Login Percobaan dari Data CSV", () => {
    let users = [];

    before(() => {
        cy.fixture("users.csv", "utf8").then((csvData) => {
            if (!csvData) {
                throw new Error("File CSV users.csv tidak ditemukan!");
            }
            const lines = csvData.trim().split("\n");

            if (lines.length < 2) {
                throw new Error(
                    "File CSV users.csv harus memiliki header dan minimal 1 data row!"
                );
            }
            const headers = lines[0].split(",").map((h) => h.trim());
            if (
                !headers.includes("username") ||
                !headers.includes("password")
            ) {
                throw new Error(
                    "File CSV harus memiliki kolom 'username' dan 'password'!"
                );
            }
            for (let i = 1; i < lines.length; i++) {
                const values = lines[i].split(",").map((v) => v.trim());
                users.push({
                    username: values[0],
                    password: values[1],
                });
            }

            cy.log(`✅ File CSV berhasil dimuat dengan ${users.length} data`);
        });
    });

    it("Validasi file CSV ada dan berisi data", () => {
        expect(users.length).to.be.greaterThan(0);
    });

    it("Percobaan Login dengan semua user dari CSV", function () {
        if (users.length === 0) {
            this.skip();
            return;
        }

        users.forEach((user, index) => {
            cy.log(
                `\n🔑 Login attempt ${index + 1} dengan user: ${user.username}`
            );

            cy.visit("https://www.saucedemo.com/");

            cy.get(".login_container")
                .find('input[data-test="username"]')
                .should("be.visible")
                .clear()
                .type(user.username);

            cy.get(".login_container")
                .find('input[data-test="password"]')
                .should("be.visible")
                .clear()
                .type(user.password);

            cy.get(".login_container")
                .find('input[data-test="login-button"]')
                .should("be.visible")
                .click();

            cy.screenshot(`percobaan-login-${index + 1}`);

            cy.wait(1000);
        });
    });
});
