
        const form = document.getElementById("myForm");

        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirmPassword").value;
            const message = document.getElementById("message");

            if (name === "" || email === "" || password === "" || confirmPassword === "") {
                message.style.color = "red";
                message.textContent = "Please fill in all fields!";
            }

            else if (password.length < 8) {
                message.style.color = "red";
                message.textContent = "Password must be at least 8 characters!";
            }

            else if (password !== confirmPassword) {
                message.style.color = "red";
                message.textContent = "Passwords do not match!";
            }

            else {
                message.style.color = "green";
                message.textContent = "Registration Successful!";
            }
        });
    