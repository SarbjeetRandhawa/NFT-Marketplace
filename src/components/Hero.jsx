import './Hero.css'
import Stats from './Stats'

const Hero = () => {
  return (
    <section className="hero gradient-background">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Discover Rare Collections Of Art & NFT's
            </h1>
            <p className="hero-subtitle">
              Create, Explore, & Collect Digital Art NFTs
            </p>
            <button className="hero-button">
              EXPLORE
            </button>
            <Stats />
          </div>
          <div className="hero-nft-display">
            {/* Back NFT Card */}
            <div className="nft-card-back">
              <div className="nft-info-panel">
                <img 
                  src="/hero image/img.png" 
                  alt="NFT Artwork Back" 
                  className="nft-artwork-inside"
                />
                <div className="info-header">
                  <div className="profile-section">
                    <img 
                      src="/hero image/Ellipse.png" 
                      alt="Profile Avatar" 
                      className="profile-avatar"
                    />
                    <div className="profile-info">
                      <span className="profile-name">Laura</span>
                      <span className="profile-eth">0.21 Weth</span>
                    </div>
                  </div>
                  <div className="time-section">
                    <span className="time-label">Remaining Time</span>
                    <span className="time-value">18h : 57m : 14s</span>
                  </div>
                </div>
                <div className="info-footer">
                  <div className="bid-section">
                    <span className="bid-label">Current Bid</span>
                    <span className="bid-eth-value">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z"/>
                      </svg>
                      2.8 ETH
                    </span>
                  </div>
                  <button className="place-bid-button">PLACE A BID</button>
                </div>
              </div>
            </div>

            {/* Front NFT Card */}
            <div className="nft-card-front">
              <div className="nft-info-panel">
                <img 
                  src="/hero image/img.png" 
                  alt="NFT Artwork Front" 
                  className="nft-artwork-inside"
                />
                <div className="info-header">
                  <div className="profile-section">
                    <img 
                      src="/hero image/Ellipse.png" 
                      alt="Profile Avatar" 
                      className="profile-avatar"
                    />
                    <div className="profile-info">
                      <span className="profile-name">Laura</span>
                      <span className="profile-eth">0.21 Weth</span>
                    </div>
                  </div>
                  <div className="time-section">
                    <span className="time-label">Remaining Time</span>
                    <span className="time-value">18h : 57m : 14s</span>
                  </div>
                </div>
                <div className="info-footer">
                  <div className="bid-section">
                    <span className="bid-label">Current Bid</span>
                    <span className="bid-eth-value">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z"/>
                      </svg>
                      2.8 ETH
                    </span>
                  </div>
                  <button className="place-bid-button">PLACE A BID</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

