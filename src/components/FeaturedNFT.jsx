import './FeaturedNFT.css'

const FeaturedNFT = () => {
  return (
    <section className="featured-nft purple-glow">
      <div className="featured-nft-container">
        <div className="featured-nft-content">
          <div className="featured-nft-image">
            <img src="/public/featuredNFT/Rectangle 22748.png" alt="" />
          </div>
          <div className="featured-nft-details">
            <h2 className="featured-nft-title">Bitcoin Art Work</h2>
            <p className="featured-nft-creator">
              Created by <span className="creator-name">Jonathan Barba</span>
            </p>
            <div className="featured-nft-info">
              <div className="current-bid-section">
                <div className="info-label">Current Bid</div>
                <div className="bid-eth">1.09 ETH</div>
                <div className="bid-usd">$1,835</div>
              </div>
              <div className="divider"></div>
              <div className="auction-timer-section">
                <div className="info-label">Auction Ends In</div>
                <div className="timer-grid">
                  <div className="timer-item">
                    <div className="timer-value">18</div>
                    <div className="timer-unit">Hours</div>
                  </div>
                  <div className="timer-item">
                    <div className="timer-value">57</div>
                    <div className="timer-unit">Minutes</div>
                  </div>
                  <div className="timer-item">
                    <div className="timer-value">14</div>
                    <div className="timer-unit">Seconds</div>
                  </div>
                </div>
              </div>
            </div>
            <button className="view-artwork-button">
              View Art Work
              <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedNFT


