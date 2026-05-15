const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));   // serves index.html

// ─── Nodemailer Transporter ───────────────────────────────────────────────────
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "akirastudio106@gmail.com",
    pass: "ylkopwdviefojhjs",   // Gmail App Password (spaces removed)
  },
});

// ─── HTML Email Template ──────────────────────────────────────────────────────
function buildEmailHTML({ name, email, editType, price, description }) {
  const editLabels = {
    "normal-edit":       "Normal Edit",
    "vfx":               "VFX",
    "motion-graph":      "Motion Graphics Edit",
    "instagram-reel":    "Instagram Reel",
    "youtube-content":   "YouTube Content",
    "other":             "Other",
  };
  const label = editLabels[editType] || editType;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1.0" />
<title>New Project Inquiry — AKIRA Studio</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Share+Tech+Mono&display=swap');
  body { margin:0; padding:0; background:#020408; font-family:'Rajdhani',Arial,sans-serif; }
  .wrapper { max-width:640px; margin:0 auto; background:#020408; }

  /* ── Header ── */
  .header {
    background: linear-gradient(135deg, #0d0d1a 0%, #080d14 100%);
    border-bottom: 2px solid #00f0ff;
    padding: 40px 40px 30px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .header::before {
    content: '';
    position: absolute; inset: 0;
    background: repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.04) 2px,rgba(0,0,0,.04) 4px);
    pointer-events: none;
  }
  .header .logo {
    font-family: 'Share Tech Mono', monospace;
    font-size: 36px;
    letter-spacing: 12px;
    color: #00f0ff;
    text-shadow: 0 0 20px rgba(0,240,255,.6);
    margin: 0 0 6px;
  }
  .header .tagline {
    font-family: 'Share Tech Mono', monospace;
    font-size: 11px;
    letter-spacing: 4px;
    color: #4a6070;
    text-transform: uppercase;
  }
  .header .badge {
    display: inline-block;
    margin-top: 18px;
    padding: 6px 18px;
    border: 1px solid #ff2d6b;
    font-family: 'Share Tech Mono', monospace;
    font-size: 11px;
    letter-spacing: 3px;
    color: #ff2d6b;
    text-transform: uppercase;
  }

  /* ── Body ── */
  .body { padding: 40px; background: #080d14; }

  .intro {
    font-size: 15px;
    color: #4a6070;
    letter-spacing: 1px;
    margin-bottom: 32px;
    padding-bottom: 24px;
    border-bottom: 1px solid rgba(255,255,255,.05);
    line-height: 1.7;
  }
  .intro strong { color: #00f0ff; }

  /* ── Detail Rows ── */
  .section-label {
    font-family: 'Share Tech Mono', monospace;
    font-size: 10px;
    letter-spacing: 4px;
    color: #ff2d6b;
    text-transform: uppercase;
    margin-bottom: 16px;
  }

  .detail-card {
    background: #0d1520;
    border: 1px solid rgba(0,240,255,.08);
    border-left: 3px solid #00f0ff;
    padding: 0;
    margin-bottom: 12px;
    overflow: hidden;
  }
  .detail-row {
    display: flex;
    align-items: stretch;
  }
  .detail-key {
    font-family: 'Share Tech Mono', monospace;
    font-size: 11px;
    letter-spacing: 2px;
    color: #4a6070;
    text-transform: uppercase;
    background: rgba(0,240,255,.03);
    padding: 14px 20px;
    min-width: 130px;
    display: flex;
    align-items: center;
    border-right: 1px solid rgba(0,240,255,.08);
  }
  .detail-val {
    font-size: 16px;
    font-weight: 600;
    color: #c8d8e8;
    padding: 14px 20px;
    display: flex;
    align-items: center;
    flex: 1;
    letter-spacing: .5px;
  }
  .detail-val.accent { color: #00f0ff; }
  .detail-val.pink   { color: #ff2d6b; }
  .detail-val.gold   { color: #ffd700; }

  /* ── Description Block ── */
  .desc-block {
    background: #0d1520;
    border: 1px solid rgba(0,240,255,.08);
    border-left: 3px solid #7b2fff;
    padding: 20px 24px;
    margin-top: 8px;
    margin-bottom: 32px;
  }
  .desc-block p {
    font-size: 15px;
    color: #c8d8e8;
    line-height: 1.8;
    margin: 0;
    font-weight: 300;
    white-space: pre-wrap;
  }

  /* ── CTA ── */
  .cta-wrap { text-align: center; padding: 20px 0 8px; }
  .cta-btn {
    display: inline-block;
    padding: 14px 40px;
    background: transparent;
    border: 1px solid #ff2d6b;
    color: #ff2d6b !important;
    font-family: 'Share Tech Mono', monospace;
    font-size: 13px;
    letter-spacing: 4px;
    text-transform: uppercase;
    text-decoration: none;
  }

  /* ── Footer ── */
  .foot {
    background: #020408;
    border-top: 1px solid rgba(255,255,255,.05);
    padding: 24px 40px;
    text-align: center;
  }
  .foot p {
    font-family: 'Share Tech Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    color: #2a3a48;
    margin: 0;
    text-transform: uppercase;
  }
</style>
</head>
<body>
<div class="wrapper">

  <!-- Header -->
  <div class="header">
    <div class="logo">AKIRA</div>
    <div class="tagline">// VFX &amp; Video Editor — Studio</div>
    <div class="badge">⚡ New Project Inquiry</div>
  </div>

  <!-- Body -->
  <div class="body">
    <p class="intro">
      Ek naya client aaya hai! <strong>${name}</strong> ne tera portfolio dekha aur kuch banwana chahte hain.
      Neeche saari details hain — jaldi reply karo! 🚀
    </p>

    <div class="section-label">// Client Details</div>

    <div class="detail-card">
      <div class="detail-row">
        <span class="detail-key">Name</span>
        <span class="detail-val accent">${name}</span>
      </div>
    </div>

    <div class="detail-card">
      <div class="detail-row">
        <span class="detail-key">Email</span>
        <span class="detail-val"><a href="mailto:${email}" style="color:#00f0ff;text-decoration:none;">${email}</a></span>
      </div>
    </div>

    <div class="detail-card" style="border-left-color:#ff2d6b;">
      <div class="detail-row">
        <span class="detail-key">Edit Type</span>
        <span class="detail-val pink">${label}</span>
      </div>
    </div>

    <div class="detail-card" style="border-left-color:#ffd700; margin-bottom:24px;">
      <div class="detail-row">
        <span class="detail-key">Budget</span>
        <span class="detail-val gold">${price || "Not specified"}</span>
      </div>
    </div>

    <div class="section-label">// Project Description</div>
    <div class="desc-block">
      <p>${description || "No description provided."}</p>
    </div>

    <div class="cta-wrap">
      <a href="mailto:${email}" class="cta-btn">Reply to Client →</a>
    </div>
  </div>

  <!-- Footer -->
  <div class="foot">
    <p>© 2026 AKIRA Studio — This email was sent from your portfolio contact form</p>
  </div>

</div>
</body>
</html>
  `;
}

// ─── Route: Send Mail ─────────────────────────────────────────────────────────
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
    subject: `🎬 New Inquiry: ${editType.toUpperCase()} — ${name}`,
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

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  AKIRA Studio server running → http://localhost:${PORT}`);
});