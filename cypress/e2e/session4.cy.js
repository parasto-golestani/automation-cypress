///<reference types = "cypress"/>
describe('session4', ()=> {
// it('Async', function(){
//     cy.visit("https://www.wikipedia.org/")
//     cy.get('#js-link-box-en').click()
//     cy.url().should('contain','Main_Page')
//     cy.wait(3000)
//     console.log("test is finished")
   
// });
// it('what is then', function(){
//     cy.visit("https://www.wikipedia.org/")
//     cy.get('#js-link-box-en').click()
//     cy.url().should('contain','Main_Page')
//     cy.wait(3000).then( ()=>{
//         console.log("test is finished")
//     })
// });
// it('Assert text of field', function(){
//     cy.visit("https://play2.automationcamp.ir/")
//     cy.get("#fname").type("cypress").then((el) => {
//         let input_value = el.val()
//         expect(input_value).to.eq("cypress")
//     }) 
// })
// it ("Api assertion", function(){
//     fetch("https://api.spacexdata.com/v3/missions")
//     .then( (Response) => Response.json())
//     .then((data)=> {
//         console.log(data)
//     })
// })
it("random number: correct", function(){
    const reloadAndCheck = () => {
        cy.get('#result').should('not.be.empty')
        .invoke('text').then(parseInt)
        .then((Number) => {
            if (number === 7) {
                cy.log('number **7** found')
                return
            } else {
                cy.wait(200)
                cy.reload()
                reloadAndCheck()
            }
        })
    }
        
            cy.visit('random_number.html')
            reloadAndCheck()
});


});