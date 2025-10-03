import { resendClient, sender } from "../lib/resend.js";
import { createWelcomeEmailTemplate } from "../emails/emailTemplates.js";

// Helper to generate a labeled test email
const getTestEmail = (name) => {
  // Replace spaces with underscores for labeling
  const label = name.toLowerCase().replace(/\s+/g, "_");
  return `delivered+${label}@resend.dev`;
};

export const sendWelcomeEmail = async (email, name, clientURL) => {
  // Determine environment safely
  const env = process.env.NODE_ENV || "development";

  // Use labeled test email in development
  const recipientEmail =
    env === "development"
      ? getTestEmail(name) // e.g., delivered+rahul@resend.dev
      : email; // real email in production (must be verified domain)

  try {
    const { data, error } = await resendClient.emails.send({
      from: `${sender.name} <${sender.email}>`, // sender.email must be verified
      to: recipientEmail,
      subject: "Welcome to Chatify!",
      html: createWelcomeEmailTemplate(name, clientURL),
    });

    if (error) {
      console.error("Error sending welcome email:", error);
      throw new Error("Failed to send welcome email");
    }

    console.log("Welcome Email sent successfully to", recipientEmail, data);
  } catch (err) {
    console.error("Failed to send welcome email:", err);
    // Do not block user signup; just log the error
  }
};
