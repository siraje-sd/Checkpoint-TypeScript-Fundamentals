/**
 * 🚗 Elite Motors Garage - Build Your Dream Garage
 *
 * Website: www.elitemotorsgarage.com
 *
 * TypeScript Fundamentals Checkpoint: Bringing cars to life using TypeScript
 */
// ============================================================================
// STEP 2: Implement the Car Class
// ============================================================================
var Car = /** @class */ (function () {
    function Car(make, model, year, color, type) {
        this.make = make;
        this.model = model;
        this.year = year;
        this.color = color;
        this.type = type;
    }
    Car.prototype.start = function () {
        console.log("\uD83D\uDE98 ".concat(this.make, " ").concat(this.model, " (").concat(this.year, ") engine started!"));
    };
    // Optional: Honk method
    Car.prototype.honk = function () {
        console.log("Beep beep!");
    };
    // Bonus: Display info method
    Car.prototype.displayInfo = function () {
        var typeInfo = this.type ? " - ".concat(this.type) : "";
        var colorInfo = this.color ? ", Color: ".concat(this.color) : "";
        console.log("\uD83D\uDE97 ".concat(this.year, " ").concat(this.make, " ").concat(this.model).concat(typeInfo).concat(colorInfo));
    };
    return Car;
}());
// ============================================================================
// STEP 3: Populate Your Garage
// ============================================================================
console.log("\n" + "=".repeat(60));
console.log("🚗 ELITE MOTORS GARAGE - www.elitemotorsgarage.com");
console.log("=".repeat(60) + "\n");
// Create multiple car instances
var myTesla = new Car("Tesla", "Model S", 2023, "Red", "Electric Sedan");
var myFerrari = new Car("Ferrari", "488 Spider", 2022, "Bright Red", "Sports Car");
var myBMW = new Car("BMW", "X5", 2021, "Black", "Luxury SUV");
// Call their start and honk methods
console.log("=== Starting Engines ===");
myTesla.start(); // 🚘 Tesla Model S (2023) engine started!
myFerrari.start(); // 🚘 Ferrari 488 Spider (2022) engine started!
myBMW.start(); // 🚘 BMW X5 (2021) engine started!
console.log("\n=== Honking ===");
myTesla.honk(); // Beep beep!
myFerrari.honk(); // Beep beep!
myBMW.honk(); // Beep beep!
// Bonus: Display info for each car
console.log("\n=== Car Information ===");
myTesla.displayInfo(); // 🚗 2023 Tesla Model S - Electric Sedan, Color: Red
myFerrari.displayInfo(); // 🚗 2022 Ferrari 488 Spider - Sports Car, Color: Bright Red
myBMW.displayInfo(); // 🚗 2021 BMW X5 - Luxury SUV, Color: Black
// Bonus: Mini-garage array - store multiple cars and loop through them
console.log("\n=== Garage Array - Starting All Engines ===");
var garage = [
    new Car("Lamborghini", "Aventador", 2023, "Yellow", "Super Sports Car"),
    new Car("Porsche", "911 Turbo", 2022, "Silver", "Sports Car"),
    new Car("Mercedes-Benz", "S-Class", 2023, "White", "Luxury Sedan"),
    myTesla,
    myFerrari,
    myBMW
];
garage.forEach(function (car, index) {
    console.log("\nCar ".concat(index + 1, ":"));
    car.displayInfo();
    car.start();
    car.honk();
});
console.log("\n" + "=".repeat(60));
console.log("🏁 All cars in the garage are ready to go!");
console.log("🌐 Visit Elite Motors Garage: www.elitemotorsgarage.com");
console.log("=".repeat(60) + "\n");
