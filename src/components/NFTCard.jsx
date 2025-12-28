import './NFTCard.css'

const NFTCard = ({ artist, title, price, image }) => {
  return (
    <div className="nft-card">
      <div className="nft-card-info">
        <div className="nft-artist">{artist}</div>
        <div className="nft-title">{title}</div>
        <div className="nft-price">{price}</div>
      </div>
      <div className="nft-card-image">
        <img src={image} alt={title} className="nft-image" />
      </div>
    </div>
  )
}

export default NFTCard

