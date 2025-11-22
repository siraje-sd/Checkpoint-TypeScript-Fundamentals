/**
 * 🚗 Elite Motors Garage - Build Your Dream Garage
 * 
 * Website: www.elitemotorsgarage.com
 * 
 * TypeScript Fundamentals Checkpoint: Bringing cars to life using TypeScript
 */

// ============================================================================
// STEP 1: Define a Vehicle Interface
// ============================================================================

interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// ============================================================================
// STEP 2: Implement the Car Class
// ============================================================================

class Car implements Vehicle {
  make: string;
  model: string;
  year: number;
  color?: string; // Bonus: Optional color property
  type?: string;  // Bonus: Optional type property (sedan, SUV, sports car)

  constructor(make: string, model: string, year: number, color?: string, type?: string) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.color = color;
    this.type = type;
  }

  start(): void {
    console.log(`🚘 ${this.make} ${this.model} (${this.year}) engine started!`);
  }

  // Optional: Honk method
  honk(): void {
    console.log("Beep beep!");
  }

  // Bonus: Display info method
  displayInfo(): void {
    const typeInfo = this.type ? ` - ${this.type}` : "";
    const colorInfo = this.color ? `, Color: ${this.color}` : "";
    console.log(`🚗 ${this.year} ${this.make} ${this.model}${typeInfo}${colorInfo}`);
  }
}

// ============================================================================
// STEP 3: Populate Your Garage
// ============================================================================

console.log("\n" + "=".repeat(60));
console.log("🚗 ELITE MOTORS GARAGE - www.elitemotorsgarage.com");
console.log("=".repeat(60) + "\n");

// Create multiple car instances
const myTesla = new Car("Tesla", "Model S", 2023, "Red", "Electric Sedan");
const myFerrari = new Car("Ferrari", "488 Spider", 2022, "Bright Red", "Sports Car");
const myBMW = new Car("BMW", "X5", 2021, "Black", "Luxury SUV");

// Call their start and honk methods
console.log("=== Starting Engines ===");
myTesla.start();    // 🚘 Tesla Model S (2023) engine started!
myFerrari.start();  // 🚘 Ferrari 488 Spider (2022) engine started!
myBMW.start();      // 🚘 BMW X5 (2021) engine started!

console.log("\n=== Honking ===");
myTesla.honk();     // Beep beep!
myFerrari.honk();   // Beep beep!
myBMW.honk();       // Beep beep!

// Bonus: Display info for each car
console.log("\n=== Car Information ===");
myTesla.displayInfo();    // 🚗 2023 Tesla Model S - Electric Sedan, Color: Red
myFerrari.displayInfo();  // 🚗 2022 Ferrari 488 Spider - Sports Car, Color: Bright Red
myBMW.displayInfo();      // 🚗 2021 BMW X5 - Luxury SUV, Color: Black

// Bonus: Mini-garage array - store multiple cars and loop through them
console.log("\n=== Garage Array - Starting All Engines ===");
const garage: Car[] = [
  new Car("Lamborghini", "Aventador", 2023, "Yellow", "Super Sports Car"),
  new Car("Porsche", "911 Turbo", 2022, "Silver", "Sports Car"),
  new Car("Mercedes-Benz", "S-Class", 2023, "White", "Luxury Sedan"),
  myTesla,
  myFerrari,
  myBMW
];

garage.forEach((car, index) => {
  console.log(`\nCar ${index + 1}:`);
  car.displayInfo();
  car.start();
  car.honk();
});

console.log("\n" + "=".repeat(60));
console.log("🏁 All cars in the garage are ready to go!");
console.log("🌐 Visit Elite Motors Garage: www.elitemotorsgarage.com");
console.log("=".repeat(60) + "\n");
