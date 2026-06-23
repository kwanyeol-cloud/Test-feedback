// Web3Forms Access Key Configuration & Mode Settings
// You can configure how form data is transmitted using this configuration file.
const CONFIG = {
    // ----------------------------------------------------
    // Method A: Web3Forms (External Email API - Default)
    // ----------------------------------------------------
    // Register at https://web3forms.com with the target email (tw@parksystems.com) 
    // to get a free Access Key.
    WEB3FORMS_ACCESS_KEY: "",

    // ----------------------------------------------------
    // Method B: Custom Internal Backend Server (Express + Nodemailer)
    // ----------------------------------------------------
    // Set this to 'true' if the company plans to run the provided server.js file
    // to send emails internally using the corporate SMTP mail server.
    USE_CUSTOM_BACKEND: true,
    
    // The relative or absolute endpoint for the Node.js mailer backend
    BACKEND_API_URL: "/api/feedback"
};
