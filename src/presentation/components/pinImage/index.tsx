import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./style.scss";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function PinImage() {
    const footer = useRef<HTMLElement | null>(null);
    const lastCard = useRef<HTMLElement | null>(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            if (footer.current && lastCard.current) {
                const pinnedSections = Array.from(document.querySelectorAll<HTMLElement>(".pinned"));
                pinnedSections.forEach((section, index, sections) => {
                    let nextSection = sections[index + 1] || lastCard.current;
                    if (!nextSection) return;

                    gsap.to(section, {
                        scrollTrigger: {
                            trigger: section,
                            start: "top top",
                            end: index === sections.length - 1
                                ? `+=${lastCard.current?.offsetHeight ? lastCard.current.offsetHeight / 2 : 0}`
                                : footer.current?.offsetTop ? footer.current.offsetTop - window.innerHeight : 0,
                            pin: true,
                            pinSpacing: false,
                            scrub: 1,
                        },
                    });
                });
            }
        });

        return () => ctx.revert();
    }, []);

    const dataCard = [
        {
            type: "pinned",
            image: "/images/1.png",
        },
        {
            type: "pinned",
            image: "/images/2.png",
        },
        {
            type: "scroll",
            image: "/images/1.png",
        },
    ];

    return (
        <div className="ss">
            {dataCard.map((data, index) => (
                <section 
                    className={"card " + data.type} 
                    ref={data.type === "scroll" ? lastCard : null} 
                    key={index}
                >
                    <div className="img">
                        <img src={data.image} alt="" />
                    </div>
                </section>
            ))}
        </div>
    );
}
