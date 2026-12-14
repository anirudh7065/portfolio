"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";

type FormErrors = {
  username?: string;
  email?: string;
  message?: string;
};

type FormPayload = {
  username: string;
  number?: string;
  email: string;
  message: string;
  company?: string;
};

const ContactForm = ({
  headingLevel = "h1",
}: {
  headingLevel?: "h1" | "h2";
}) => {
  const Heading = headingLevel;
  const [result, setResult] = useState("");
  const [clicked, setClicked] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (data: FormPayload) => {
    const newErrors: FormErrors = {};
    const username = data.username.trim();
    const email = data.email.trim();
    const message = data.message.trim();

    if (username.length < 3 || /[^a-zA-Z\s]/.test(username)) {
      newErrors.username = "Invalid name";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email";
    }
    if (message.length < 10) {
      newErrors.message = "Message too short";
    }

    return newErrors;
  };

  const handleClick = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setClicked(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data: FormPayload = {
      username: String(formData.get("username") ?? ""),
      number: String(formData.get("number") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
      company: String(formData.get("company") ?? ""),
    };

    const validationErrors = validateForm(data);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setClicked(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json().catch(() => ({}));

      if (!response.ok || !responseData.success) {
        toast.error(
          responseData.error || "Failed to send message. Please try again."
        );
        return;
      }

      setResult("success");
      form.reset();
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setClicked(false);
    }
  };

  return (
    <section className="text-center flex flex-col items-center justify-start gap-10 min-h-[calc(100vh-130px)] md:h-auto w-full pb-10">
      <Heading className="text-4xl font-bold text-center dark:text-[#FFF15C] py-6 dark:black-outline-text">
        Contact
      </Heading>
      {result === "success" ? (
        <div className="flex flex-col items-center gap-5 glassmorph md:px-8 px-3 py-6 md:w-150 md:h-100 w-[90%] text-white justify-center">
          <Image
            src="/icons/tick1.svg"
            alt="success"
            width={70}
            height={70}
          />
          <div>
            <p className="text-2xl font-extrabold dark:text-[#FFF15C] text-black">
              Thank You!
            </p>
            <p className="text-lg font-bold dark:text-white text-black">
              For contacting me
            </p>
          </div>
          <p className="text-xs dark:text-white text-black">
            I&apos;ve received your message and will follow up shortly.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleClick}
          className="flex flex-col items-center gap-5 text-black dark:bg-dark-1 bg-dark-2 rounded-3xl md:px-8 px-3 py-6 md:w-150 h-auto w-[90%] border-2 dark:border-black"
        >
          <input
            type="text"
            name="username"
            id="username"
            placeholder="Name"
            className={`rounded-lg p-2 bg-[#ffffff58] placeholder:text-black w-full border-2 ${
              errors.username
                ? "border border-red-700 placeholder:text-red-500"
                : "dark:border-black"
            }`}
          />
          {errors.username && (
            <p className="px-4 text-sm dark:text-red-500 text-red-700">
              {errors.username}
            </p>
          )}
          <input
            type="tel"
            pattern="[0-9]{10}"
            name="number"
            id="number"
            minLength={10}
            maxLength={10}
            placeholder="Mobile (optional)"
            className="rounded-lg p-2 bg-[#ffffff58] placeholder:text-black w-full border-2 dark:border-black"
          />
          <input
            type="email"
            name="email"
            id="email"
            className={`rounded-lg p-2 bg-[#ffffff58] placeholder:text-black w-full border-2 ${
              errors.email
                ? "border border-red-700 placeholder:text-red-500"
                : "dark:border-black"
            }`}
            placeholder="Email"
          />
          {errors.email && (
            <p className="px-4 text-sm dark:text-red-500 text-red-700">
              {errors.email}
            </p>
          )}
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <textarea
            name="message"
            id="message"
            maxLength={1000}
            placeholder="Message"
            className={`rounded-lg min-h-25 p-2 bg-[#ffffff58] resize-none placeholder:text-black w-full border-2 ${
              errors.message
                ? "border border-red-700 placeholder:text-red-500"
                : "dark:border-black"
            }`}
          />
          {errors.message && (
            <p className="px-4 text-sm dark:text-red-500 text-red-700">
              {errors.message}
            </p>
          )}
          {!clicked ? (
            <button
              type="submit"
              className="text-white font-normal content-center bg-dark-0 w-20 rounded-full p-2"
            >
              Submit
            </button>
          ) : (
            <Image
              src="/loading-circle.svg"
              alt="Loading..."
              width={50}
              height={50}
            />
          )}
        </form>
      )}
    </section>
  );
};

export default ContactForm;
