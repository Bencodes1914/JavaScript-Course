const studentsName = [
  "Micheal",
  "Daniel",
  "Praise",
  "Rachael",
  "Rebecca",
  "Prosper",
  "Favour",
  "Dorcas",
  "Marvellous",
  "Abigail",
];
const studentsScore = [85, 92, 78, 88, 90, 95, 80, 75, 89, 91];

const printResults = (number) => {
  console.log(
    "Hello " +
      studentsName[number] +
      ", your result is " +
      studentsScore[number] +
      "."
  );
};

printResults(0);
