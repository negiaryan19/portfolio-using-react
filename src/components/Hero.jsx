function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="home">
      <p className="hero-tag">— Available for work</p>
      <h1>Hi, I'm <span>Aryan<br />Negi.</span></h1>
      <p className="hero-desc">
        Full Stack Developer & AI Enthusiast.
        Building intelligent web apps with code, curiosity & relentless hustle.
      </p>
      <div className="hero-btns">
        <button onClick={() => scrollTo('projects')}>View Projects</button>
        <a href="https://github.com/negiaryan19" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </section>
  )
}

export default Hero