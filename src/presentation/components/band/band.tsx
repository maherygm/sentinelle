import React, { useEffect, useRef } from "react";
import gsap from "gsap";

// Style importation
import "./band.scss";
import { ScrollTrigger } from "gsap/all";

function Band() {
  const animateRef = useRef();

  gsap.registerPlugin(ScrollTrigger);
  useEffect(() => {
    const bannerAnimate = gsap.context(() => {
      gsap.to(".marquee", {
        opacity: 1,
        delay: 3,
      });
      const timeline = gsap.timeline();
      timeline.to(".marquee-wrapper", {
        x: -5000,
        ease: "sine.inOut",
        duration: 1,
      });
      ScrollTrigger.create({
        animation: timeline,
        scrub: 3,
        start: "top center",
      });
    });
  }, animateRef);

  return (
    <div className="marquee" ref={animateRef}>
      <h3>
        <div className="marquee-wrapper">
          <div className="marquee-title">
            / Surveillez <span className="text-stroke-black">Prévenez</span>
            &amp;  Sauvez des vies.
            <span className="text-stroke-black">" protégez  </span> / votre communauté.
          </div>
          <div className="marquee-title">
            / Surveillez <span className="text-stroke-black">Prévenez</span>
            &amp;  Sauvez des vies.
            <span className="text-stroke-black">" protégez  </span> / votre communauté.
          </div>
          <div className="marquee-title">
            / Surveillez <span className="text-stroke-black">Prévenez</span>
            &amp;  Sauvez des vies.
            <span className="text-stroke-black">" protégez  </span> / votre communauté.
          </div>
        </div>
      </h3>
    </div>
  );
}

export default Band;
