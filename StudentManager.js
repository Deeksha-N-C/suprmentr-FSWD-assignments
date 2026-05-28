let students = [
    {
        name: "Deeksha",
        marks: [85, 90, 88]
    },
    {
        name: "Rahul",
        marks: [70, 75, 80]
    },
    {
        name: "Ananya",
        marks: [92, 89, 95]
    }
];

function calculateAverage(marks) {
    let sum = 0;
    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }
    return sum / marks.length;
}

for (let i = 0; i < students.length; i++) {
    let student = students[i];
    let avg = calculateAverage(student.marks);

    console.log("Name:", student.name);
    console.log("Marks:", student.marks.join(", "));
    console.log("Average:", avg.toFixed(2));
    console.log("----------------------");
}