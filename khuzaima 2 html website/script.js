function checkForm() {
    let name = document.getElementById("name").value;
    let place = document.getElementById("place").value;
    let password = document.getElementById("password").value;

    // Correct credentials
    let correctName = "king";
    let correctPlace = "Tahir willa";
    let correctPassword = "6713943862";

    if (name !== correctName) {
        alert("Incorrect Name!"); 
        return false;
    }

    if (place !== correctPlace) {
        alert("Incorrect Place!");
        return false;
    }

    if (password !== correctPassword) {
        alert("Incorrect Password!");
        return false;
    }

    alert("Login Successful!");
    window.location.href = "nextpage.html"; // Redirect to the next page
    return false; // Prevent default form submission
}
window.addEventListener('pageshow', function(event) {
    if (window.performance && window.performance.navigation.type === 2) {
        window.location.reload();
    }
});
sessionStorage.setItem('userCountry', country);
