import {
 useEffect,
 useState
} from "react";

function ScrollProgress() {

 const [scroll, setScroll] =
 useState(0);

 useEffect(() => {

  const update = () => {

   const total =
    document.documentElement
    .scrollHeight -
    window.innerHeight;

   const current =
    (window.scrollY / total)
    * 100;

   setScroll(current);
  };

  window.addEventListener(
   "scroll",
   update
  );

 }, []);

 return (
  <div
   style={{
    width: `${scroll}%`
   }}
   className="
   fixed
   top-0
   left-0
   h-1
   z-[100]
   bg-gradient-to-r
   from-blue-500
   to-purple-500
   "
  />
 );
}

export default ScrollProgress;