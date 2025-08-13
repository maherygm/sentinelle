import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./style.scss";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);


import imgCard1 from '@/presentation/assets/image/illustrations/imgCard1.jpg'
import imgCard2 from '@/presentation/assets/image/illustrations/imgCard2.jpg'
import imgCard3 from '@/presentation/assets/image/illustrations/imgCard4.jpg'
import imgCard4 from '@/presentation/assets/image/illustrations/imgCard5.jpg'

export function HorizontalPin() {
    const wrapper = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const cards = [
            { id: "#card-1", endTranslateX: -2000, rotate: 45 },
            { id: "#card-2", endTranslateX: -1000, rotate: -30 },
            { id: "#card-3", endTranslateX: -2000, rotate: 45 },
            { id: "#card-4", endTranslateX: -1500, rotate: -30 },
        ];

        if (wrapper.current) {
            let ctx = gsap.context(() => {
                ScrollTrigger.create({
                    trigger: wrapper.current,
                    start: "top top",
                    end: "+=900vh",
                    scrub: 1,
                    pin: true,
                    onUpdate: (self) => {
                        gsap.to(wrapper.current, {
                            x: `${-350 * self.progress}vw`,
                            duration: 1,
                            ease: "power3.out",
                        });
                    },
                });

                cards.forEach((card) => {
                    ScrollTrigger.create({
                        trigger: card.id,
                        start: "top top",
                        end: "+500vh",
                        scrub: 1,
                        onUpdate: (self) => {
                            gsap.to(card.id, {
                                x: `${card.endTranslateX * self.progress}px`,
                                rotate: `${card.rotate * self.progress * 2}`,
                                duration: 0.5,
                                ease: "power3.out",
                            });
                        },
                    });
                });
            });
            return () => ctx.revert();
        }
    }, []);

    return (
        <div className="container">
            {/* <nav>
                <a href="#">RK</a>
            </nav> */}
            <section className="wrapper-404" ref={wrapper}>
                <h1 className="text-slate-800">Sentinel</h1>
                <div className="card p-5 bg-white backdrop-blur-sm bg-opacity-25  shadow-2xl" id="card-1">
                    <span className="text-[20px] font-bold">Un défi majeur pour la santé publique</span>
                    <p>Les épidémies représentent une menace constante pour les populations et les systèmes de santé. Une propagation rapide, un manque de données précises et une coordination inefficace peuvent aggraver la situation. Comment anticiper et mieux gérer ces crises sanitaires pour minimiser leur impact ?</p>
                </div>
                <div className="card shadow-2xl" id="card-2">
                    <img src={imgCard2} alt="Card 2" />
                </div>
                <div className="card shadow-2xl" id="card-3">
                    <img src={imgCard3} alt="Card 3" />
                </div>
                <div className="card shadow-2xl" id="card-4">
                    <img src={imgCard4} alt="Card 4" />
                </div>
            </section>
            {/* <section className="outro">
                <h1>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sequi molestias ipsum quaerat voluptatibus
                    itaque exercitationem, autem incidunt porro expedita doloribus iste inventore culpa sed quo ducimus
                    debitis quia ab et corporis possimus repudiandae, dolores iusto! Tempora ducimus et eligendi minus?
                </h1>
            </section> */}
        </div>
    );
}
