import sgMail from "@sendgrid/mail";

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export const sendContactEmail = async (
  data: ContactFormData
): Promise<void> => {
  // Get environment variables
  const SENDGRID_API_KEY = import.meta.env.VITE_SENDGRID_API_KEY;
  const FROM_EMAIL = import.meta.env.VITE_FROM_EMAIL || "noreply@codetastic.io";
  const TO_EMAIL = import.meta.env.VITE_TO_EMAIL || "martina@codetastic.io";

  if (!SENDGRID_API_KEY) {
    throw new Error("SendGrid API key is not configured");
  }

  // Set SendGrid API key
  sgMail.setApiKey(SENDGRID_API_KEY);

  // Prepare main email to you
  const mainEmail = {
    to: TO_EMAIL,
    from: {
      email: FROM_EMAIL,
      name: "Codetastic Contact Form",
    },
    subject: `New Contact Form Submission: ${data.subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
          New Contact Form Submission
        </h2>

        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3 style="color: #007bff; margin-top: 0;">Contact Details</h3>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> <a href="mailto:${data.email}">${
      data.email
    }</a></p>
          ${
            data.phone
              ? `<p><strong>Phone:</strong> <a href="tel:${data.phone}">${data.phone}</a></p>`
              : ""
          }
          <p><strong>Subject:</strong> ${data.subject}</p>
        </div>

        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #dee2e6; border-radius: 5px;">
          <h3 style="color: #007bff; margin-top: 0;">Message</h3>
          <p style="line-height: 1.6; white-space: pre-wrap;">${
            data.message
          }</p>
        </div>

        <div style="margin-top: 20px; padding: 15px; background-color: #e9ecef; border-radius: 5px; font-size: 12px; color: #6c757d;">
          <p>This email was sent from the Codetastic contact form on ${new Date().toLocaleString(
            "de-DE"
          )}.</p>
        </div>
      </div>
    `,
  };

  // Prepare auto-reply email to user
  const autoReplyEmail = {
    to: {
      email: data.email,
      name: data.name,
    },
    from: {
      email: TO_EMAIL,
      name: "Martina von Codetastic",
    },
    subject: "Thank you for contacting Codetastic!",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #007bff;">Thank you for your message!</h2>

        <p>Dear ${data.name},</p>

        <p>Thank you for reaching out to us. We have received your message about "${data.subject}" and will get back to you within 48 hours.</p>

        <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h3 style="color: #007bff; margin-top: 0;">Your Message Summary</h3>
          <p><strong>Subject:</strong> ${data.subject}</p>
          <p><strong>Message:</strong></p>
          <p style="font-style: italic; white-space: pre-wrap;">${data.message}</p>
        </div>

        <p>In the meantime, feel free to explore our <a href="https://codetastic.io" style="color: #007bff;">website</a> to learn more about our services.</p>

        <p>Best regards,<br>
        Martina<br>
        Codetastic GmbH<br>
        <a href="mailto:martina@codetastic.io" style="color: #007bff;">martina@codetastic.io</a></p>
      </div>
    `,
  };

  try {
    // Send both emails
    await sgMail.send(mainEmail);
    await sgMail.send(autoReplyEmail);
  } catch (error) {
    console.error("SendGrid error:", error);
    throw new Error("Failed to send email");
  }
};
