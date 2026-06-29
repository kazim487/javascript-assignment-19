function welcome () {
    console.log("Welcome");
}
function greet () {
    setTimeout(function () {
        alert("Welcome")
    }, 3000);
}

console.log("Welcome")

for (let i = 1; i <= 5; i++) {
    console.log("you have eaten " + i + " number of plates")
    for (let j = 1; j <= 2; j++) {
        console.log("you have drank " + j + " number of bottles");
        for (let k = 1; k <= 1; k++) {
            console.log("you have eaten " + k + " amount of pastries");
        }
    }
}