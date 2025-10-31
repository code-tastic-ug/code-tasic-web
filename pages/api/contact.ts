import type { NextApiRequest, NextApiResponse } from "next";
import sgMail from "@sendgrid/mail";

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

type ResponseData = {
  success?: boolean;
  message?: string;
  error?: string;
  details?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const data: ContactFormData = req.body;

    // Validate required fields
    if (!data.name || !data.email || !data.subject || !data.message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // SendGrid API configuration
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    const FROM_EMAIL = process.env.FROM_EMAIL || "martina@codetastic.io"; // Must be verified
    const TO_EMAIL = process.env.TO_EMAIL || "martina@codetastic.io";

    if (!SENDGRID_API_KEY) {
      console.error("SENDGRID_API_KEY environment variable is not set");
      return res.status(500).json({ error: "Server configuration error" });
    }

    if (!FROM_EMAIL) {
      console.error("FROM_EMAIL environment variable is not set");
      return res.status(500).json({ error: "Server configuration error" });
    }

    // Set SendGrid API key
    sgMail.setApiKey(SENDGRID_API_KEY);

    console.log(
      "----- SENDGRID_API_KEY configured: ",
      SENDGRID_API_KEY ? "Yes" : "No"
    );

    // Prepare main email to you
    const mainEmail = {
      to: TO_EMAIL,
      from: {
        email: FROM_EMAIL,
        name: "Codetastic Contact Form",
      },
      replyTo: {
        email: data.email,
        name: data.name,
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
        email: FROM_EMAIL,
        name: "Martina from Codetastic",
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

    // Send both emails using SendGrid SDK
    console.log(
      "Attempting to send main email from:",
      FROM_EMAIL,
      "to:",
      TO_EMAIL
    );
    await sgMail.send(mainEmail);
    console.log("Main email sent successfully");

    console.log(
      "Attempting to send auto-reply email from:",
      TO_EMAIL,
      "to:",
      data.email
    );
    await sgMail.send(autoReplyEmail);
    console.log("Auto-reply email sent successfully");

    res.status(200).json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error: unknown) {
    console.error("Contact form error:", error);

    // Log SendGrid specific error details
    if (error && typeof error === "object" && "response" in error) {
      const sgError = error as any;
      if (sgError.response && sgError.response.body) {
        console.error(
          "SendGrid error details:",
          JSON.stringify(sgError.response.body, null, 2)
        );
      }
    }

    const errorMessage =
      error && typeof error === "object" && "message" in error
        ? (error as Error).message
        : "Unknown error";

    res.status(500).json({
      error: "Internal server error",
      details: errorMessage,
    });
  }
}
