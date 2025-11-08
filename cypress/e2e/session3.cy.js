/<reference types= "cypress"  />
//describe('session3', function(){
    // it('1- keyboard Actions > type and enter', ()=>{
    //     cy.visit("https://www.google.com/")
    //     // cy.get("textarea[name=q]").type("parasto{enter}")
    //     cy.get("textarea[name=q]").type("parasto").type("{backspace}{home}{del}")
    // })
    // it('2- keyboard Actions > using sequence', function(){
    //      cy.visit("https://www.google.com/")
    //      cy.get("textarea[name=q]").type('parasto').type("{backspace}").type("{home}").type("{del}")
    //      cy.get('textarea[name=q]').type('parasto').type("{backspace}{home}{del}")
    // });
    // it('3- keyboard Actions > combination', function(){
    //     cy.visit("https://www.google.com/")
    //     cy.get('textarea[name=q]').type("parasto")
    //     .realPress(['control','A'])
    //     .realPress(['control','x'])
    //     .realPress(['control','v'])
    // });
        // it('4- keyboard Actions > clear input', function(){
        //     cy.visit("https://www.google.com/")
            // cy.get('textarea[name=q]').type('parasto').clear()
            // cy.get("textarea[name=q]").clear()
            // cy.get("textarea[name=q]").type("{selectall}{del}")
            // cy.get("textarea[name=q]").type('parasto').type("{selectall}{backspace}")
        // })
        // it('5- keyboard actions> Delay option', ()=>{
        //     cy.visit("www.google.com")
        //     cy.get("textarea[name=q]").type('parasto',{delay:100})
        //     cy.get("textarea[name=q]").clear()
        //     cy.get("textarea[name=q]").type('parasto', {delay:0})
        // })
        // it('6- keyboard action > repeat', () => {
        //     cy.visit("https://www.google.com/")
        //     cy.get('textarea[name=q]').type('parasto '.repeat(6))
        //     })
//        });
        describe('session3 - mouse Action ', function(){
            it('click/DB click/ Right click', function(){
                cy.visit("https://play2.automationcamp.ir/")
                // cy.get('input#female').click()
                // cy.get('input#female').should('be.checked')
                //double click
                // cy.contains('Double-click me').dblclick()
                // cy.contains('Your Sample Double Click worked!')
            //right click
            // cy.get('body').rightclick("top") //وسط صفحه بالا کلیک راست میکنه بقیه جاهای کلیک رو میشه از تو سایت دید
            // cy.get('body').rightclick({force:true}) 
            // cy.get('[href="contact.html"]').click({ctrlKey:true}) //میره تو صفحه جدید باز میکنه
            // });
            // it('mouse hover 1', function(){
            //     cy.visit("test-hover.html")
            //     cy.get("#left11").should('not.be.visible')
            //     cy.get("#menu1").trigger('mouseover')
            //     cy.get('#left11').should('be.visible')

            //     cy.get('#left21').should('not.be.visible')
            //     cy.get("#menu2").trigger('mouseover')
            //     cy.get('#left22').should('be.visible')
            // });
            // it('Drag & Drop', function(){
            //     cy.visit("https://selenium08.blogspot.com/2020/01/drag-drop.html")
            //     cy.get("#draggable")
            //         .trigger("mousedown", {which:1}) 
            //         .get("#dropable")
            //         .trigger("mousemove")
            //         .trigger("mouseup", {force:true})
            // })
            // it('Drag & Drop with offset', function(){
            //     cy.visit("https://selenium08.blogspot.com/2020/01/drag-drop.html")
            //     cy.get("#draggable")
            //         .trigger("mousedown",{which:1})
            //         .realMouseMove(300,100)
            //         .realMouseUp()
            // });
            it("aftesd", function(){
            cypress
            })
            




        });

});
