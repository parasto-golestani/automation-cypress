const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: false,                     // 🎥 فعال کردن ضبط ویدیو
  videosFolder: "cypress/videos",  // 📁 مسیر ذخیره ویدیوها
  screenshotOnRunFailure: true,    // 📸 ذخیره اسکرین‌شات در خطاها
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    specPattern: "cypress/e2e/**/*.cy.js"
  },
});
