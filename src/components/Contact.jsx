import {
  FaPhone,
  FaEnvelope,
  FaWhatsapp
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Contact Me
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <a
            href="tel:+916396606314"
            className="bg-white/5 p-6 rounded-3xl"
          >
            <FaPhone />
            <p>Call Me</p>
          </a>

          <a
            href="mailto:ng4303020@gmail.com"
            className="bg-white/5 p-6 rounded-3xl"
          >
            <FaEnvelope />
            <p>Email Me</p>
          </a>

          <a
            href="https://wa.me/916396606314"
            className="bg-white/5 p-6 rounded-3xl"
          >
            <FaWhatsapp />
            <p>WhatsApp</p>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;