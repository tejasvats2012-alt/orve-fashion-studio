 "use client";

import { useState } from "react";

const garments = ["T-shirt", "Hoodie", "Jeans", "Jersey", "Three-piece suit"];
const styles = ["Editorial", "Streetwear", "Minimal", "Vintage", "Avant-garde", "Anime-inspired"];
const colors = ["Midnight navy", "Ivory", "Charcoal", "Dusty blue", "Wine", "Custom"];

export default function Home() {
  const [view, setView] = useState<"home" | "studio">("home");
  const [garment, setGarment] = useState("Hoodie");
  const [style, setStyle] = useState("Editorial");
  const [color, setColor] = useState("Midnight navy");
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function generate() {
    if (prompt.trim().length < 8) {
      setMessage("Add a little more detail to your idea first.");
      return;
    }
    setBusy(true);
    setMessage("");
    setImage("");
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, garment, style, color })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Generation failed.");
      setImage(data.image);
      setMessage("Your concept is ready. Refine the prompt and create another variation.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <nav className="nav">
        <button className="brand" onClick={() => setView("home")} aria-label="ORVÉ home">
          <span className="orbit">✳</span><span>ORVÉ</span>
        </button>
        <div className="navlinks"><a href="#collections">Collections</a><a href="#how">How it works</a><a href="#about">About</a></div>
        <button className="navcta" onClick={() => setView("studio")}>Open studio <span>↗</span></button>
      </nav>

      {view === "home" ? (
        <>
          <section className="hero">
            <div className="hero-copy">
              <p className="eyebrow">THE CREATIVE FASHION STUDIO</p>
              <h1>Your imagination,<br/><i>in form.</i></h1>
              <p className="intro">A new way to bring the ideas in your head into the world of fashion. Imagine it. Shape it. Make it yours.</p>
              <div className="hero-actions"><button className="primary" onClick={() => setView("studio")}>Start creating <span>↗</span></button><a className="textlink" href="#how">Discover ORVÉ ↓</a></div>
              <div className="hero-note"><span className="dot"/> MADE FOR THE NEXT GENERATION OF CREATORS</div>
            </div>
            <div className="hero-art">
              <div className="art-label">ORVÉ / FORM STUDY 001</div>
              <div className="fashion-shape"><div className="shape-neck"/><div className="shape-mark">O<br/>R</div><div className="shape-line"/></div>
              <div className="art-caption"><span>01 — THE FORM</span><span>CONCEPT / 2026</span></div>
            </div>
          </section>

          <section className="ticker"><span>IDEAS INTO FORM</span><b>✳</b><span>DESIGN WITHOUT BOUNDARIES</span><b>✳</b><span>MADE TO BE IMAGINED</span></section>

          <section id="collections" className="section">
            <div className="section-head"><div><p className="eyebrow">A CANVAS WITHOUT LIMITS</p><h2>Every form.<br/><i>Your vision.</i></h2></div><p className="section-desc">From everyday essentials to considered statement pieces, start with the garment and make it your own.</p></div>
            <div className="category-grid">
              {["T-shirts","Hoodies","Denim","Jerseys","Tailoring"].map((name, i) => <button className={`category c${i}`} key={name} onClick={() => {setGarment(["T-shirt","Hoodie","Jeans","Jersey","Three-piece suit"][i]);setView("studio");}}>
                <span className="cat-no">0{i+1}</span><span className="cat-symbol">{["Ｔ","▱","〰","Ｖ","Ⅱ"][i]}</span><span className="cat-name">{name}</span><span className="cat-arrow">↗</span>
              </button>)}
            </div>
          </section>

          <section id="how" className="how">
            <p className="eyebrow">FROM THOUGHT TO THREAD</p><h2>Creation starts<br/><i>with an idea.</i></h2>
            <div className="steps"><div><span>01</span><h3>Imagine</h3><p>Describe the piece you want to see. Start with a feeling, a detail, or a fully formed concept.</p></div><div><span>02</span><h3>Explore</h3><p>Choose a garment, shape, colour direction and creative style.</p></div><div><span>03</span><h3>Bring it to form</h3><p>Generate a visual concept, review it and keep refining your direction.</p></div></div>
            <button className="primary" onClick={() => setView("studio")}>Enter the studio ↗</button>
          </section>

          <section id="about" className="about"><p className="eyebrow">A SPACE FOR IDEAS</p><h2>Not just what you wear.<br/><i>What you imagine.</i></h2><p>ORVÉ is being built for independent creators and emerging fashion labels who want more freedom to explore their ideas.</p></section>
        </>
      ) : (
        <section className="studio">
          <div className="studio-top"><div><p className="eyebrow">ORVÉ / CREATIVE WORKSPACE</p><h1>Design <i>studio.</i></h1><p className="studio-sub">Shape an idea into a visual fashion concept.</p></div><button className="back" onClick={() => setView("home")}>← Back to home</button></div>
          <div className="studio-grid">
            <div className="controls">
              <label className="field-label">01 / CHOOSE YOUR GARMENT</label>
              <div className="pills">{garments.map(g => <button key={g} className={garment===g?"selected":""} onClick={()=>setGarment(g)}>{g}</button>)}</div>
              <label className="field-label">02 / CREATIVE DIRECTION</label>
              <div className="pills">{styles.map(s => <button key={s} className={style===s?"selected":""} onClick={()=>setStyle(s)}>{s}</button>)}</div>
              <label className="field-label">03 / COLOUR DIRECTION</label>
              <div className="pills">{colors.map(c => <button key={c} className={color===c?"selected":""} onClick={()=>setColor(c)}>{c}</button>)}</div>
              <label className="field-label" htmlFor="prompt">04 / DESCRIBE YOUR IDEA</label>
              <textarea id="prompt" value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="An oversized hoodie with sculptural silver artwork, subtle embroidery and a clean architectural silhouette..." />
              <p className="hint">Tip: describe the silhouette, fabric, graphic placement, details and mood.</p>
              <button className="generate" onClick={generate} disabled={busy}>{busy ? "Creating your concept…" : "Generate design  ↗"}</button>
              <p className="disclaimer">AI generation requires a configured provider key on the server. Your key is never entered in this page.</p>
              {message && <p className="status" role="status">{message}</p>}
            </div>
            <div className="preview">
              <div className="preview-head"><span>YOUR CANVAS</span><span>ORVÉ / 001</span></div>
              {busy ? <div className="empty"><div className="loader"/><p>Translating your idea into form…</p></div> : image ? <img className="result" src={image} alt="AI-generated fashion concept"/> : <div className="empty"><div className="placeholder-garment">✳</div><h3>Your next idea starts here.</h3><p>Your generated concept will appear in this space.</p></div>}
              <div className="preview-foot"><span>{garment.toUpperCase()} / {style.toUpperCase()}</span><span>{color.toUpperCase()}</span></div>
            </div>
          </div>
        </section>
      )}
      <footer><div className="footer-brand"><span className="orbit">✳</span> ORVÉ</div><p>YOUR IMAGINATION, IN FORM.</p><span>© 2026 ORVÉ — A CREATIVE WORK IN PROGRESS</span></footer>
    </main>
  );
}
