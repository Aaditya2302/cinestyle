"use client"

import { useNavigate } from "react-router-dom"

const characterProducts = [
  {
    id: 1,
    title: "Geet from Jab We Met",
    image: "/images/card1.jpg",
    category: "Traditional",
    slug: "geet-jab-we-met",
  },
  {
    id: 2,
    title: "Meenamma from Chennai Express",
    image: "/images/card2.jpg",
    category: "Traditional",
    slug: "meenamma-chennai-express",
  },
  {
    id: 3,
    title: "Deepika from BajiRaoMastani",
    image: "/images/card3.jpg",
    category: "Traditional",
    slug: "deepika-bajiraomastani",
  },
  {
    id: 4,
    title: "Deepika from YJHD",
    image: "/images/card4.jpg",
    category: "Casual",
    slug: "deepika-yjhd",
  },
]

export default function ShopByCharacters() {
  const navigate = useNavigate()

  const handleCardClick = (product) => {
    navigate(`/character/${product.slug}`)
  }

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Shop by characters</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {characterProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => handleCardClick(product)}
              className="bg-white rounded-lg shadow-sm border border-gray-200 group cursor-pointer hover:shadow-lg transition-shadow"
            >
              <div className="p-0">
                <div className="aspect-[3/4] overflow-hidden rounded-t-lg">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 text-sm mb-1">{product.title}</h3>
                  <p className="text-xs text-gray-500">{product.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
