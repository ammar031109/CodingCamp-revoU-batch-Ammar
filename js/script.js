// Welcome Name
let userName = prompt("Enter your name:");

if (userName !== null && userName !== "") {
    document.getElementById("welcomeText").innerText = 
        "Hi " + userName + ", Welcome To Website";
}

// Form Validation
document.getElementById("messageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || phone === "" || message === "") {
        alert("All fields must be filled!");
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        alert("Invalid email format!");
        return;
    }

    document.getElementById("resultText").innerHTML = 
        "Name: " + name + "<br>" +
        "Email: " + email + "<br>" +
        "Phone: " + phone + "<br>" +
        "Message: " + message;
});
