// Q1. Student Result Processing

class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        let total = this.marks.reduce((sum, mark) => sum + mark, 0);
        return total / this.marks.length;
    }

    getGrade() {
        let average = this.calculateAverage();

        if (average >= 80) {
            return "A";
        } else if (average >= 60) {
            return "B";
        } else if (average >= 40) {
            return "C";
        } else {
            return "F";
        }
    }
}

let student1 = new Student("Rahul", [85, 90, 78]);
let student2 = new Student("Priya", [65, 70, 72]);
let student3 = new Student("Aman", [35, 42, 38]);

console.log(student1.name, student1.calculateAverage(), student1.getGrade());
console.log(student2.name, student2.calculateAverage(), student2.getGrade());
console.log(student3.name, student3.calculateAverage(), student3.getGrade());
