let apiCall = new Promise(function (resolve,reject){
    resolve({status: 200, message: "API call successful!",body:"User data"});
});

apiCall.then(function(response){
    console.log(response);
    console.log("Status: " + response.status);
    console.log("Message: " + response.message);
    console.log("Body: " + response.body);
});