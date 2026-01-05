import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  MessageCircle,
  AlertCircle,
} from "lucide-react";
import { personalInfo } from "../../data/personal";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { sendEmail, validateEmailConfig } from "../../services/emailService";
import Card from "../ui/Card";
import Button from "../ui/Button";

export default function Contact() {
  const [contactRef, isContactVisible] = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Check if EmailJS is configured
      if (!validateEmailConfig()) {
        throw new Error(
          "Email service is not properly configured. Please contact me directly at mdjahedulislamjaved@gmail.com"
        );
      }

      // Send email
      const result = await sendEmail(formData);

      if (result.success) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setErrors({});
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
      // Clear status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("mdjahedulislamjaved@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = "mdjahedulislamjaved@gmail.com";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email Me",
      value: "mdjahedulislamjaved@gmail.com",
      href: `mailto:mdjahedulislamjaved@gmail.com`,
      action: copyEmail,
      actionIcon: copiedEmail ? Check : Copy,
      color: "text-blue-500",
    },
    {
      icon: Phone,
      label: "Call Me",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      color: "text-green-500",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: personalInfo.phone,
      href: `https://wa.me/${personalInfo.phone.replace(/\D/g, "")}`,
      color: "text-green-600",
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      color: "text-red-500",
    },
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={contactRef}
          className={`transition-all duration-1000 ${
            isContactVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="h-px w-8 bg-primary"></span>
              <span className="text-primary font-medium tracking-wider uppercase text-sm">
                Contact
              </span>
              <span className="h-px w-8 bg-primary"></span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Get In Touch
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
              Have a project in mind or just want to say hi? I'm always open to
              discussing new projects, creative ideas or opportunities to be
              part of your visions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  Let's Connect
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  I'm currently available for freelance work and full-time
                  opportunities. Whether you have a question or just want to say
                  hello, I'll do my best to get back to you!
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-6">
                {contactMethods.map(
                  ({
                    icon: Icon,
                    label,
                    value,
                    href,
                    action,
                    actionIcon: ActionIcon,
                    color,
                  }) => (
                    <div key={label} className="flex items-center gap-4 group">
                      <div
                        className={`w-12 h-12 rounded-xl bg-slate-100 dark:bg-surface-dark flex items-center justify-center ${color} group-hover:bg-primary group-hover:text-white transition-all`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-500 dark:text-slate-500 mb-1">
                          {label}
                        </p>
                        {href ? (
                          <a
                            href={href}
                            target={
                              href.startsWith("http") ? "_blank" : undefined
                            }
                            rel={
                              href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="text-slate-900 dark:text-white font-medium hover:text-primary transition-colors"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-slate-900 dark:text-white font-medium">
                            {value}
                          </p>
                        )}
                      </div>
                      {action && ActionIcon && (
                        <button
                          onClick={action}
                          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          aria-label={
                            copiedEmail ? "Email copied!" : "Copy email"
                          }
                        >
                          <ActionIcon
                            className={`w-4 h-4 ${
                              copiedEmail ? "text-green-500" : "text-slate-500"
                            }`}
                          />
                        </button>
                      )}
                    </div>
                  )
                )}
              </div>

              {/* Availability Status */}
              <Card className="p-6 border-l-4 border-l-green-500">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Available for Work
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Currently accepting new projects and opportunities
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="p-8 shadow-xl shadow-slate-200/50 dark:shadow-none">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Name *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-3 pl-4 pr-10 transition-colors ${
                        errors.name
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                          : ""
                      }`}
                      placeholder="Your Name"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <Mail className="w-5 h-5 text-slate-400" />
                    </div>
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Email *
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-3 pl-4 pr-10 transition-colors ${
                        errors.email
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                          : ""
                      }`}
                      placeholder="you@example.com"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <Mail className="w-5 h-5 text-slate-400" />
                    </div>
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className={`block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-3 pl-4 transition-colors resize-none ${
                      errors.message
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : ""
                    }`}
                    placeholder="How can I help you?"
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex justify-center items-center gap-2 py-3 px-4 shadow-lg shadow-cyan-500/30"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </Button>

                {/* Status Messages */}
                {submitStatus === "success" && (
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
                    <div className="flex items-center gap-2 text-green-800 dark:text-green-400">
                      <Check className="w-5 h-5" />
                      <p className="font-medium">Message sent successfully!</p>
                    </div>
                    <p className="text-sm text-green-600 dark:text-green-300 mt-1">
                      Thank you for reaching out. I'll get back to you within
                      24-48 hours!
                    </p>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                    <div className="flex items-center gap-2 text-red-800 dark:text-red-400 mb-2">
                      <AlertCircle className="w-5 h-5" />
                      <p className="font-medium">Failed to send message</p>
                    </div>
                    <p className="text-sm text-red-600 dark:text-red-400">
                      {errors.submit ||
                        "Something went wrong. Please try again or contact me directly at mdjahedulislamjaved@gmail.com"}
                    </p>
                  </div>
                )}
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
