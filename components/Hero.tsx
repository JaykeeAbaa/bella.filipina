import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 to-pink-100 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1920&h=1080&fit=crop"
          alt="Filipino beauty"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <h1 className="text-4xl md:text-6xl text-gray-900 max-w-4xl mx-auto">
            Authentic Filipino Beauty
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
            Discover the natural radiance of Filipina beauty with our locally-crafted cosmetics made from the finest indigenous ingredients
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3">
              Shop Collection
            </Button>
            <Button variant="outline" size="lg" className="border-rose-600 text-rose-600 hover:bg-rose-50 px-8 py-3">
              Learn Our Story
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-rose-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-rose-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}