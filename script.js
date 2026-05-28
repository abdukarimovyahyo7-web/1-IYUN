const modal = document.getElementById("registrationModal");
const btn = document.getElementById("openModal");
const span = document.getElementsByClassName("close-btn")[0];


btn.onclick = function() {
    modal.style.display = "block";
}


span.onclick = function() {
    modal.style.display = "none";
}


window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


document.getElementById("regForm").onsubmit = function(e) {
    e.preventDefault();
    alert("Ma'lumotlaringiz qabul qilindi! Tez orada bog'lanamiz.");
    modal.style.display = "none";
}