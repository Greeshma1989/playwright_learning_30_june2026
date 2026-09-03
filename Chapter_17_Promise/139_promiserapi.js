let apicalls = new Promise((resolve, reject) => {
    reject ("error 500");
});

apicalls.then(function(data){
    console.log("Data is success!");
}).catch(function (error) {
    console.log(error);
})
// .catch() runs ONLY when the promise is rejected.
//  .then() is completely skipped.