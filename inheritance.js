class Vehicle {
    constructor(brand, color) {
      this.brand = brand;
      this.color = color;
    }
  
    1  
    startEngine() {
      return `${this.brand} engine started.`;
    }
  }
  
 
  class Car extends Vehicle {
    constructor(brand, color, doors) {
    
      super(brand, color);
      this.doors = doors; 
    }
  

    honkHorn() {
      return `The ${this.brand} is honking!`;
    }
  
    
    startEngine() {
      return `${this.brand} car engine started with a rumble!`;
    }
  }

  const myCar = new Car("Toyota", "Blue", 4);


console.log(myCar.brand); 
console.log(myCar.color); 
console.log(myCar.startEngine()); 


console.log(myCar.doors); 
console.log(myCar.honkHorn()); 

