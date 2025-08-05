import { Vehicle } from "./Classes.js";

let bike1 = new Vehicle("Kawaasaki", "Haybusa", "1340cc");
let bike2 =new Vehicle("Suzuki", "Ninja", "998cc");

console.log(bike1.getDetails(), "\n" , bike2.getDetails())