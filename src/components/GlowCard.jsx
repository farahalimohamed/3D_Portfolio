import { useRef } from "react";

const GlowCard = ({ card, children, index }) => {
  const cardRefs = useRef([]);
  const handleMouseMove = (index) => (e) => {
    const card = cardRefs.current[index];
    if (!card) return;
    // Get the mouse position relative to the card
    const rect = card.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;

    // calc the angle from the center of the card
    let angle = Math.atan2(mouseY, mouseX) * (180 / Math.PI);

    angle = (angle + 360) % 360;

    card.style.setProperty("--start", angle + 60);
  };
  return (
    <div
      ref={(el) => (cardRefs.current[index] = el)}
      onMouseMove={handleMouseMove(index)}
      className="card card-border timeline-card rounded-xl p-10"
    >
      <div className="glow" />
      <div className="mb-5">
        <div className="flex items-center gap-3 mb-2">
          <img
            src={card.logoPath}
            alt={card.company}
            className="size-8 rounded-full"
          />
          <div>
            <h3 className="font-bold text-lg">{card.company}</h3>
            <p className="text-white-50 text-sm">
              {card.employmentType || card.educationType}
            </p>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};

export default GlowCard;
