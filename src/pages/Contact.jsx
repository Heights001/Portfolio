import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import SocialIcons from "../components/SocialIcons";
import { links } from "../data/links";

const inputClass =
  "w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500";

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
    <section id="contact" className="p-6 max-w-7xl mx-auto bg-gray-100 mt-10 rounded-lg">
      <div className="flex items-center mb-6">
        <div className="h-12 w-2 bg-green-500"></div>
        <h2 className="font-bold text-2xl sm:text-4xl ml-5">Contact Me</h2>
      </div>

      <p className="text-gray-700 max-w-2xl mb-10">
        I'm looking for an entry-level Software Engineer role and I'm open to
        collaborations. Send a message and I'll get back to you as soon as I can.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <form
          ref={form}
          onSubmit={sendEmail}
          className="bg-white p-6 rounded-lg shadow space-y-4"
        >
          <label className="block">
            <span className="sr-only">Your name</span>
            <input type="text" name="user_name" placeholder="Your Name" required className={inputClass} />
          </label>

          <label className="block">
            <span className="sr-only">Your email</span>
            <input type="email" name="user_email" placeholder="Your Email" required className={inputClass} />
          </label>

          <label className="block">
            <span className="sr-only">Your message</span>
            <textarea name="message" rows="5" placeholder="Your Message" required className={inputClass}></textarea>
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="bg-green-700 text-white px-6 py-2 rounded font-semibold hover:bg-green-800 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "sending" ? "Sending…" : "Send Message"}
          </button>

          <p aria-live="polite" className="text-sm min-h-5">
            {status === "sent" && (
              <span className="text-green-700">Thanks! Your message was sent.</span>
            )}
            {status === "error" && (
              <span className="text-red-600">
                Something went wrong. Please try again or email me directly.
              </span>
            )}
          </p>
        </form>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-800">Email</h3>
            <a href={`mailto:${links.email}`} className="text-green-700 hover:underline break-all">
              {links.email}
            </a>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Location</h3>
            <p className="text-gray-700">Accra, Ghana</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Elsewhere</h3>
            <SocialIcons linkClassName="text-gray-600 hover:text-green-700" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
