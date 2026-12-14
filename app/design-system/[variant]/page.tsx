"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

const systems = {
  "1": { name:"Royal Heritage", link:"/variant-1", concept:"Traditional Indian bridal luxury", inspiration:"Palace symmetry, warm ivory, antique gold", colors:[["Ivory","#FFF9F0"],["Secondary","#F5E8D3"],["Maroon","#7A1F35"],["Antique Gold","#B89550"],["Text","#38291F"]], fonts:["Cormorant Garamond","Lato","Montserrat"] },
  "2": { name:"Modern Minimal Luxury", link:"/variant-2", concept:"Editorial international jewellery e-commerce", inspiration:"Fashion magazines, negative space, emerald green", colors:[["White","#FFFFFF"],["Sage","#EDF4EF"],["Emerald","#17594A"],["Champagne","#C5A572"],["Text","#292929"]], fonts:["Bodoni Moda","Inter","Inter"] },
  "3": { name:"Pastel Garden Luxury", link:"/variant-3", concept:"Botanical Indian wedding jewellery", inspiration:"Gardens, spring flowers, soft light", colors:[["Porcelain","#FFFCF7"],["Pistachio","#E4EBD8"],["Butter","#FFF1C9"],["Apricot","#F8DECA"],["Olive","#526344"]], fonts:["Playfair Display","DM Sans","Allura"] }
};

export default function DesignSystemPage() {
  const params = useParams();
  const variant = String(params.variant || "1");
  const system = systems[variant as keyof typeof systems] || systems["1"];
  return (
    <main className="selection-page system-page">
      <header className="selection-header"><Link href="/">Dulhan Jewels</Link><Link href={system.link}>Open Landing Page →</Link></header>
      <section className="selection-intro"><span>Design system 0{variant}</span><h1>{system.name}</h1><p>{system.concept}</p></section>
      <section className="system-content">
        <article><span>Design inspiration</span><h2>{system.inspiration}</h2></article>
        <article><h2>Colour palette</h2><div className="system-swatches">{system.colors.map(([name,color]) => <button key={color} onClick={() => navigator.clipboard.writeText(color)} title={`Copy ${color}`}><i style={{background:color}}/><strong>{name}</strong><code>{color}</code></button>)}</div></article>
        <article><h2>Typography</h2><div className="type-specimen"><b>{system.fonts[0]}</b><span>H1 / 68–80px / 0.95 line height</span><p style={{fontFamily:system.fonts[1]}}>DM Sans, Lato or Inter style body text for clear, elegant reading.</p></div></article>
        <article><h2>Type scale</h2><div className="type-scale"><h1>H1 Display</h1><h2>H2 Section</h2><h3>H3 Product</h3><p>Paragraph / 16–17px</p></div></article>
        <article><h2>Components</h2><div className="component-row"><button className="sample-primary">Primary button</button><button className="sample-secondary">Secondary button</button><button disabled>Disabled</button><input aria-label="Sample input" placeholder="Search jewellery" /></div></article>
        <article><h2>Spacing and grid</h2><div className="grid-demo"><span/><span/><span/><span/><span/><span/></div><p>12-column desktop · 8-column tablet · 4-column mobile</p></article>
        <article><h2>Photography direction</h2><div className="photo-grid"><div/><div/><div/></div><p>Use licensed or original jewellery photography. Keep warm natural light, clear product detail and culturally appropriate bridal styling.</p></article>
        <article><h2>Motion and accessibility</h2><div className="motion-demo"><span>Replay animation</span></div><ul><li>600–1200ms entrance; ease-out / custom cubic-bezier</li><li>Visible keyboard focus; WCAG AA contrast</li><li>Semantic controls and reduced-motion support</li></ul></article>
      </section>
    </main>
  );
}
