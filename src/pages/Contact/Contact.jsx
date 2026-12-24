import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Components
import ContactHero from "./Components/ContactHero";
import ContactMethods from "./Components/ContactMethods";
import ContactForm from "./Components/ContactForm";
import ContactSupport from "./Components/ContactSupport";
import ContactFAQ from "./Components/ContactFAQ";

const Contact = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const id = hash.replace("#", "");

    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, [hash]);

  return (
    <main className="flex flex-col gap-4 sm:gap-6">
      <ContactHero />
      <ContactMethods />
      <ContactForm />
      <ContactSupport />
      <ContactFAQ />
    </main>
  );
};

export default React.memo(Contact);
