import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  return (
    <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl text-gray-900">
              Proudly Filipino Beauty
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Born from the rich traditions of Filipino beauty rituals, our brand celebrates the natural ingredients that have been used by generations of Filipinas to enhance their radiance.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              From the mountains of Luzon to the islands of Mindanao, we source the finest local ingredients like sampaguita, coconut oil, rice water, and calamansi to create products that honor our heritage while meeting modern beauty needs.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center">
                <div className="text-2xl text-rose-600 mb-2">100%</div>
                <div className="text-sm text-gray-600">Local Ingredients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-rose-600 mb-2">5+</div>
                <div className="text-sm text-gray-600">Years of Research</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-rose-600 mb-2">50k+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-rose-600 mb-2">0%</div>
                <div className="text-sm text-gray-600">Harmful Chemicals</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=600&fit=crop"
                alt="Filipino woman with natural beauty"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
                  <span className="text-rose-600 text-xl">🌺</span>
                </div>
                <div>
                  <div className="text-sm text-gray-900">Made in Philippines</div>
                  <div className="text-xs text-gray-600">With Love & Care</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}