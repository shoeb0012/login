let loginBtn = 
document.querySelector(".login");
let signupBtn =
document.querySelector(".signup");
let slider =
document.querySelector(".siider");
let formsection =
document.querySelector(".form-section");

signupBtn.addEventListener("click", ()
=> {
    slider.classList.add("moveslider");

  formsection.classList.add("form-section-move");
});

loginBtn.addEventListener("click", ()
=> {
    slider.classList.remove("moveslider");

    formSection.classList.remove("form-section-move");
});


//basic frontend validation alert
document.querySelectorAll(".clkbtn").fo
rEach(btn => {
    btn.addEventListener("click", () => {
        alert("Form Submitted Successfully!");
    });
});