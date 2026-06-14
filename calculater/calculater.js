let input = document.getElementById("calc");
let buttons = document.querySelectorAll("button");
let string = "";
let arr = Array.from(buttons);

arr.forEach(element => {
    element.addEventListener("click", (e) => {
        let buttonValue = e.target.innerHTML;

        if (string === "Error") {
            string = "";
        }

        // 1. Handle Equal Rule
        if (buttonValue == "=") {
            try {
                if (string.trim() !== "") {
                    // Convert human visual '^' into JS computer power operator '**'
                    let formattedString = string.replace(/\^/g, '**');
                    
                    let result = eval(formattedString);
                    
                    if (result === Infinity || result === -Infinity || isNaN(result)) {
                        string = "Error";
                    } else {
                        string = String(result);
                    }
                }
            } catch (err) {
                string = "Error";
            }
            input.value = string;
        }
        
        // 2. Clear Screen
        else if (buttonValue == "AC") {
            string = "";
            input.value = string;
        }
        
        // 3. Backspace Delete
        else if (buttonValue == "DEL") {
            string = string.substring(0, string.length - 1);
            input.value = string;
        }

        // 4. Square Root Operation
        else if (buttonValue == "√") {
            try {
                if (string !== "") {
                    let result = Math.sqrt(eval(string.replace(/\^/g, '**')));
                    string = String(result);
                }
            } catch {
                string = "Error";
            }
            input.value = string;
        }

        // 5. Toggle Sign (+/-)
        else if (buttonValue == "+/-") {
            if (string !== "" && string !== "Error") {
                try {
                    let evaluated = eval(string.replace(/\^/g, '**'));
                    string = String(evaluated * -1);
                } catch {
                    string = "Error";
                }
            }
            input.value = string;
        }
        
        // 6. Default character mapping
        else {
            string += buttonValue;
            input.value = string;
        }
    });
});