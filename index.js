function NavFunc() {
    var x = document.getElementById("topNav");
    if (x.className === "TopNav") {
        x.className += " responsive";

    } else {
        x.className = "TopNav";
    }
}

var AccBtn = document.getElementsByClassName("Accordion-btn");
var i;

for (i = 0; i < AccBtn.length; i++) {
    AccBtn[i].addEventListener("click", function () {
        this.classList.toggle("Active");
        var Sibling = this.nextElementSibling;
        if (Sibling.style.maxHeight) {
            Sibling.style.maxHeight = null;
        } else {
            Sibling.style.maxHeight = Sibling.scrollHeight + "px";
        }

    });

}

document.getElementById("DefaultOpen").click();
document.getElementById("DefaultOpen").className += " Active";