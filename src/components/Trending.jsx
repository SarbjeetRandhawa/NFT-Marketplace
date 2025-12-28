import './Trending.css'
import NFTCard from './NFTCard'

const Trending = () => {
  const trendingNFTs = [
    {
      artist: 'Sebastian',
      title: 'Golden Flower',
      price: '2.3 ETH',
      image: '/trending/Sebastian.png'
    },
    {
      artist: 'Ferhat Deniz',
      title: 'Golden Flower',
      price: '2.3 ETH',
      image: '/trending/Ferhat Deniz.png'
    },
    {
      artist: 'Javier Miranda',
      title: 'Golden Flower',
      price: '2.3 ETH',
      image: '/trending/Javier Miranda.png'
    },
    {
      artist: 'Polina Kondrashova',
      title: 'Golden Flower',
      price: '2.3 ETH',
      image: '/trending/Polina Kondrashova.png'
    },
    {
      artist: 'Milad Fakurian',
      title: 'Golden Flower',
      price: '2.3 ETH',
      image: '/trending/Milad Fakurian.png'
    },
    {
      artist: 'Erick Butler',
      title: 'Golden Flower',
      price: '2.3 ETH',
      image: '/trending/Erick Butler.png'
    },
  ]

  return (
    <section className="trending purple-glow">
      <div className="trending-glow left"></div>
      <div className="trending-glow right"></div>
      <div className="trending-container">
        <div className="trending-header">
          <h2 className="trending-title">Trending This Week</h2>
          <div className="title-underline"></div>
          <p className="trending-description">
            Lorem ipsum dolor sit amet, consectetur dolore adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <div className="trending-grid">
          {trendingNFTs.map((nft, index) => (
            <div key={index} className="trending-grid-item">
              <NFTCard
                artist={nft.artist}
                title={nft.title}
                price={nft.price}
                image={nft.image}
              />
            </div>
          ))}
        </div>
        <div className="trending-action">
          <button className="explore-more-button">
            Explore More
            <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Trending


