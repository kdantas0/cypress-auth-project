/// <reference types="cypress"/>

describe('teste Booking', () => {

    var token = ''
    var bookingid = ''

    before('Login', () => {
        cy.request({
            method: 'POST',
            url: 'https://restful-booker.herokuapp.com/auth',
            body:
            {
                "username": "admin",
                "password": "password123"
            }
        })

             .then((response) => {
                    expect(response.status).to.eql(200)
                    token = response.body.token
                })
})

        it('Create Booking', () => {
            cy.request({
                method: 'POST',
                url: 'https://restful-booker.herokuapp.com/booking',
                body: {
                    "firstname": "Kleber",
                    "lastname": "Dantas",
                    "totalprice": 2000,
                    "depositpaid": true,
                    "bookingdates": {
                        "checkin": "2025-07-20",
                        "checkout": "2025-07-25"
                    },
                    "additionalneeds": "Breakfast"
                }
            })

                .then((response) => {
                    expect(response.status).to.eql(200)
                    expect(response.body.bookingid).to.be.a('number')
                    expect(response.body.booking.totalprice).to.be.eql(2000)
                    bookingid = response.body.bookingid
                })
        })

        it('Update Booking', () => {
            cy.request({
                method: 'PUT',
                url: `https://restful-booker.herokuapp.com/booking/${bookingid}`,
                body: {
                    "firstname": "Nome Alterado",
                    "lastname": "Sobrenome Dantas",
                    "totalprice": 5000,
                    "depositpaid": true,
                    "bookingdates": {
                        "checkin": "2025-07-20",
                        "checkout": "2025-07-25"
                    },
                    "additionalneeds": "Breakfast"
                },
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Cookie': `token=${token}`
                    //"Cookie": 'token=' + token
                }
            })
                .then((response) => {
                    expect(response.status).to.eql(200)
                    expect(response.body.totalprice).to.eql(5000)
                })
        })

    })