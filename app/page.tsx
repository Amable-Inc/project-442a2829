import Image from "next/image";

export default function Home() {
  const featuredDogs = [
    {
      id: 1,
      name: "Luna",
      breed: "Golden Retriever Mix",
      age: "2 years",
      description: "Friendly and energetic, loves playing fetch and long walks.",
      image: "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      name: "Max",
      breed: "Labrador",
      age: "3 years",
      description: "Gentle giant who loves cuddles and is great with kids.",
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Bella",
      breed: "Beagle Mix",
      age: "1 year",
      description: "Playful and curious, always ready for an adventure.",
      image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400&h=400&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🐾</span>
              <span className="text-xl font-bold text-gray-900">PawsHome</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#dogs" className="text-gray-700 hover:text-gray-900">Available Dogs</a>
              <a href="#about" className="text-gray-700 hover:text-gray-900">About</a>
              <a href="#process" className="text-gray-700 hover:text-gray-900">Adoption Process</a>
              <button className="rounded-full bg-blue-600 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Find Your Perfect Furry Friend
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Give a loving dog a second chance at happiness. Browse our adoptable pups and find your new best friend today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="rounded-full bg-blue-600 px-8 py-4 text-lg font-semibold text-white hover:bg-blue-700 transition-colors shadow-lg">
                  Browse Available Dogs
                </button>
                <button className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-gray-900 hover:bg-gray-50 transition-colors border-2 border-gray-300">
                  Learn More
                </button>
              </div>
              <div className="mt-12 flex gap-8">
                <div>
                  <div className="text-3xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Dogs Adopted</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">50+</div>
                  <div className="text-sm text-gray-600">Dogs Available</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">98%</div>
                  <div className="text-sm text-gray-600">Happy Families</div>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1534351450181-ea9f78427fe8?w=800&h=600&fit=crop"
                alt="Happy dog"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dogs Section */}
      <section id="dogs" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Dogs</h2>
            <p className="text-xl text-gray-600">These wonderful pups are waiting for their forever homes</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDogs.map((dog) => (
              <div key={dog.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-200">
                <div className="relative h-64">
                  <Image
                    src={dog.image}
                    alt={dog.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-2xl font-bold text-gray-900">{dog.name}</h3>
                    <span className="text-2xl">❤️</span>
                  </div>
                  <p className="text-blue-600 font-medium mb-2">{dog.breed}</p>
                  <p className="text-gray-600 text-sm mb-4">{dog.age}</p>
                  <p className="text-gray-700 mb-6">{dog.description}</p>
                  <button className="w-full rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition-colors">
                    Meet {dog.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="rounded-full bg-gray-900 px-8 py-4 text-lg font-semibold text-white hover:bg-gray-800 transition-colors">
              View All Available Dogs
            </button>
          </div>
        </div>
      </section>

      {/* Why Adopt Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Adopt a Dog?</h2>
            <p className="text-xl text-gray-600">Make a difference in a dog's life while enriching your own</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <div className="text-5xl mb-4">💝</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Save a Life</h3>
              <p className="text-gray-600">Give a deserving dog a second chance at a loving home and a happy life.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <div className="text-5xl mb-4">🏥</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Health Checked</h3>
              <p className="text-gray-600">All our dogs are vaccinated, spayed/neutered, and health screened.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Lifetime Support</h3>
              <p className="text-gray-600">We provide ongoing support and guidance throughout your adoption journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Adoption Process Section */}
      <section id="process" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple Adoption Process</h2>
            <p className="text-xl text-gray-600">Four easy steps to welcome your new companion</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Browse</h3>
              <p className="text-gray-600">Explore our available dogs and find your perfect match.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Apply</h3>
              <p className="text-gray-600">Fill out our simple adoption application form.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Meet</h3>
              <p className="text-gray-600">Schedule a meet and greet with your chosen dog.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Adopt</h3>
              <p className="text-gray-600">Complete the adoption and take your new friend home!</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Change a Life?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Start your adoption journey today and give a loving dog the home they deserve.
          </p>
          <button className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-blue-600 hover:bg-gray-100 transition-colors shadow-lg">
            Start Adoption Process
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🐾</span>
                <span className="text-xl font-bold">PawsHome</span>
              </div>
              <p className="text-gray-400">Finding forever homes for dogs in need.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Available Dogs</a></li>
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">FAQs</a></li>
                <li><a href="#" className="hover:text-white">Adoption Guide</a></li>
                <li><a href="#" className="hover:text-white">Donate</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📧 adopt@pawshome.com</li>
                <li>📞 (555) 123-4567</li>
                <li>📍 123 Rescue St, City</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 PawsHome. All rights reserved. Made with ❤️ for dogs.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
