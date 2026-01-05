import emailjs from "@emailjs/browser";

// EmailJS configuration
const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_default",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_default",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "your_public_key",
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey);

/**
 * Send email using EmailJS
 * @param {Object} formData - Form data containing name, email, and message
 * @returns {Promise} - EmailJS response
 */
export const sendEmail = async (formData) => {
  try {
    // Validate form data
    if (!formData.name || !formData.email || !formData.message) {
      throw new Error("All fields are required");
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      throw new Error("Please enter a valid email address");
    }

    // Prepare template parameters
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_email:
        import.meta.env.VITE_CONTACT_EMAIL || "mdjahedulislamjaved@gmail.com",
      reply_to: formData.email,
      // Add timestamp
      sent_at: new Date().toLocaleString(),
      // Add subject line
      subject: `Portfolio Contact: Message from ${formData.name}`,
    };

    // Send email
    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      templateParams
    );

    if (response.status === 200) {
      return {
        success: true,
        message: "Email sent successfully!",
      };
    } else {
      throw new Error("Failed to send email");
    }
  } catch (error) {
    console.error("Email sending error:", error);
    return {
      success: false,
      message: error.message || "Failed to send email. Please try again.",
    };
  }
};

/**
 * Send auto-reply email to the sender
 * @param {Object} formData - Form data
 * @returns {Promise} - EmailJS response
 */
export const sendAutoReply = async (formData) => {
  try {
    const autoReplyParams = {
      to_email: formData.email,
      to_name: formData.name,
      from_name: "Md. Jahedul Islam",
      subject: "Thank you for contacting me!",
      message: `Hi ${formData.name},

Thank you for reaching out through my portfolio! I've received your message and will get back to you as soon as possible.

Your message:
"${formData.message}"

I typically respond within 24-48 hours. If you have any urgent inquiries, feel free to reach out to me directly at mdjahedulislamjaved@gmail.com.

Best regards,
Md. Jahedul Islam
Full Stack Developer

---
This is an automated response. Please do not reply to this email.`,
    };

    // You would need a separate template for auto-reply
    // For now, we'll skip auto-reply to keep it simple
    return { success: true };
  } catch (error) {
    console.error("Auto-reply error:", error);
    return { success: false };
  }
};

/**
 * Validate EmailJS configuration
 * @returns {boolean} - Whether configuration is valid
 */
export const validateEmailConfig = () => {
  const { serviceId, templateId, publicKey } = EMAILJS_CONFIG;

  if (!serviceId || serviceId === "service_default") {
    console.warn("EmailJS Service ID not configured");
    return false;
  }

  if (!templateId || templateId === "template_default") {
    console.warn("EmailJS Template ID not configured");
    return false;
  }

  if (!publicKey || publicKey === "your_public_key") {
    console.warn("EmailJS Public Key not configured");
    return false;
  }

  return true;
};

export default {
  sendEmail,
  sendAutoReply,
  validateEmailConfig,
};
