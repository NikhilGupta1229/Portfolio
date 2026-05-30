import { FaWhatsapp } from "react-icons/fa";

function FloatingWhatsapp() {
  return (
    <a
      href="https://wa.me/916396606314"
      target="_blank"
      rel="noreferrer"
      className="
      fixed
      bottom-6
      right-6
      bg-green-500
      p-4
      rounded-full
      text-white
      text-3xl
      shadow-2xl
      z-50
      "
    >
      <FaWhatsapp />
    </a>
  );
}

export default FloatingWhatsapp;