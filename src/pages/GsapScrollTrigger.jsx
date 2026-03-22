import gsap from "gsap";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const GsapScrollTrigger = () => {
  const scrollRef = useRef(); // useRef allows us to reference the DOM element that we want to animate.

  useGSAP(() => {
    const boxes = gsap.utils.toArray(scrollRef.current.children); // gsap.utils.selector allows us to select the elements that we want to animate.
    console.log("boxes:", boxes);


    boxes.forEach((box, index) => {
      gsap.to(box, {
        scrollTrigger: {
          trigger: box, // the element that triggers the animation
          start: "top 80%", // when the top of the trigger hits 80% of the viewport height
          end: "top 30%", // when the top of the trigger hits 30% of the viewport height
          scrub: true, // smooth scrubbing, takes 1 second to "catch up" to the scrollbar
          markers: true, // show markers for start and end points
        },

        x: 900, // move the box up by 200 pixels
        rotation: 360, // rotate the box 360 degrees
        duration: 1, // animation duration of 1 second
        borderRadius: "50%", // animate the border radius to 50%
        ease: "power1.inOut", // easing function for the animation
      });
      console.log(`box ${index}:`, box);
    });
  }, [scrollRef]);




  return (
    <main>
      <h3 className="text-white mb-3 font-bold cursor-pointer" onClick={() => window.history.back()}>
        ← Back
      </h3>
      <h1>GsapScrollTrigger</h1>

      <p className="mt-5 text-gray-500">
        Gsap Scroll Trigger is a plugin that allows you to create animations
        that are triggered by the scroll position of the page.
      </p>

      <p className="mt-5 text-gray-500">
        With ScrollTrigger, you can define various actions to be triggered at
        specific scroll points, such as starting or ending an animation,
        scrubbing through animations as the user scrolls, pinning elements to
        the screen, and more.{" "}
      </p>

      <p className="mt-5 text-gray-500">
        Read more about the{" "}
        <a
          href="https://gsap.com/docs/v3/Plugins/ScrollTrigger/"
          target="_blank"
          rel="noreferrer noopener nofollow"
        >
          gsap scroll trigger
        </a>{" "}
        method.
      </p>

      <div className="w-full h-[70vh] flex justify-center items-center flex-col">
        <p className="text-center text-gray-500">
          Scroll down to see the animation
        </p>

        <svg
          className="animate-bounce mt-5"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="blue"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5" />
          <path d="M5 12l7 7 7-7" />
        </svg>
      </div>

      <div className="mt-20 w-full h-screen" ref={scrollRef}>
        <div
          id="scroll-pink"
          className="scroll-box w-20 h-20 rounded-lg bg-pink-500 mb-2"
        />
        <div
          id="scroll-orange"
          className="scroll-box w-20 h-20 rounded-lg bg-orange-500 mb-2"
        />
        <div
          id="scroll-green"
          className="scroll-box w-20 h-20 rounded-lg bg-green-500 mb-2"
        />
      </div>
    </main>
  );
};

export default GsapScrollTrigger;
