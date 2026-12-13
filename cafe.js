//program vs code 
console.log("Corner Cafe is Open")
const name = "Corner Cafe"
const customer = "Nino"
const drink = "Latte" 
let cups = 1
let price = 6.00
let payment = false

console.log("customer: " + customer) 
console.log("order: " + cups + "X " + drink)
console.log("Total: " + price + " Gel")
console.log("Payment: " + payment)

console.log(typeof customer, typeof cups, typeof payment)

// string , number, boolean

console.log("====Template literal====")

console.log(`customer: ${customer}`)
console.log(`order: ${cups} X ${drink}`)
console.log(`Total: ${price} Gel`)
console.log(`Payment: ${payment}`)

//change the value of payment to true and order to  1

cups = cups + 1
price = price + 6.00
payment = true

console.log(`---after change---`)
console.log(`order: ${cups}X ${drink}`)
console.log(`price: ${price} gel`)
console.log(`payment: ${payment}`)


const receipt = `

====================================
                     ${name}.                  
=====================================
customer: ${customer}
order: ${cups} X ${drink}
total: ${price} Gel
Payment: ${payment}
=====================================
         thank you for your visit
=====================================`


console.log(receipt)
