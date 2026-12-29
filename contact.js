/*--CONTACT PAGE/Contact Form Validation--*/
const form=document.getElementById("contact-form");

if(form){
    const name=document.getElementById("name");
    const email=document.getElementById("email");
    const phone=document.getElementById("phone");
    const shootType=document.getElementById("shoot-type");
    const shootDate=document.getElementById("shoot-date");
    const message=document.getElementById("message");
    const source=document.getElementById("source");
    const formSuccess = document.getElementById("form-success");
    const formError = document.getElementById("form-error");

    //Validate form when submitted
    form.addEventListener("submit",function(event){
        event.preventDefault();

        let valid = true;

        //Clear previous messages
        formError.textContent = "";
        formSuccess.textContent = "";

        formError.hidden = true;
        formSuccess.hidden = true;

        document.querySelectorAll(".field-error").forEach(function(error) {
            error.textContent = "";
        });

        //Check name
        if (name.value.trim() === "") {
            document.getElementById("name-error").textContent = "Please Enter Your Name";
            valid = false;
        }

        //Check email
        if (email.value.trim() === "") {
            document.getElementById("email-error").textContent = "Please Enter Your Email";
            valid = false;
        }
        else if (!email.validity.valid) {
            document.getElementById("email-error").textContent = "Please Enter a Valid Email";
            valid = false;
        }

        //Check phone number(optional)
        if (phone.value.trim() !== "" && !/^[0-9+\s()-]{7,20}$/.test(phone.value.trim())) {
            document.getElementById("phone-error").textContent = "Please Enter a Valid Phone Number";
            valid = false;
        }

        //Check shoot type
        if (shootType.value === "") {
            document.getElementById("shoot-type-error").textContent = "Please Select Shoot Type";
            valid = false;
        }

        //Check shoot date
        if (shootDate.value === "") {
            document.getElementById("shoot-date-error").textContent = "Please Select Shoot Date";
            valid = false;
        }

        //Check message (optional)
        if (message.value.trim() !== "" && message.value.trim().length < 15) {
            document.getElementById("message-error").textContent = "Your Message Must Be At Least 15 Characters";
            valid = false;
        }

        //Check how did you find us
        if (source.value === "") {
            document.getElementById("source-error").textContent = "Please Select How You Found Us";
            valid = false;
        }      

        //Display results
        if (valid) {
            formError.hidden = true;
            formSuccess.hidden = false;
            formSuccess.textContent = "Thank You! Your Enquiry Has Been Submitted Successfully!";
            form.reset();
        }
        else {
            formSuccess.hidden = true;
            formError.hidden = false;
            formError.textContent = "There was a problem with your submission. Please Review the Fields Below.";
        }
    });
}