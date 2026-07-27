
const tests = [ { id:1, name:"Login", status:"passed", priority:"high" },
     { id:2, name:"Checkout", status:"failed", priority:"critical" }, 
     { id:3, name:"Search", status:"failed", priority:"medium" }, 
     { id:4, name:"Profile", status:"passed", priority:"low" },
      { id:5, name:"Payment", status:"skipped",priority:"critical" },

 ];

 console.log("Details of test failed",tests.filter(t => t.status === "failed"));
 console.log("Is any test failed?",tests.some(t => t.status === "failed"));
 console.log("Did all tests pass?",tests.some(t => t.status === "passed"));