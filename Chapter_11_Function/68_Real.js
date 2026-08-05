function validstatuscode(status) {
    if(status >= 200 && status<300){
        console.log("Valid status code");
    }
}

validstatuscode(200); // Output: Valid status code

const validstatuscode_Exp = function(status) {
    if(status >= 200 && status<= 300){
        console.log("Valid status code");
    }
}
validstatuscode_Exp(200); // Output: Valid status code

const validstatuscode_Arrow = (status) => {
    if(status >= 200 && status<= 300){
        console.log("Valid status code");
    }   
}
    validstatuscode_Arrow(200); // Output: Valid status code