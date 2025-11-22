///<reference types = "cypress"/>
describe("interact with Elements 1", function(){
    it("1-checkbox", function(){
        cy.visit("https://play1.automationcamp.ir/forms.html")
        cy.get("#check_python").should("not.be.checked")
        cy.get("#check_python").check()
        cy.wait(500)
        cy.get("#check_python").should("be.checked")
        cy.get("#check_python").uncheck().should("not.be.checked")

    })
})