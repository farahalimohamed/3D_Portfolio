import GlowCard from "../components/GlowCard";
import TitleHeader from "../components/TitleHeader";
import { eduCards } from "../constants";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const EducationSection = () => {
      useGSAP(() => {
        gsap.utils.toArray("#education .timeline-card").forEach((card) => {
          gsap.from(card, {
            xPercent: -100,
            opacity: 0,
            transformOrigin: "left left",
            duration: 1,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
            },
          });
        });

        gsap.to("#education .timeline", {
          transformOrigin: "bottom bottom",
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: ".timeline",
            start: "top center",
            end: "70% center",
            onUpdate: (self) => {
              gsap.to("#education .timeline", {
                scaleY: 1 - self.progress,
              });
            },
          },
        });

        gsap.utils.toArray("#education .expText").forEach((text) => {
          gsap.from(text, {
            opacity: 0,
            xPercent: 0,
            duration: 1,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: text,
              start: "top 60%",
            },
          });
        });
      }, []);
  return (
    <section
      id="education"
      className="flex-center md:mt-40 mt-20 section-padding xl:px-0"
    >
      <div className="w-full h-full md:px-20 px-5">
        <TitleHeader
          title="Education & Training"
          sub="🎓 Academic Background"
        />
        <div className="mt-32 relative">
          <div className="relative z-50 xl:space-y-32 space-y-10">
            {eduCards.map((card, index) => (
              <div key={card.title} className="exp-card-wrapper">
                <div className="xl:w-2/6">
                  <GlowCard card={card} index={index}></GlowCard>
                </div>
                <div className="xl:w-4/6 ">
                  <div className="flex items-start">
                    <div className="timeline-wrapper">
                      <div className="timeline" />
                      <div className="gradient-line w-1 h-full" />
                    </div>
                    <div className="expText flex xl:gap-20 md:gap-10 gap-5 relative z-20">
                      <div className="timeline-logo">
                        <img
                          className="rounded-full size-12"
                          src={card.logoPath}
                          alt="logo"
                        />
                      </div>
                      <div>
                        <h1 className="font-semibold text-3xl">{card.title}</h1>
                        <p className="my-2 text-white-70">
                          {card.company} • {card.educationType}
                        </p>
                        <p className="my-5 text-white-50">🗓️ {card.date}</p>
                        <p className="text-[#839CB5] italic">
                          Key Achievements
                        </p>
                        <ul className="list-disc ms-5 mt-5 flex flex-col gap-5 text-white-50">
                          {card.details.map((detail, index) => (
                            <li key={index} className="text-lg">
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
