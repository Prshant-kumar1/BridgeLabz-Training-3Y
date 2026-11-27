// Q5. Ride-Sharing Application

class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle) {
        super(name, rating);
        this.vehicle = vehicle;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance < 0) {
            throw new Error(
                "Distance must be provided and cannot be negative."
            );
        }

        let baseFare = 50;
        let perKmRate = 15;

        return baseFare + (this.distance * perKmRate);
    }
}

let driver = new Driver("Raj", 4.8, "Toyota");

let trip1 = new Trip("Mathura", "Delhi", 150);

try {
    console.log("Driver:", driver.name);
    console.log("Vehicle:", driver.vehicle);
    console.log("Fare: ₹" + trip1.calculateFare());
} catch (error) {
    console.log("Error:", error.message);
}

let trip2 = new Trip("Mathura", "Agra", -20);

try {
    console.log("Fare: ₹" + trip2.calculateFare());
} catch (error) {
    console.log("Error:", error.message);
}
