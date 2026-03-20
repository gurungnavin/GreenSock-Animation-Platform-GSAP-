import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { use } from "react";

const GsapFrom = () => {
  useGSAP(() => {
    gsap.from("#green-box", {
      x: 250,
      rotation: 360,
      borderRadius: "100%",
      duration: 2,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true,
    });
  });

  useGSAP(() => {
    gsap.from("#blue-text", {
     opacity: 0,
     y:400,
     duration: 3,
     repeat: -1,
     yoyo:  true, // Enable yoyo to reverse the animation on each repeat
     ease: "elastic.out(1, 0.5)", // Elastic easing for a bouncy effect 1 is the amplitude and 0.5 is the period
     delay: 0.1,
    })
  })

  return (
    <main>
      <h3 className="text-white mb-3 font-bold cursor-pointer" onClick={() => window.history.back()}>
        ← Back
      </h3>
      <h1>GsapFrom</h1>

      <p className="mt-5 text-gray-500">
        The <code>gsap.from()</code> method is used to animate elements from a
        new state to their current state.
      </p>

      <p className="mt-5 text-gray-500">
        The <code>gsap.from()</code> method is similar to the{" "}
        <code>gsap.to()</code> method, but the difference is that the{" "}
        <code>gsap.from()</code> method animates elements from a new state to
        their current state, while the <code>gsap.to()</code> method animates
        elements from their current state to a new state.
      </p>

      <p className="mt-5 text-gray-500">
        Read more about the{" "}
        <a
          href="https://greensock.com/docs/v3/GSAP/gsap.from()"
          target="_blank"
          rel="noreferrer noopener nofollow"
        >
          gsap.from()
        </a>{" "}
        method.
      </p>

      <div className="mt-20">
        <div id="green-box" className="w-20 h-20 bg-green-500 rounded-lg" />
        <h2 id="blue-text" className="text-2xl font-bold text-blue-400 mt-20">Hello, World!, GSapFrom Method.</h2>
      </div>
    </main>
  );
};

export default GsapFrom;
