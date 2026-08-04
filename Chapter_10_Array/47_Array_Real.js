let browser=['Chrome', 'Firefox', 'Edge', 'Safari','Opera'];
console.log(browser.length); // Output: 5   

//browser.pop();

//let removed=browser.shift();
//console.log(removed); // Output: Chrome
//console.log(browser); // Output: [ 'Firefox', 'Edge', 'Safari' ]    

for(let i=0; i<browser.length; i++){
    console.log(browser[i]);
   if (browser[i] === "Opera") {
        console.log("Opera doesn't support Automation Now!");
    }   
}