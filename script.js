console.log("Script started")

function start() {
    console.log("click");
    let myHeading = document.createElement("h1")

    myHeading.innerText = "Attendance";

    myHeading.style.color = "red";

    document.body.appendChild(myHeading);
}
