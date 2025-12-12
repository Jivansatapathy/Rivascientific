"use client";

interface MissionVisionCard {
  icon: React.ReactNode;
  tag: string;
  title: string;
  description: string;
}

interface MissionVisionSectionProps {
  tag: string;
  title: string;
  subtitle: string;
  cards: MissionVisionCard[];
}

export default function MissionVisionSection({
  tag,
  title,
  subtitle,
  cards,
}: MissionVisionSectionProps) {
  return (
    <section className="mission-vision-section">
      <div className="container">
        {/* Header */}
        <div className="mission-vision-header">
          <span className="mission-vision-tag">{tag}</span>
          <h2 className="mission-vision-title">{title}</h2>
          <p className="mission-vision-subtitle">{subtitle}</p>
        </div>

        {/* Main Content Grid - Three Column Layout */}
        <div className="mission-vision-grid">
          {cards.map((card, index) => (
            <div key={index} className="mission-vision-card">
              <div className="mission-vision-card-icon">{card.icon}</div>
              <span className="mission-vision-card-tag">{card.tag}</span>
              <h3 className="mission-vision-card-title">{card.title}</h3>
              <p className="mission-vision-card-description">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

