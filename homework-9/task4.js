const person = {
    firstName: "Helen",
    lastName: "Test",
    age: 30
};
person.email = "test.email@example.com";

delete person.age;

console.log(person);
