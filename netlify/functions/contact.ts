import sgMail from "@sendgrid/mail";

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

interface NetlifyEvent {
  httpMethod: string;
  body: string | null;
}

interface NetlifyContext {
  functionName?: string;
}

const handler = async (event: NetlifyEvent, context: NetlifyContext) => {
  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  try {
    const data: ContactFormData = JSON.parse(event.body || "{}");

    // Validate required fields
    if (!data.name || !data.email || !data.subject || !data.message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Missing required fields" }),
      };
    }

    // SendGrid API configuration
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    const FROM_EMAIL = process.env.FROM_EMAIL || "noreply@codetastic.io";
    const TO_EMAIL = process.env.TO_EMAIL || "martina@codetastic.io";

    if (!SENDGRID_API_KEY) {
      console.error("SENDGRID_API_KEY environment variable is not set");
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Server configuration error" }),
      };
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
    await sgMail.send(mainEmail);
    await sgMail.send(autoReplyEmail);

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
      body: JSON.stringify({
        success: true,
        message: "Email sent successfully",
      }),
    };
  } catch (error) {
    console.error("Contact form error:", error);
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
      body: JSON.stringify({
        error: "Internal server error",
      }),
    };
  }
};

export { handler };
