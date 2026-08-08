function logResult(suitname,...results){
    console.log(`Suit:${suitname}`);
    console.log(`Results:${results.join(",")}`);

}

logResult("Auth suit","pass","fail","skip");