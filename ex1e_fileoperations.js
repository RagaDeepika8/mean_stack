const fs = require("fs");

// Write to file
fs.writeFileSync("src.txt", "THANUSRI,MANJU SRI,LAVANYA");

// Read from file
const data = fs.readFileSync("src.txt", "utf8");
console.log("File Content:", data);


