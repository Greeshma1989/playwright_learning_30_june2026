function normalizeError(errorMessage) {
const normailzeMessage = errorMessage
.trim()
.toLowerCase()
.split(" ")
.filter(Boolean)
.join(" ");
let Catagore="General";
if(normailzeMessage.includes("timeout")){
    Catagore="TIMEOUT";
}else if(normailzeMessage.includes("locator")){
    Catagore="LOCATOR";
}
console.log(`Normalized Error: ${normailzeMessage} Category: ${Catagore}`)
}
normalizeError("   Locator   not found after TIMEOUT   ");