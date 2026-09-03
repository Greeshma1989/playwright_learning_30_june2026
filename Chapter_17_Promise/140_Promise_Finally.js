let apicalls = new Promise (function (resolve,reject ){
resolve({status: 200, message: "Data is success!"});
})
apicalls.then(function(data){
console.log(data);
}).catch(function(error){
    console.log(error);
}).finally(function(){
    //Always executed!
    console.log("I wil be executed any how!");
})