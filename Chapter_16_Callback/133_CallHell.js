function openBrowser(callback){
    console.log("Opening the boswer");
    setTimeout(function (){
        console.log("Step 1- Browser starting ...");
        callback();
    }, 500);
}

function goTologinPage(callback){
    setTimeout(function() {
        console.log("Step 2- Login Page loaded");
        callback();
    }, 500);    
}

function enterCredentials(callback){
    setTimeout(function(){
        console.log(" Step 3- Credentials entered");
        callback();
    },500);
}

function ClicklLogin(callback){
    setTimeout(function(){
        console.log("Step 4- Login button clicked");
    },500);
}
//This is callback hell
openBrowser(function(){
    goTologinPage(function(){
        enterCredentials(function(){
            ClicklLogin(function(){
                console.log("Test is completed");
            })
        })
    })
})