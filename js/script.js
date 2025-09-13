welcomeMessage();


function welcomeMessage() {
    let username = prompt("Please enter your name:");
    if (username) {
        document.getElementById('welcome-user').innerText = username;
    }
}


document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let result = document.getElementById("result");

    if (!/^[A-Za-z\s]+$/.test(name)) {
        alert("Name must be filled with letters only!");
        return;
    }

    if (!/^[\w.-]+@[\w.-]+\.\w{2,}$/.test(email)) {
        alert("Please enter a valid email (e.g. example@mail.com)!");
        return;
    }

    if (message === "") {
        alert("Message cannot be empty!");
        return;
    }

    result.innerHTML = `
        <h3>Submitted Data:</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
    `;
    result.style.display = "block";

    document.getElementById("contactForm").reset();
});