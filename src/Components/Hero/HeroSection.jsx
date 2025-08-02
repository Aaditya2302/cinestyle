import heroImg from "/images/heroImg.jpg"
export default function HeroSection() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <img
              src={heroImg}
              alt="Diverse character portraits showcasing various styles and personalities"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>🔍</span>
            <span>Search for outfits, characters, or collections</span>
          </div>
        </div>
      </div>
    </section>
  )
}
