import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const products = [
  {
    id: 1,
    name: "Sampaguita Glow Serum",
    price: "₱890",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
    badge: "Bestseller",
    description: "Brightening serum infused with sampaguita extract"
  },
  {
    id: 2,
    name: "Coconut Oil Lip Tint",
    price: "₱450",
    image: "https://images.unsplash.com/photo-1586495985432-bdb7c4e2e5b7?w=400&h=400&fit=crop",
    badge: "New",
    description: "Natural tint with nourishing coconut oil"
  },
  {
    id: 3,
    name: "Rice Water Face Mask",
    price: "₱650",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=400&fit=crop",
    badge: "Popular",
    description: "Hydrating mask with traditional rice water"
  },
  {
    id: 4,
    name: "Calamansi Vitamin C Cream",
    price: "₱750",
    image: "https://images.unsplash.com/photo-1556760544-74068565f05c?w=400&h=400&fit=crop",
    badge: "Limited",
    description: "Anti-aging cream with local calamansi extract"
  }
];

export function FeaturedProducts() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our most-loved products crafted with love and traditional Filipino beauty secrets
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300 border-gray-200">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge 
                    className="absolute top-3 left-3 bg-rose-600 text-white"
                    variant="secondary"
                  >
                    {product.badge}
                  </Badge>
                </div>
                
                <div className="p-4 space-y-3">
                  <h3 className="text-lg text-gray-900">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl text-rose-600">
                      {product.price}
                    </span>
                    <Button size="sm" className="bg-rose-600 hover:bg-rose-700 text-white">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}