function person(firstname, lastname) {
    this.firstname= firstname;
    this.lastname= lastname
    
}

let person1 = new person("kamo", "Cebani");
let person2 = new person("Bongani", "Dhlamini")
console.log("constructor",
    person1.firstname,person2.lastname
)