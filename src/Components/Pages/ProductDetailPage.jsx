import { useParams } from "react-router-dom"
import Layout from "../layout.jsx"
import { ShoppingCart, Heart } from "lucide-react"

const productData = {
  "geet-jab-we-met": {
    id: 1,
    name: "Geet",
    movie: "From Jab We Met",
    actor: "Played by - Kareena Kapoor",
    description:
      "Geet's colorful and vibrant traditional outfit from Jab We Met. Perfect for festivals and celebrations.",
    price: "999",
    image: "/images/card1.jpg",
    category: "Traditional",
  },
  "meenamma-chennai-express": {
    id: 3,
    name: "Meenamma",
    movie: "From Chennai Express",
    actor: "Played by - Deepika Padukone",
    description:
      "Deepika's vibrant yellow and green saree from Chennai Express. This traditional South Indian look showcases the beautiful cultural elements.",
    price: "1299",
    image: "/images/card2.jpg",
    category: "Traditional",
  },
  "deepika-bajiraomastani": {
    id: 2,
    name: "Mastani",
    movie: "From BajiRaoMastani",
    actor: "Played by - Deepika Padukone",
    description: "Deepika's bold look from BajiRaoMastani.",
    price: "1599",
    image: "/images/card3.jpg",
    category: "Traditional",
  },
  "deepika-yjhd": {
    id: 4,
    name: "Naina",
    movie: "From Yeh Jawaani Hai Deewani",
    actor: "Played by - Deepika Padukone",
    description: "Deepika's casual yet stylish look from YJHD. Perfect for everyday wear with a touch of elegance.",
    price: "899",
    image: "/images/card4.jpg",
    category: "Casual",
  },
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const product = productData[id]

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Product not found</h1>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Product Image */}
              <div className="bg-blue-100 p-8 flex items-center justify-center">
                <div className="max-w-md">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                </div>
              </div>

              {/* Product Details */}
              <div className="bg-pink-100 p-8 flex flex-col justify-center">
                <div className="max-w-md">
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>

                  <p className="text-lg text-gray-700 mb-2">{product.movie}</p>

                  <p className="text-md text-gray-600 mb-6">{product.actor}</p>

                  <p className="text-gray-700 mb-8 leading-relaxed">{product.description}</p>

                  <div className="mb-8">
                    <p className="text-xl font-semibold text-gray-600 mb-4">Complete look : {product.price}</p>
                  </div>

                  <div className="flex items-center space-x-4">
                    <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-full flex items-center justify-center space-x-2 transition-colors">
                      <span>ADD TO CART</span>
                      <ShoppingCart className="h-5 w-5" />
                    </button>

                    <button className="p-3 border-2 border-gray-300 rounded-full hover:border-red-500 hover:text-red-500 transition-colors">
                      <Heart className="h-6 w-6" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}