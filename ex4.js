const studentList = [
    {
        firstName: "Allan",
        lastName: "Able",
        scores: [95, 85, 92, 98]
    },
    {
        firstName: "Amy",
        lastName: "Alexander",
        scores: [80, 88, 100]
    },
    {
        firstName: "Betty",
        lastName: "Barns",
        scores: [70, 80, 90, 100]
    },
    {
        firstName: "Bob",
        lastName: "Bones",
        scores: [75, 85, 95, 85]
    },
    {
        firstName: "Cindy",
        lastName: "Chase",
        scores: [95, 90, 92, 98]
    },
    {
        firstName: "Charles",
        lastName: "Chips",
        scores: [88, 99, 90]
    },
];

 // 1. Add +5 to each score
studentList.forEach(student => {
  for (let i = 0; i < student.scores.length; i++) {
    student.scores[i] += 5;
  }
});


// 2. Add average score
studentList.forEach(student => {
  const avg =
    student.scores.reduce((sum, score) => sum + score, 0) /
    student.scores.length;
  student.scores.push(avg);
});

// 3. Display results
studentList.forEach(student => {
  console.log(`Full name (last, first): ${student.lastName}, ${student.firstName}`);
  console.log(`Updated scores are: ${student.scores.join(", ")}`);
  console.log(""); // blank line for spacing
});
