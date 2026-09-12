
function  employeeDetails(names, roles) {
    const details = [];
    for(let i=0;i<names.length;i++){
        details.push({
            name:names[i],
            email:names[i].toLowerCase().split(" ").join("_") + "@playwrightbatch.com",
            role:roles[i]

        });
    }
    return details;
}

const names = ["Amit Kumar", "Neha Singh"];
const roles = ["admin", "viewer"];

const employeeInfo = employeeDetails(names, roles);
console.log(employeeInfo);