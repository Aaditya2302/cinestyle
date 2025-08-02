import Layout from "../layout.jsx"
import HeroSection from "../Hero/HeroSection.jsx"
import ShopByCharacters from "../ShopByCharacters.jsx"
import ShopByActors from "../ShopByActor.jsx"

export default function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <ShopByCharacters />
      <ShopByActors />
    </Layout>
  )
}
