// ======================================
// DOWNLOAD RESUME AS PDF
// ======================================

const downloadButton = document.getElementById("downloadPDF");

downloadButton.addEventListener("click", function () {

    // Select the entire webpage
    const element = document.body;

    // Temporarily hide the download button in the PDF
    downloadButton.style.display = "none";

    // PDF settings
    const options = {
        margin: 0.3,

        filename: "My_Resume.pdf",

        image: {
            type: "jpeg",
            quality: 0.98
        },

        html2canvas: {
            scale: 2,
            useCORS: true
        },

        jsPDF: {
            unit: "in",
            format: "letter",
            orientation: "portrait"
        }
    };

    // Convert webpage to PDF and download
    html2pdf()
        .set(options)
        .from(element)
        .save()
        .then(function () {

            // Show the button again
            downloadButton.style.display = "inline-block";

        })
        .catch(function (error) {

            console.error("PDF generation failed:", error);

            // Restore the button if an error occurs
            downloadButton.style.display = "inline-block";

            alert("There was a problem generating your PDF.");

        });

});


// ======================================
// CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contactForm");

const formError = document.getElementById("formError");

contactForm.addEventListener("submit", function (event) {

    // Prevent the form from refreshing the page
    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Clear previous error messages
    formError.textContent = "";


    // Check if name is empty
    if (name === "") {

        formError.textContent = "Please enter your name.";
        return;

    }


    // Check if email is valid
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formError.textContent = "Please enter a valid email address.";
        return;

    }


    // Check if message is at least 10 characters
    if (message.length < 10) {

        formError.textContent = "Your message must be at least 10 characters long.";
        return;

    }


    // If all validation passes
    alert("Message sent successfully!");


    // Clear all form fields
    contactForm.reset();

    // Clear any remaining error messages
    formError.textContent = "";

});
