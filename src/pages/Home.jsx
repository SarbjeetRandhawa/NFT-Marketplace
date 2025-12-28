import Hero from '../components/Hero'
import FeaturedNFT from '../components/FeaturedNFT'
import Trending from '../components/Trending'
import Artists from '../components/Artists'
import CTA from '../components/CTA'

const Home = () => {
  return (
    <main className="home-page">
      <Hero />
      <FeaturedNFT />
      <Trending />
      <Artists />
      <CTA />
    </main>
  )
}

export default Home


