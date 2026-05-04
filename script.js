
function buyProduct(productName) {
    alert("Ju zgjodhët: " + productName);
}

function submitForm(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;

    // Regex për validim të email-it
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

    if (!emailPattern.test(email)) {
        alert("Ju lutem shkruani një email të vlefshëm!");
        return;
    }

    alert("Forma u dërgua me sukses!");
}
