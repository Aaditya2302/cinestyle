const actors = [
  {
    id: 1,
    name: "Bollywood Actor 1",
    image: "/images/actor1.jpg",
  },
  {
    id: 2,
    name: "Bollywood Actress 1",
    image: "/images/actor2.jpg",
  },
  {
    id: 3,
    name: "Bollywood Actor 2",
    image: "/images/actor3.jpg",
  },
  {
    id: 4,
    name: "Bollywood Actress 2",
    image: "/images/actor4.jpg",
  },
  {
    id: 5,
    name: "Bollywood Actor 3",
    image: "/images/actor5.jpg",
  },
]

export default function ShopByActors() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Shop by Actors</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {actors.map((actor) => (
            <div
              key={actor.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 group cursor-pointer hover:shadow-lg transition-shadow"
            >
              <div className="p-0">
                <div className="aspect-[3/4] overflow-hidden rounded-lg">
                  <img
                    src={actor.image || "/placeholder.svg"}
                    alt={actor.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
