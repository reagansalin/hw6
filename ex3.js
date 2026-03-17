//Declare studentList Array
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
// TO DO - Write higher order functions / There are many solutions

//Declare cLastNameResults.  Use functional programming (filter, map, reduce, and pure functions) to generate a new array of objects (don’t use a traditional loop)

const cLastNameResults = studentList
  .filter(s => s.lastName.startsWith("C"))
  .map(s => {
    const min = s.scores.reduce((a, b) => (a < b ? a : b));
    const max = s.scores.reduce((a, b) => (a > b ? a : b));
    const avg = s.scores.reduce((a, b) => a + b) / s.scores.length;

    return {
      firstName: s.firstName,
      lastName: s.lastName,
      minScore: min,
      maxScore: max,
      avgScore: avg
    };
  });

//Output
console.log(cLastNameResults);

