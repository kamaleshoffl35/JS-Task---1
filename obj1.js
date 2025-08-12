//Create an object person with properties name, age, and city. Print all property values using dot notation.//

const person = {
    "name" : "Kamalesh",
    "age" : "21",
    "city" : "Mannargudi"
}
console.log(person.name)
console.log(person.age)
console.log(person.city)

person.email = "babukamalesh2@gmail.com"

console.log(person.email)
delete person.age
console.log(person)