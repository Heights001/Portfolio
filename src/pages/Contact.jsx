import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Section from "../components/Section";
import SocialIcons from "../components/SocialIcons";
import { links } from "../data/links";

const inputClass =
  "mt-1 block w-full rounded-md border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900";

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.sendForm(
        "service_yfhlfd8",
        "template_7twxepd",
        form.current,
        "U5Rg5W0h2xZKYPAsu"
      );
      setStatus("sent");
      form.current.reset();
    } catch (error) {
      console.error(error?.text ?? error);
      // Keep the user's message in the form so they can retry.
      setStatus("error");
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Get in touch"
      intro="I'm looking for an entry-level software engineering role, and I'm happy to talk about any of these projects. Send a message and I'll reply as soon as I can."
      className="bg-stone-50 border-t border-gray-200"
    >
      <div className="grid gap-12 md:grid-cols-5">
        <form ref={form} onSubmit={sendEmail} className="md:col-span-3 space-y-5">
          <label className="block">
            <span className="text-sm font-medium text-gray-800">Name</span>
            <input type="text" name="user_name" autoComplete="name" required className={inputClass} />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-800">Email</span>
            <input type="email" name="user_email" autoComplete="email" required className={inputClass} />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-800">Message</span>
            <textarea name="message" rows="5" required className={inputClass}></textarea>
          </label>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-md bg-gray-900 px-5 py-3 font-semibold text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>

            <p aria-live="polite" className="text-sm">
              {status === "sent" && <span className="text-emerald-800">Thanks, your message was sent.</span>}
              {status === "error" && (
                <span className="text-red-700">Something went wrong. Please try again or email me directly.</span>
              )}
            </p>
          </div>
        </form>

        <dl className="md:col-span-2 space-y-6">
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wider text-gray-500">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${links.email}`} className="break-all text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900">
                {links.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wider text-gray-500">Location</dt>
            <dd className="mt-1 text-gray-900">Accra, Ghana</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wider text-gray-500">Elsewhere</dt>
            <dd className="mt-2">
              <SocialIcons linkClassName="text-gray-500 hover:text-gray-900" />
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}

export default Contact;
