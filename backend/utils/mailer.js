import nodemailer from "nodemailer";
import dotenv from "dotenv";

// Ensure .env is loaded even if import order runs before index config
dotenv.config();

let transporter;

export function getTransporter() {
  if (!transporter) {
    const { EMAIL_USER, EMAIL_PASS } = process.env;
    console.log("Environment variables:", { EMAIL_USER: !!EMAIL_USER, EMAIL_PASS: !!EMAIL_PASS });
    if (!EMAIL_USER || !EMAIL_PASS) {
      throw new Error("EMAIL_USER and EMAIL_PASS must be set in environment");
    }
    // Use Gmail by default. For other providers, adjust as needed.
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    });
    console.log("Email transporter created successfully");
  }
  return transporter;
}

export async function sendMail({ to, subject, text, html }) {
  const { EMAIL_USER } = process.env;
  const tx = getTransporter();
  return await tx.sendMail({ from: EMAIL_USER, to, subject, text, html });
}


