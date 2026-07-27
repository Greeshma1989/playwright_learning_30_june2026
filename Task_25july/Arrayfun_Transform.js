const tests = [ { id:1, name:"Login", status:"passed", priority:"high" },
     { id:2, name:"Checkout", status:"failed", priority:"critical" }, 
     { id:3, name:"Search", status:"failed", priority:"medium" }, 
     { id:4, name:"Profile", status:"passed", priority:"low" }, 
    { id:5, name:"Payment", status:"skipped",priority:"critical" }, ];

    console.log("NAme test:",tests.map(test=>test.name));
    //map, flatMap, reduce, reduceRight, flat
    console.log("All the details",tests.flat());
    console.log("All the id",tests.flatMap(test=>test.id));
    //console.log("count passed",tests.reduce(test=>test.status === "passed"));

    const resultpass = tests.reduce((count,test)=>{
 return test.status==="passed"
 ? count+1
 : count;
},0);
console.log("count passed test",resultpass);