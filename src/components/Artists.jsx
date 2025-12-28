import './Artists.css'

const Artists = () => {
    const artists = [
        { name: 'Ferhat Deniz', image: '/public/artist/ferhat.png' },
        { name: 'Sebastian', image: '/public/artist/sebastian.png' },
        { name: 'Javier Miranda', image: '/public/artist/javier.png' },
        { name: 'Erick Butler', image: '/public/artist/erick.png' },
      ];

  return (
    <section className="artists">
      <div className="artists-container">
        <div className="artists-header">
          <h2 className="artists-title">Popular Artists</h2>
          <button className="view-all-button">
            View all Artists
            <span className="arrow">→</span>
          </button>
        </div>
        <div className="artists-grid">
          {artists.map((artist, index) => (
            <div key={index} className="artist-card">
              <div className="artist-avatar">
                <img src={artist.image} alt={artist.name} />
              </div>
              <div className="artist-name">{artist.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Artists


