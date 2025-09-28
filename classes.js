class Car {
  constructor(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
  }

  startEngine() {
    console.log(`${this.brand} ${this.model} engine started!`);
  }

  getDetails() {
    return `${this.brand} ${this.model} (${this.year})`;
  }
}

// Creating an object from the class
const myCar = new Car("Toyota", "Corolla", 2022);

myCar.startEngine();         // Output: Toyota Corolla engine started!
console.log(myCar.getDetails()); // Output: Toyota Corolla (2022)