function retry(testname, maxretries=3,delay=1000){
    console.log(`Test Name: ${testname}`);
    console.log(`Max Retries: ${maxretries}`);
    console.log(`Delay: ${delay}`);
}

retry("Login");
retry("checkout",5);

retry("API test",2,500);
