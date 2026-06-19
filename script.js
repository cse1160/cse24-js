function checkNumber() {
    let num = Number(document.getElementById("num").value);

    if (num % 2 === 0) {
        document.getElementById("result").innerHTML =
            num + " is an Even Number";
    } else {
        document.getElementById("result").innerHTML =
            num + " is an Odd Number";
    }
}