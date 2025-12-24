document.getElementById("contactForm").addEventListener("submit", function(e) {
    const email = document.getElementById("email").value;

    if (!email.includes("@")) {
        alert("Введите корректный email");
        e.preventDefault();
    }
});
