const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Serve static web files directly from the current directory
// This means you can visit http://localhost:3000 to view the form
app.use(express.static(path.join(__dirname)));

// API Endpoint to process and mail feedback submissions
app.post("/api/feedback", async (req, res) => {
    const data = req.body;
    console.log("Received feedback submission:", data);

    // ==========================================
    // Corporate SMTP Configuration
    // Please update these values with your actual corporate SMTP server details.
    // ==========================================
    const SMTP_CONFIG = {
        host: "smtp.office365.com",         // e.g., smtp.parksystems.com
        port: 587,                         // 587 (STARTTLS) or 465 (SSL)
        secure: false,                     // true for 465, false for other ports
        auth: {
            user: "kwanyeol.baek@parksystems.com", // e.g., tw@parksystems.com or a dedicated system account
            pass: "Rhksduf0528@"
            },
            tls: {
                ciphers: 'SSLv3',
                rejectUnauthorized: false
        }
    };

    // Create Nodemailer Transporter
    const transporter = nodemailer.createTransport(SMTP_CONFIG);

    // Construct highly legible HTML email body representing the form structure
    const mailHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
            <div style="background-color: #0b4393; padding: 15px; border-radius: 6px 6px 0 0; text-align: center;">
                <h2 style="color: #ffffff; margin: 0; font-size: 20px;">Publication Feedback Submission</h2>
            </div>
            
            <div style="padding: 20px; color: #334155; line-height: 1.6;">
                <h3 style="border-bottom: 2px solid #00a2e8; padding-bottom: 8px; color: #0b4393;">1. Publication Details</h3>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                    <tr>
                        <td style="padding: 8px; font-weight: bold; width: 40%; background: #f8fafc; border: 1px solid #e2e8f0;">Publication Title:</td>
                        <td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Publication Title"] || "N/A"}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;">Publication Number:</td>
                        <td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Publication Number"] || "N/A"}</td>
                    </tr>
                </table>

                <h3 style="border-bottom: 2px solid #00a2e8; padding-bottom: 8px; color: #0b4393;">2. Feedback Categories</h3>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; text-align: left;">
                    <thead>
                        <tr style="background: #f1f5f9;">
                            <th style="padding: 8px; border: 1px solid #e2e8f0;">Category</th>
                            <th style="padding: 8px; border: 1px solid #e2e8f0;">Checked?</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding: 8px; border: 1px solid #e2e8f0;">Technical Data</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Technical Data"] || "No"}</td></tr>
                        <tr><td style="padding: 8px; border: 1px solid #e2e8f0;">Illustration</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Illustration"] || "No"}</td></tr>
                        <tr><td style="padding: 8px; border: 1px solid #e2e8f0;">Feature</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Feature"] || "No"}</td></tr>
                        <tr><td style="padding: 8px; border: 1px solid #e2e8f0;">Example</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Example"] || "No"}</td></tr>
                        <tr><td style="padding: 8px; border: 1px solid #e2e8f0;">Guideline</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Guideline"] || "No"}</td></tr>
                        <tr><td style="padding: 8px; border: 1px solid #e2e8f0;">Link/Navigation</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Link/Navigation"] || "No"}</td></tr>
                        <tr><td style="padding: 8px; border: 1px solid #e2e8f0;">Explanation</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Explanation"] || "No"}</td></tr>
                        <tr><td style="padding: 8px; border: 1px solid #e2e8f0;">Definition</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Definition"] || "No"}</td></tr>
                        <tr><td style="padding: 8px; border: 1px solid #e2e8f0;">Other</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Other"] || "No"}</td></tr>
                    </tbody>
                </table>

                <h3 style="border-bottom: 2px solid #00a2e8; padding-bottom: 8px; color: #0b4393;">3. Detailed Comments & Severity</h3>
                <div style="background: #f8fafc; padding: 15px; border: 1px solid #e2e8f0; border-radius: 6px; margin-bottom: 20px;">
                    <p style="margin: 0 0 10px 0; font-weight: bold; color: #475569;">Severity Level: <span style="color: #ef4444;">${data["Severity"] || "None Selected"}</span></p>
                    <p style="margin: 0; white-space: pre-wrap; color: #1e293b;">${data["Comments"] || "(No comments provided)"}</p>
                </div>

                <h3 style="border-bottom: 2px solid #00a2e8; padding-bottom: 8px; color: #0b4393;">4. Contact Information</h3>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                    <tr>
                        <td style="padding: 8px; font-weight: bold; width: 40%; background: #f8fafc; border: 1px solid #e2e8f0;">Name:</td>
                        <td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Name"] || "N/A"}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;">Company/Institution:</td>
                        <td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Company/Institution"] || "N/A"}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;">Country:</td>
                        <td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Country"] || "N/A"}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;">E-mail:</td>
                        <td style="padding: 8px; border: 1px solid #e2e8f0;"><a href="mailto:${data["Email"]}">${data["Email"] || "N/A"}</a></td>
                    </tr>
                    <tr>
                        <td style="padding: 8px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;">May we contact you?</td>
                        <td style="padding: 8px; border: 1px solid #e2e8f0;">${data["contact agreement"] || "No"}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;">Phone Number:</td>
                        <td style="padding: 8px; border: 1px solid #e2e8f0;">${data["Phone"] || "N/A"}</td>
                    </tr>
                </table>
            </div>
            
            <div style="background-color: #f1f5f9; padding: 10px; border-radius: 0 0 6px 6px; text-align: center; font-size: 11px; color: #64748b;">
                Sent automatically from Park Systems Feedback Portal.
            </div>
        </div>
    `;

    // Setup Mail Options
    const mailOptions = {
        from: `"${data["Name"] || "Feedback Portal"}" <${SMTP_CONFIG.auth.user}>`, // Sender identity
        to: "kwanyeol.baek@parksystems.com", // Send feedback to team email
        replyTo: data["Email"] || undefined, // Reply directly to the sender
        subject: `[Feedback] ${data["Publication Title"] || "Publication Feedback"}`,
        html: mailHtml
    };

    try {
        console.log("Sending email to tw@parksystems.com...");
        // Send email
        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully!");
        res.json({ success: true });
    } catch (error) {
        console.error("Nodemailer Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// Run server
app.listen(PORT, () => {
    const url = `http://localhost:${PORT}`;
    console.log(`====================================================`);
    console.log(` Park Systems Feedback Backend Server running.`);
    console.log(` Web Portal: ${url}`);
    console.log(` API Endpoint: ${url}/api/feedback`);
    console.log(`====================================================`);

    // Auto-open browser depending on OS
    try {
        const { exec } = require("child_process");
        const startCmd = process.platform === "win32" ? "start" : process.platform === "darwin" ? "open" : "xdg-open";
        exec(`${startCmd} ${url}`);
        console.log("Auto-opening browser...");
    } catch (err) {
        console.log("Could not auto-open browser, please access manually at:", url);
    }
});
