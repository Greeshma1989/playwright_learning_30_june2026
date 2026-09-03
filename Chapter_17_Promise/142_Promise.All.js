let checkAuth = Promise.resolve("Auth ok");
let checkDB = Promise.resolve("DB ok");
let checkCache = Promise.resolve("Cache ok");
 promise.all([checkAuth,checkDB,checkCache]).then(function (results) {
    console.log("All check:",results);
 })

 Promise.all([
    Promise.resolve("OK"),
    Promise.reject("DB DOWN"),
    Promise.resolve("OK")
])
    .then(function (r) { console.log(r); })
    .catch(function (err) { console.log("Failed:", err); });