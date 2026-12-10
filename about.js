const contactForm =
document.querySelector(".contact-form form");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        alert(
            "Thank you for contacting BurgerByte! We will get back to you shortly."
        );

        contactForm.reset();

    });

}