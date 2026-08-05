let scores=[45,82,91,60,73];

let grades = scores.map(item_scope => item_scope >= 70
    ? "Pass":"Fail");
    console.log(grades); 
    
    // Output: [ 'Fail', 'Fail', 'Pass', 'Fail', 'Fail' ]
    //map  transform each element of the array into a new value based on a condition

    let passing =scores.filter(item_scope => item_scope 
        >= 60);
    console.log(passing);
    // Output: [ 82, 91, 60, 73 ]
    //filter