export class Vehicle{
    constructor (make, model, engine){
        this.make=make;
        this.model=model;
        this.engine=engine;

    }

    getDetails(){
        return (`The details of this vehicle are:
            ${this.make}, ${this.engine},
            ${this.model}`
        )
        
    }
}