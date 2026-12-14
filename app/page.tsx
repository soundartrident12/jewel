import Image from "next/image";
import Link from "next/link";

const variants = [
  { number: 1, name: "Royal Heritage", href: "/variant-1", description: "A symmetrical bridal world shaped by palace symmetry, antique gold and cinematic warmth.", colors: ["#FFF9F0", "#7A1F35", "#B89550"], font: "Cormorant Garamond + Lato", image: "/images/royal-hero.jpg" },
  { number: 2, name: "Modern Minimal Luxury", href: "/variant-2", description: "An editorial, asymmetrical e-commerce experience with emerald confidence and generous space.", colors: ["#FFFFFF", "#17594A", "#C5A572"], font: "Bodoni Moda + Inter", image: "/images/modern-hero.jpg" },
  { number: 3, name: "Pastel Garden Luxury", href: "/variant-3", description: "An organic, romantic garden narrative in soft pistachio, apricot and botanical forms.", colors: ["#FFFCF7", "#526344", "#F8DECA"], font: "Playfair Display + DM Sans", image: "/images/pastel-hero.jpg" }
];

export default function SelectionPage() {
  return (
    <main className="selection-page">
      <header className="selection-header"><Link href="/" aria-label="Dulhan Jewels home"><Image src="/images/dulhan-logo.png" alt="Dulhan Jewels" width={190} height={68} /></Link><span>Design review</span></header>
      <section className="selection-intro"><span>Three distinct perspectives</span><h1>Dulhan Jewels</h1><p>Three complete design systems for one heritage jewellery house.</p></section>
      <section className="variant-grid">
        {variants.map((variant) => (
          <article className="variant-card" key={variant.number}>
            <div className="variant-preview"><Image src={variant.image} alt={`${variant.name} landing page preview`} fill sizes="(max-width: 800px) 100vw, 33vw" /><span>0{variant.number}</span></div>
            <div className="variant-content"><h2>{variant.name}</h2><p>{variant.description}</p><div className="palette">{variant.colors.map((color) => <span key={color} style={{ background: color }} title={color} />)}</div><div className="font-preview">{variant.font}</div><div className="variant-actions"><Link className="button-link" href={variant.href}>View Website</Link><Link className="text-link" href={`/design-system/${variant.number}`}>View Design System</Link></div></div>
          </article>
        ))}
      </section>
    </main>
  );
}
