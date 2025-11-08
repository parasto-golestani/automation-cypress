///<reference types = "cypress"/>
describe('suit1', ()=>{
it ('1-Google search', function(){
    cy.visit( "https://google.com")
    // cy.get("input[name=q]").type("cypress{enter}")
    // cy.title().should('eq',"javascript End to End testing")
})
it ('2-visit cypress', function(){
    cy.visit("https://cypress.io")
})
})

