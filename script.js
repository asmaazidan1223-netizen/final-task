
function welcomeMessage() {
    document.getElementById("message").innerText =
        "أهلاً وسهلاً بك في صفحة التجارة الإلكترونية!";
}

function changeBackground() {
    if (document.body.style.backgroundColor === "lightblue") {
        document.body.style.backgroundColor = "#f1f5f9";
    } else {
        document.body.style.backgroundColor = "lightblue";
    }
}
