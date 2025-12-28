import './About.css'

const About = () => {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-container">
          <h1 className="about-title">About Us</h1>
          <p className="about-subtitle">
            Discover the world of digital art and NFTs
          </p>
        </div>
      </section>

      <section className="about-content">
        <div className="about-container">
          <div className="about-section">
            <h2 className="section-title">Our Mission</h2>
            <p className="section-text">
              We are dedicated to creating a premier platform for discovering, collecting, and trading 
              rare digital art and NFTs. Our mission is to connect artists, collectors, and enthusiasts 
              in a vibrant, innovative marketplace that celebrates creativity and digital innovation.
            </p>
          </div>

          <div className="about-section">
            <h2 className="section-title">What We Offer</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🎨</div>
                <h3 className="feature-title">Curated Collections</h3>
                <p className="feature-text">
                  Explore handpicked artworks from talented artists around the world
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">⚡</div>
                <h3 className="feature-title">Live Auctions</h3>
                <p className="feature-text">
                  Participate in exciting real-time auctions for exclusive NFTs
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">👥</div>
                <h3 className="feature-title">Community</h3>
                <p className="feature-text">
                  Join a thriving community of artists, collectors, and enthusiasts
                </p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2 className="section-title">Our Story</h2>
            <p className="section-text">
              Founded with a passion for digital art and blockchain technology, we set out to build 
              a platform that makes NFTs accessible to everyone. We believe in the power of digital 
              creativity and the transformative potential of blockchain technology in the art world.
            </p>
            <p className="section-text">
              Today, we're proud to host thousands of artworks, support hundreds of artists, and 
              serve a growing community of collectors who share our vision for the future of art.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default About


