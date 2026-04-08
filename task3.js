function getUser(users) {
    return users.filter(user => user.age > 18);
}
let users = [
    { name: "Alice", age: 22 },
    { name: "Bob", age: 17 },
    { name: "Charlie", age: 19 }
];

let result = getUser(users);
console.log(result)