
function handleNum(number, handleEven, handleOdd) {
    if (number % 2 === 0) {
        handleEven(); 
    } else {
        handleOdd();
    }
}

function handleEven() {
    console.log("number is even");
}

function handleOdd() {
    console.log("number is odd");
}

//  функції
handleNum(7, handleEven, handleOdd);  // number is odd
handleNum(12, handleEven, handleOdd); // number is even
