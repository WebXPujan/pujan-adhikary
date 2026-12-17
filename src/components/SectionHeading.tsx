import './SectionHeading.css';

type Props = {
  title: string;
  description: string;
  level?: 'h1' | 'h2';
  className?: string;
  descriptionColor?: string;
  accentColor?: string;
};

export default function SectionHeading({ title, description, level: Heading = 'h2', className = '', descriptionColor, accentColor }: Props) {
  return (
    <header className={`section-heading ${className}`}>
      <Heading className="font-playfair">{title}<span style={{ color: accentColor }} aria-hidden="true">.</span></Heading>
      <p className="section-heading__description" style={{ color: descriptionColor }}>{description}</p>
    </header>
  );
}
