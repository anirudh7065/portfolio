import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact page of my portfolio",
};

const Contact = () => {
  return (
    <main>
      <ContactForm />
    </main>
  );
};

export default Contact;
