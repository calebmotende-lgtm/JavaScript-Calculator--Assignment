// THIS array will store each calculation as an object
let calculationHistory = [];

// adding a calculation to the history
function addToHistory(num1, num2, operator, result){
    const entry = {
        operands: [num1, num2],
        operator: operator,
        result: result
    };
    calculationHistory.push(entry);
}

// the math operations
function add(a, b){
    const result = a + b;
    addToHistory(a, b, '+', result);
    return result;
}

function subtract(a, b){
    const result = a - b;
    addToHistory(a, b, '-', result);
    return result;
}

function multiply(a, b){
    const result = a * b;
    addToHistory(a, b, '*', result);
    return result;
}

function divide(a, b){
    const result = a / b;
    addToHistory(a, b, '/', result);
    return result;
}

// displaying the history
function displayHistory(){
    if (calculationHistory.length === 0) {
        console.log("No sorted calculations found.");
        return;
    }

    console.log("--- Calculation History ---");
    calculationHistory.forEach((item,index) => {
        console.log('${index +1}: ${item.operands[0]} ${item.operator} ${item.operands[1]} = ${item.result}');
    });
}

// performing the math
add(10, 5);
multiply(4, 3);
divide(20, 2);

// showing the results
displayHistory();