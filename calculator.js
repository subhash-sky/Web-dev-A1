const operation = process.argv[2];
const a = Number(process.argv[3]);
const b = Number(process.argv[4]);

if (operation === "add") {
    console.log("Result:", a + b);
}
else if (operation === "subtract") {
    console.log("Result:", a - b);
}
else if (operation === "multiply") {
    console.log("Result:", a * b);
}
else if (operation === "divide") {
    if (b === 0) {
        console.log("Cannot divide by zero");
    } else {
        console.log("Result:", a / b);
    }
}
else {
    console.log("Invalid operation");
}