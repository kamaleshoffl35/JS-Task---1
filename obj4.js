const person = {
    "name" : "kamalesh",
    "age" : "21",
    "city" : "Mannargudi"
}

//using for...in to print object values

for(let key in person){
    console.log(key + "" + person[key])
}

//using object.keys() to print object keys

const keys = Object.keys(person)
console.log(keys)
keys.forEach(key => console.log(key))

//using object.values() to print object values

const values = Object.values(person)
console.log(values)
values.forEach(value => console.log(value))
