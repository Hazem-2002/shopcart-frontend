import React, { useState } from "react";
import { ArrowUpRight, User, Mail, MessageSquare } from "lucide-react";

// Components
import Input from "../../../components/UI/Input";
import Button from "../../../components/UI/Button";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Connect your contact API here.
  };

  return (
    <section id="form" className="section-container bg-bg-main">
      {/* Section Heading */}
      <div className="mx-auto mb-9 text-center sm:mb-11">
        <span className="mb-3 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-primary min-[400px]:text-[10px] sm:text-[11px]">
          <span className="size-1.5 rounded-full bg-primary" />
          Get in touch
        </span>

        <h2 className="text-xl font-black tracking-[-0.035em] text-text-primary min-[400px]:text-[1.35rem] sm:text-[1.65rem] lg:text-[1.9rem]">
          Send us a <span className="text-primary">message.</span>
        </h2>

        <p className="mx-auto mt-2.5 text-[11px] leading-[1.8] text-text-secondary min-[400px]:text-xs sm:mt-3 sm:text-[13px] lg:text-sm">
          Have a question or need assistance? We'd love to hear from you.
        </p>
      </div>

      {/* Contact Form Panel */}
      <div className="relative isolate mx-auto max-w-[850px] overflow-hidden rounded-2xl border border-border/70 bg-bg-surface shadow sm:rounded-3xl">
        <div className="p-4 min-[400px]:p-5 sm:p-7 lg:p-9">
          {/* Form Intro */}
          <div className="mb-6 flex items-start gap-3 sm:mb-7 sm:gap-3.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-11">
              <MessageSquare
                className="size-[18px] sm:size-5"
                strokeWidth={1.8}
              />
            </div>

            <div className="min-w-0 pt-0.5">
              <h3 className="text-[15px] font-bold leading-snug tracking-tight text-text-primary min-[400px]:text-base sm:text-lg">
                Let's start a conversation
              </h3>

              <p className="mt-1 text-[10px] leading-[1.8] text-text-secondary min-[400px]:text-[11px] sm:text-xs">
                Fill out the form below and we'll get back to you as soon as
                possible.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Name Fields */}
            <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5">
              <Input
                id="firstName"
                name="firstName"
                label="First name"
                placeholder="Enter your first name"
                value={formData.firstName}
                onChange={handleChange("firstName")}
                startIcon={<User />}
                autoComplete="given-name"
                required
              />

              <Input
                id="lastName"
                name="lastName"
                label="Last name"
                placeholder="Enter your last name"
                value={formData.lastName}
                onChange={handleChange("lastName")}
                startIcon={<User />}
                autoComplete="family-name"
                required
              />
            </div>

            {/* Email */}
            <Input
              id="email"
              name="email"
              type="email"
              label="Email address"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange("email")}
              startIcon={<Mail />}
              autoComplete="email"
              required
            />

            {/* Subject */}
            <Input
              id="subject"
              name="subject"
              label="Subject"
              placeholder="What is your message about?"
              value={formData.subject}
              onChange={handleChange("subject")}
              required
            />

            {/* Message */}
            <Input
              id="message"
              name="message"
              label="Your message"
              placeholder="Tell us how we can help..."
              value={formData.message}
              onChange={handleChange("message")}
              multiline
              rows={4}
              required
            />

            {/* Submit */}
            <div className="flex flex-col gap-3 border-t border-border/70 pt-4 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between sm:pt-5">
              <p className="text-[10px] leading-relaxed text-text-secondary min-[400px]:text-[11px] sm:text-xs">
                We'll only use your details to respond to your inquiry.
              </p>

              <Button
                type="submit"
                variant="contained"
                endIcon={
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:size-4" />
                }
              >
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default React.memo(ContactForm);
