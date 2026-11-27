// Q4. Employee Inheritance

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(this.name + " is working in " + this.department);
    }
}

class Manager extends Employee {
    work() {
        console.log(
            this.name + " is managing the " + this.department + " team"
        );
    }
}

let employee = new Employee("Rahul", "IT");
let manager = new Manager("Priya", "Development");

employee.work();
manager.work();

// Runtime polymorphism:
// Both objects call work(), but the output depends on the object type.
