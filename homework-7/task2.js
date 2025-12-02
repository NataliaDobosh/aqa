function countdown(num) {
    console.log(num); // Enter current number

    // Condition to stop recursion
    if (num <= 1) {
        return;
    }

    // Recursive call
    countdown(num - 1);
}

// Run
countdown(5);
