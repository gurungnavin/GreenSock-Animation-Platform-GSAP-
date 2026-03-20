import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const GsapTo = () => {
  useGSAP(() => {
    gsap.to("#blue-box", {
      x: 250,
      rotation: 360,
      borderRadius: "100%",
      duration: 2, // will make the animation last for 2 seconds
      ease: "elastic", // will make the animation bounce at the end
      repeat: -1, // will make the animation repeat indefinitely
      yoyo: true, // will make the animation reverse on every other cycle
    });
  });

  useGSAP(()=> {
    gsap.fromTo("#green-box", {
      x: 0,
      rotation: 360,
      repeat: -1,
      yoyo: true, // will make the animation reverse on every other cycle
      duration: 1, // will make the animation last for 3 seconds
      ease: "elastic",
    }, 
    {
      x: 200,
      rotation: 0,
      borderRadius: "100%",
      backgroundColor: "yellow",
      repeat: -1,
      xPercent: 20, // will move the element 50% of its width to the right
      scaleX: 1.5,
      yoyo: true,
      ease: "power1.inOut",
    }
  )
  })

  return (
    <main>
      <h3 className="text-white mb-3 font-bold cursor-pointer" onClick={() => window.history.back()}>
        ← Back
      </h3>
      <h1>GsapTo</h1>

      <p className="mt-5 text-gray-500">
        The <code>gsap.to()</code> method is used to animate elements from their
        current state to a new state.
      </p>
      <p className="mt-5 text-gray-500">
        The <code>gsap.to()</code> method is similar to the{" "}
        <code>gsap.from()</code> method, but the difference is that the{" "}
        <code>gsap.to()</code> method animates elements from their current state
        to a new state, while the <code>gsap.from()</code> method animates
        elements from a new state to their current state.
      </p>

      <p className="mt-5 text-gray-500">
        Read more about the{" "}
        <a
          href="https://greensock.com/docs/v3/GSAP/gsap.to()"
          target="_blank"
          rel="noreferrer noopener nofollow"
        >
          gsap.to()
        </a>{" "}
        method.
      </p>

      <div className="mt-20">
        <div id="blue-box" className="w-20 h-20 bg-blue-500 rounded-lg" />
      </div>

      <div className="mt-20">
        <div id="green-box" className="w-20 h-20 bg-green-300 rounded-lg">
        </div>
      </div>
    </main>
  );
};

export default GsapTo;
