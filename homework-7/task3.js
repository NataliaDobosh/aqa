function divide(numerator, denominator) {
  
    if (typeof numerator !== "number" || typeof denominator !== "number") {
        throw new Error("Both numerator and denominator must be numbers.");
    }

 
    if (denominator === 0) {
        throw new Error("Denominator cannot be 0.");
    }

    return numerator / denominator;
}


try {
    console.log(divide(10, 2));
} catch (error) {
    console.log("Error:", error.message);
} finally {
    console.log("Робота завершена");
}

try {
    console.log(divide(15, 0));
} catch (error) {
    console.log("Error:", error.message);
} finally {
    console.log("Робота завершена");
}

try {
    console.log(divide("5", 2));
} catch (error) {
    console.log("Error:", error.message);
} finally {
    console.log("Робота завершена");
}
