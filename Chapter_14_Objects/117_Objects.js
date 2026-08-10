let a = { status: "pass" };
console.log(a.status);
console.log(a["status"]);


let a1= {status: 'fail'};
console.log(a1.status);
//keys are case sensitive .

let a22={status:"P",Status:"F"};
console.log(a22["status"]);
console.log(a22["Status"]);


let c = {status:"TEST-Pass"};
let d = c;
d.status="Test-Fail";
console.log(c.status);
console.log(d.status);

let e = {status: "pass"};
let f = {status: "pass"};
console.log(e === f);

const t_js = {
    name :"greeshma",
    age:10
};
console.log(t_js);

const A_js = {
    "name" :"Shivansh",
    "age":11
};
console.log(A_js);