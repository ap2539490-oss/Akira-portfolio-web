const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

// â”€â”€â”€ Middleware â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));   // serves index.html

// â”€â”€â”€ Nodemailer Transporter â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "akirastudio106@gmail.com",
    pass: "ylkopwdviefojhjs",   // Gmail App Password (spaces removed)
  },
});

// Email template helpers
const EDIT_LABELS = {
  "normal-edit": "Normal Edit",
  "vfx": "VFX",
  "motion-graph": "Motion Graphics Edit",
  "instagram-reel": "Instagram Reel",
  "youtube-content": "YouTube Content",
  "other": "Other",
};

function getEditLabel(editType) {
  return EDIT_LABELS[editType] || editType || "Not specified";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailText({ name, email, editType, price, description }) {
  const submittedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  return [
    "AKIRA PORTFOLIO - NEW CLIENT INQUIRY",
    "",
    `Submitted: ${submittedAt}`,
    `Client Name: ${name || "Not provided"}`,
    `Client Email: ${email || "Not provided"}`,
    `Edit Type: ${getEditLabel(editType)}`,
    `Budget: ${price || "Not specified"}`,
    "",
    "Project Description:",
    description || "No description provided.",
  ].join("\n");
}

function buildEmailHTML({ name, email, editType, price, description }) {
  const submittedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  const safeName = escapeHtml(name || "Not provided");
  const safeEmail = escapeHtml(email || "Not provided");
  const safeEditType = escapeHtml(getEditLabel(editType));
  const safeBudget = escapeHtml(price || "Not specified");
  const safeDescription = escapeHtml(description || "No description provided.").replace(/\r?\n/g, "<br />");
  const safeSubmittedAt = escapeHtml(submittedAt);

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Client Inquiry - AKIRA Portfolio</title>
</head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f1f5f9;padding:20px 10px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;background:#ffffff;border:1px solid #dbe3ee;">
          <tr>
            <td style="padding:24px;border-bottom:4px solid #0ea5e9;background:#0f172a;color:#ffffff;">
              <p style="margin:0;font-size:12px;letter-spacing:1px;color:#7dd3fc;font-weight:700;">AKIRA PORTFOLIO</p>
              <h1 style="margin:8px 0 0;font-size:26px;line-height:1.3;">New Client Inquiry</h1>
              <p style="margin:10px 0 0;font-size:13px;color:#cbd5e1;">Submitted: ${safeSubmittedAt}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px;">
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#1e293b;">
                A new inquiry was submitted from your website. Client information is below.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #cbd5e1;border-collapse:collapse;">
                <tr>
                  <td style="width:170px;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;font-size:13px;font-weight:700;color:#334155;">Client Name</td>
                  <td style="padding:12px;border:1px solid #cbd5e1;font-size:15px;color:#0f172a;font-weight:600;">${safeName}</td>
                </tr>
                <tr>
                  <td style="width:170px;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;font-size:13px;font-weight:700;color:#334155;">Client Email</td>
                  <td style="padding:12px;border:1px solid #cbd5e1;font-size:15px;font-weight:600;">
                    <a href="mailto:${safeEmail}" style="color:#0369a1;text-decoration:none;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="width:170px;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;font-size:13px;font-weight:700;color:#334155;">Edit Type</td>
                  <td style="padding:12px;border:1px solid #cbd5e1;font-size:15px;color:#0f172a;font-weight:600;">${safeEditType}</td>
                </tr>
                <tr>
                  <td style="width:170px;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;font-size:13px;font-weight:700;color:#334155;">Budget</td>
                  <td style="padding:12px;border:1px solid #cbd5e1;font-size:15px;color:#0f172a;font-weight:600;">${safeBudget}</td>
                </tr>
              </table>

              <h2 style="margin:22px 0 10px;font-size:18px;color:#0f172a;">Project Description</h2>
              <div style="padding:14px;border:1px solid #cbd5e1;background:#f8fafc;font-size:15px;line-height:1.7;color:#0f172a;">
                ${safeDescription}
              </div>

              <div style="margin-top:20px;">
                <a href="mailto:${safeEmail}" style="display:inline-block;padding:12px 20px;background:#0f172a;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;">
                  Reply to Client
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 24px;background:#f8fafc;border-top:1px solid #dbe3ee;">
              <p style="margin:0;font-size:12px;color:#475569;">
                Sent automatically from your AKIRA portfolio contact form.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

// â”€â”€â”€ Route: Send Mail â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.post("/send-inquiry", async (req, res) => {
  const { name, email, editType, price, description } = req.body;

  // Basic validation
  if (!name || !email || !editType) {
    return res.status(400).json({ success: false, message: "Name, email aur edit type required hai." });
  }

  const mailOptions = {
    from: `"AKIRA Portfolio" <akirastudio106@gmail.com>`,
    to: "akirastudio106@gmail.com",
    replyTo: email,
    subject: `New Inquiry: ${getEditLabel(editType)} - ${name}`,
    text: buildEmailText({ name, email, editType, price, description }),
    html: buildEmailHTML({ name, email, editType, price, description }),
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Message sent! We'll get back to you soon." });
  } catch (err) {
    console.error("Mail error:", err);
    res.status(500).json({ success: false, message: "Mail send nahi hua. Please try again." });
  }
});

// â”€â”€â”€ Start â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.listen(PORT, () => {
  console.log(`  AKIRA Studio server running  http://localhost:${PORT}`);
});
