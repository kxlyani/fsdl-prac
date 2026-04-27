const display = document.getElementById("display");
const buttons = document.querySelectorAll(".calc-element");

let expression = "";

// Loop through all buttons
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "C") {
            expression = "";
            display.value = "";
        } 
        else if (value === "Enter") {
            try {
                expression = eval(expression).toString();
                display.value = expression;
            } catch {
                display.value = "Error";
                expression = "";
            }
        } 
        else {
            expression += value;
            display.value = expression;
        }
    });
});