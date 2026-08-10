const Suser={
    name:"john",
    age:30,
    email:"t@sx.com"
};

console.log(Suser);

//Accessing properties
console.log(Suser.name);
console.log(Suser["age"]);

//adding/Modified properties
Suser.city="NYC";
Suser.age=31;

console.log(Suser);