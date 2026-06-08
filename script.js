function checkIndex() {
    let b = parseFloat(document.getElementById("b").value);
    let t = parseFloat(document.getElementById("t").value);

    let index = b / t;
    let result = "";

    if (index < 1.5) {
        result = "Low Abdominal Fat";
    }
    else if (index >= 1.5 && index < 2.0) {
        result = "Moderate";
    }
    else {
        result = "High";
    }

    document.getElementById("result").innerHTML =
        "Index = " + index.toFixed(2) + "<br>" + result;
}
