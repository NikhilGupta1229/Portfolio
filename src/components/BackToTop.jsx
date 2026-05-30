import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

function BackToTop() {

 const [show, setShow] =
 useState(false);

 useEffect(() => {

  const handleScroll = () => {
    setShow(window.scrollY > 400);
  };

  window.addEventListener(
    "scroll",
    handleScroll
  );

 }, []);

 return (
  <>
   {show && (

    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        })
      }
      className="
      fixed
      bottom-24
      right-6
      bg-blue-600
      p-4
      rounded-full
      "
    >
      <FaArrowUp />
    </button>

   )}
  </>
 );
}

export default BackToTop;