
function getToken() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("ABC123");
        }, 1000);
    });
}

function getUser(token) {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve({
                id: 101,
                name: "Greeshma",
                token: token
            });
        }, 1000);
    });
}
getToken()
    .then(function (token) {
        console.log( token);
        return getUser(token);
}).then(function (user) {
    console.log(user);
});
async function run(){
    let token = await getToken();
    console.log("Token:", token);

    let user = await getUser(token);
    console.log("User:", user);
}
run();