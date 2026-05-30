import {
 FaGithub,
 FaLinkedin,
 FaWhatsapp
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="
      py-10
      border-t
      border-white/10
      "
    >

      <div
        className="
        max-w-6xl
        mx-auto
        px-6
        text-center
        "
      >

        <h3
          className="
          text-2xl
          font-bold
          mb-4
          "
        >
          Nikhil Gupta
        </h3>

        <div
          className="
          flex
          justify-center
          gap-6
          text-2xl
          mb-4
          "
        >

          <a
            href="https://github.com/NikhilGupta1229"
            target="_blank"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/nikhil-gupta-06b857332/"
            target="_blank"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://wa.me/916396606314"
            target="_blank"
          >
            <FaWhatsapp />
          </a>

        </div>

        <p>
          © 2026 Nikhil Gupta.
          All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;