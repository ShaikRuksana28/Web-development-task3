// Screen meeda numbers display cheyadaniki
function display(value) {
    document.getElementById("result").value += value;
}

// Screen motham clear cheyadaniki
function clearScreen() {
    document.getElementById("result").value = "";
}

// Okka digit matrame delete cheyadaniki (Backsapce)
function backspace() {
    let current = document.getElementById("result").value;
    document.getElementById("result").value = current.slice(0, -1);
}

// Main calculation logic
function calculate() {
    try {
        let input = document.getElementById("result").value;
        let answer = eval(input); // eval function math motham solve chestundi
        document.getElementById("result").value = answer;
    } catch (err) {
        alert("Thappu kottav mama!"); // Wrong input isthe alert ostundi
    }
}