import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const GsapText = () => {
  useGSAP(() => {
    gsap.to("#text", {
      ease: "power1.inOut",
      opacity: 1,
      y: 0,
    });

    gsap.fromTo(
      ".para",
      {
        opacity: 0,
        y: 20,
      },
      {
        ease: "power1.inOut",
        opacity: 1,
        y: 0,
        delay: 1,
        stagger: 0.1,
      }
    );
  });

  return (
    <main>
      <h3 className="text-white mb-3 font-bold cursor-pointer" onClick={() => window.history.back()}>
        ← Back
      </h3>
      <h1 id="text" className="opacity-0 translate-y-10">
        GsapText
      </h1>

      <p className="mt-5 text-gray-500 para">
        We can use same method like <code>gsap.to()</code>,{" "}
        <code>gsap.from()</code>, <code>gsap.fromTo()</code> and{" "}
        <code>gsap.timeline()</code> to animate text.
      </p>

      <p className="mt-5 text-gray-500 para">
        Using these methods we can achieve various text animations and effects
        like fade in, fade out, slide in, slide out, and many more.
      </p>

      <p className="mt-5 text-gray-500 para">
        For more advanced text animations and effects, you can explore the GSAP
        TextPlugin or other third-party libraries that specialize in text
        animations.
      </p>

      <p className="mt-5 text-gray-500 para">
        Read more about the{" "}
        <a
          href="https://greensock.com/docs/v3/Plugins/TextPlugin"
          target="_blank"
          rel="noreferrer noopener nofollow"
        >
          TextPlugin
        </a>{" "}
        plugin.
      </p>

      <div id="text" className="opacity-0 translate-y-10 mt-6">
          <h1>Gurung Navin</h1>
          <p className="mt-5 text-white para">
            I am a passionate web developer with expertise in JavaScript, React, and GSAP. I enjoy creating interactive and engaging web experiences using these technologies.
          </p>
      </div>
    </main>
  );
};

export default GsapText;
