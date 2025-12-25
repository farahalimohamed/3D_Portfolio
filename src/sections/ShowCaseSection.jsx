import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TitleHeader from "../components/TitleHeader";

gsap.registerPlugin(ScrollTrigger);

const ShowCaseSection = () => {
  const sectionRef = useRef(null);
  const project1Ref = useRef(null);
  const project2Ref = useRef(null);
  const project3Ref = useRef(null);

  
  useGSAP(() => {
    const projects = [
      project1Ref.current,
      project2Ref.current,
      project3Ref.current,
    ];
    projects.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.5,
      }
    );
  }, []);
  return (
    <section ref={sectionRef} id="work" className="app-showcase">
      <div className="w-full h-full md:px-20 px-5">
        <TitleHeader
          title="Project Showcase"
          sub="🚀 Highlighting my technical capabilities"
        />

        <div className="w-full mt-32">
          <div className="showcaselayout">
            {/* LEFT */}
            <div className="first-project-wrapper" ref={project1Ref}>
              <div className="image-wrapper">
                <img src="/images/chatty.jpg" alt="project 1" />
              </div>
              <div className="text-content">
                <h2>Chatty Real time Website</h2>
                <p className="text-white-50 md:text-xl">
                  Real-time chat application using MERN stack with Socket.io for
                  instant messaging and user authentication.
                </p>
              </div>
            </div>
            {/* RIGHT */}
            <div className="project-list-wrapper overflow-hidden">
              <div className="project" ref={project2Ref}>
                <div className="image-wrapper bg-[#ffefdb]">
                  <img src="/images/Gaming Project.png" alt="project 2" />
                </div>
                <h2>Animated Gaming Website</h2>
              </div>
              <div className="project" ref={project3Ref}>
                <div className="image-wrapper bg-[#f7e7ff]">
                  <img src="/images/Route Project.png" alt="project 3" />
                </div>
                <h2>FreshMarket Website</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowCaseSection;
