document.addEventListener("DOMContentLoaded", function () {
    const bootScreen = document.getElementById("boot-screen");
    const mainContainer = document.querySelector(".container");
    const input = document.getElementById("commandInput");
    const output = document.getElementById("output");

    const commands = {
        help: "Available commands: help, about, clear",
        about: "Black Box Commander is a lightweight interface designed for showcasing basic command-driven input.",
        clear: ""
    };

    setTimeout(() => {
        bootScreen.style.display = "none";
        mainContainer.classList.remove("hidden");
    }, 3000); // 3 second boot delay

    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            const command = input.value.trim().toLowerCase();
            processCommand(command);
            input.value = "";
        }
    });

    function processCommand(command) {
        const promptSymbol = "> ";
        if (command === "clear") {
            output.innerHTML = "";
        } else if (commands[command]) {
            output.innerHTML += `${promptSymbol}${command}\n${commands[command]}\n\n`;
        } else {
            output.innerHTML += `${promptSymbol}${command}\nCommand not recognized. Type 'help' for a list of commands.\n\n`;
        }
        output.scrollTop = output.scrollHeight;
    }
});
