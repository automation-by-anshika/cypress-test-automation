# Cypress Automation Project for Saucedemo Login

This project uses **Cypress** to perform end-to-end testing on the [Saucedemo](https://www.saucedemo.com) login feature.  
It covers functional, UI and security test scenarios.

---

## ⚙️ Prerequisites

-  Node.js (>=14.x recommended)
- npm (comes with Node.js)

---

## 🛠️ Project Setup
Install dependencies: npm init -y
Install cypress : npm install cypress --save-dev
Open cypress: npx cypress open

Install the reporter: npm install cypress-mochawesome-reporter --save-dev


Run all tests headlessly (default) to get report: npx cypress run
Run tests in specific browsers:
npx cypress run --browser chrome
npx cypress run --browser firefox

Run specific file: npx cypress run --spec "file"
Run with Chrome: 	npx cypress run --browser chrome

