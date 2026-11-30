// 1. Declare variables for student name and marks in three subjects (out of 100)
let studentName = "Aish Saini";
let webDevMarks = 88;
let dsaMarks = 85;
let aiMarks = 92;

// 2. Calculate total marks and percentage using arithmetic operators
let totalMarks = webDevMarks + dsaMarks + aiMarks;
let percentage = (totalMarks / 300) * 100;

console.log("Student Name:", studentName);
console.log("Total Marks:", totalMarks + " / 300");
console.log("Percentage:", percentage.toFixed(2) + "%");

// 3. Determine grade using if / else if / else
let grade;
if (percentage >= 75) {
    grade = "A";
} else if (percentage >= 60) {
    grade = "B";
} else if (percentage >= 40) {
    grade = "C";
} else {
    grade = "Fail";
}
console.log("Grade:", grade);

// 4. Check scholarship eligibility using comparison and logical operators
if (percentage > 80 && webDevMarks > 60 && dsaMarks > 60 && aiMarks > 60) {
    console.log("Status: Eligible for scholarship");
} else {
    console.log("Status: Not eligible for scholarship");
}

console.log("-----------------------------------");

// 5. Print all even numbers from 1 to 20 and their sum using a for loop and % operator
let evenSum = 0;
console.log("Even numbers from 1 to 20:");

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
        evenSum += i;
    }
}

console.log("Sum of even numbers from 1 to 20:", evenSum);
