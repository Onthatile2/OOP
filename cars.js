import { Vehicle } from "./Classes.js";

class Cars extends Vehicle {
    constructor(make, model, No_plate) {
        super(make);
        this.model = model;
        this.No_plate = No_plate;
    }

    toString() {
        return `${super.toString()}, ${this.model}, car number plate ${this.No_plate}`;
    }
}

let car1 = new Cars("Honda", "Civic", "1234567");

console.log(car1.toString());
