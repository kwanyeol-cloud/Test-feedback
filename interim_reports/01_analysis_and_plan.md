# Interim Report: Publication Feedback Form Web Migration - Analysis & Plan

**Date**: 2026-06-23  
**Status**: In Progress  
**Objective**: Recreate the PDF form "PSTW-DS01-A0.0-EN (Publication Feedback) 2023 03 22.pdf" as a web-based form and implement an email dispatch mechanism.

---

## 1. Analysis of Existing PDF Form
We analyzed the PDF file structure and visual appearance (using fitz/PyMuPDF to extract text and generate screenshots).

### 1.1 Layout Elements
- **Header**: Contains the "Publication Feedback" title and the "Park Systems" logo.
- **Description**: Explanatory text guiding users on how to provide feedback.
- **Fields**:
  - `Publication Title` (Text)
  - `Publication number` (Text)
  - `Feedback Comments` (Checkboxes grouped in 3 columns):
    - Technical Data (Field Name: `Text`)
    - Illustration (Field Name: `Illustration`)
    - Feature (Field Name: `Feature`)
    - Example (Field Name: `Examp`)
    - Guideline (Field Name: `Guideline`)
    - Link/Navigation (Field Name: `Linknavigation`)
    - Explanation (Field Name: `Explanation`)
    - Definition (Field Name: `Definition`)
    - Other (Field Name: `Other`)
  - `Comments / Additional Notes` (Textarea, Field Name: `Comments`)
    - Severity selection at the bottom-right of the comments textarea:
      - `Critical` (Value: `Critical`)
      - `Moderate` (Value: `Moderate`)
      - `Minor` (Value: `minor`)
  - `Tell us about yourself` (Contact Information):
    - Name (Field Name: `Name`)
    - Company/Institution (Field Name: `Company/Institution`)
    - Country (Field Name: `Country`)
    - E-mail (Field Name: `Email`)
  - `May we contact you regarding your comments?` (Radio buttons, Field Name: `contact agreement`):
    - No, there is no need to contact me. (Value: `No`)
    - Yes, please email me. (Value: `Email`)
    - Yes, please call me. (Value: `Call`)
      - If 'Yes, please call me' is selected, a phone number input (Field Name: `Phone`) is associated.
- **Actions**:
  - `Submit`
  - `Clear Form`
- **Footer**:
  - Feedback fallback: "If you are unable to Submit, save the PDF and email to tw@parksystems.com"
  - Copyright: "Copyright © 2026 Park Systems Corp. All rights reserved."

---

## 2. Options for Email Dispatch Mechanism
To send the form submissions to the team email, we have the following potential approaches:

| Option | Approach | Pros | Cons |
|---|---|---|---|
| **Option A (Recommended)** | **Client-side API (e.g., Web3Forms)** | • No backend server required.<br>• Easy deployment (static hosting).<br>• Fast setup. | • Relies on third-party service.<br>• Free tier has limits (e.g., 250 submissions/month). |
| **Option B** | **Backend Mail Server (Node.js/Express + Nodemailer)** | • Full control over data flow.<br>• No third-party dependency limits.<br>• Secure. | • Requires SMTP mail server credentials.<br>• Requires hosting a running server. |
| **Option C** | **mailto: Link Fallback** | • Zero configuration.<br>• Client-side only. | • Opens user's local mail app.<br>• Poor UX (does not send silently). |

---

## 3. Implementation Plan
1. Obtain user feedback on the email transmission method.
2. Develop the frontend using modern Vanilla HTML, CSS (premium dark/light mode tailored to Park Systems blue brand color), and JS.
3. If Option B is chosen, develop the backend Express server. If Option A is chosen, integrate Web3Forms / EmailJS client-side configuration.
4. Verify layout responsiveness and user experience.
