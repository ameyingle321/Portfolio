import express from "express";
import cors from "cors";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { Resend } from "resend";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;
const MESSAGES_FILE = join(__dirname, "messages.json");
const RESEND_API_KEY = process.env.RESEND_API_KEY || "re_jCU3bCX1_KMTy6xhTca2Zp3iWAQ6DqyKa";

const resend = new Resend(RESEND_API_KEY);

app.use(cors());
app.use(express.json());

if (!existsSync(MESSAGES_FILE)) {
  writeFileSync(MESSAGES_FILE, "[]");
}

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push({ msg: "Name must be at least 2 characters" });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push({ msg: "Please provide a valid email address" });
  }
  if (!message || message.trim().length < 10) {
    errors.push({ msg: "Message must be at least 10 characters" });
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const messages = JSON.parse(readFileSync(MESSAGES_FILE, "utf-8"));
  const entry = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };
  messages.push(entry);
  writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));

  // Send email notification
  if (RESEND_API_KEY !== "re_YOUR_API_KEY_HERE") {
    try {
      await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: "ameyingle123@gmail.com",
        subject: `New Contact Form Submission from ${name}`,
        html: `
          <h2>New Message from Portfolio Contact Form</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
      });
    } catch (err) {
      console.error("Email send error:", err.message);
    }
  }

  res.json({ message: "Message sent successfully! I'll get back to you soon." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
