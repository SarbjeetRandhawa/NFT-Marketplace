import './Stats.css'

const Stats = () => {
  const stats = [
    { value: '32k+', label: 'Artwork' },
    { value: '20k+', label: 'Auctions' },
    { value: '10k+', label: 'Artists' },
  ]

  return (
    <div className="stats">
      {stats.map((stat, index) => (
        <div key={index} className="stat-item">
          <div className="stat-value">{stat.value}</div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}

export default Stats


