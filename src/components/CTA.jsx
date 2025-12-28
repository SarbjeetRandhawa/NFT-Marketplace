import './CTA.css'

const CTA = () => {
  return (
    <section className="cta">
      <div className="cta-container">
        <div className="cta-content">
          <div className="cta-image">
            <img src="/cta/cta img.png" alt="" />
          </div>
          <div className="cta-text">
            <h2 className="cta-title">
              Join The Community
              <br />
              And Get The Best NFT
              <br />
              Collection
            </h2>
            <button className="cta-button">
              JOIN COMMUNITY
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA


