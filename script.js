
let input = document.getElementById('inputBOX'); // Ensure correct ID match
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        let buttonValue = e.target.innerHTML;

        if (buttonValue === 'AC') {
            string = "";
            input.value = "";
        } else if (buttonValue === 'DEL') {
            string = string.slice(0, -1);
            input.value = string;
        } else if (buttonValue === '=') {
            try {
                // Prevent evaluation if input ends with an operator
                if (/[\+\-\*/%]$/.test(string)) {
                    input.value = "Error";
                    string = "";
                } else {
                    string = Function(`return ${string}`)(); // More secure alternative to eval()
                    input.value = string;
                }
            } catch {
                input.value = "Error";
                string = "";
                2
            }
        } else {
            string += buttonValue;
            input.value = string;
        }
    });
});