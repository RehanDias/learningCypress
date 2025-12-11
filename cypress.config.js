const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");

module.exports = defineConfig({
    e2e: {
        setupNodeEvents(on, config) {
            on("before:run", () => {
                const screenshotsPath = path.join(
                    __dirname,
                    "cypress",
                    "screenshots"
                );
                if (fs.existsSync(screenshotsPath)) {
                    fs.rmSync(screenshotsPath, {
                        recursive: true,
                        force: true,
                    });
                    console.log("✅ Screenshot lama berhasil dihapus!");
                }
            });

            return config;
        },
    },
});
