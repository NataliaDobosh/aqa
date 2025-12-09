const users = [
    { name: "Tom", email: "tom@example.com", age: 25 },
    { name: "Lily", email: "lily@example.com", age: 30 },
    { name: "Hanna", email: "hanna@example.com", age: 22 }
];
for (const { name, email, age } of users) {
    console.log(`Name: ${name}, Email: ${email}, Age: ${age}`);
}
