import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="py-12 border-b border-gray-800">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl mb-4">Stay Beautiful with Us</h3>
            <p className="text-gray-400 mb-6">
              Subscribe to our newsletter for beauty tips, new product launches, and exclusive Filipino beauty secrets
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
              />
              <Button className="bg-rose-600 hover:bg-rose-700 text-white">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
        
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <h4 className="text-xl mb-4">Bella Filipina</h4>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Authentic Filipino beauty products crafted with love, tradition, and natural ingredients.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
                📘
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
                📷
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
                🐦
              </Button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h5 className="mb-4">Quick Links</h5>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ingredients</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
            </ul>
          </div>
          
          {/* Products */}
          <div>
            <h5 className="mb-4">Products</h5>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Skincare</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Makeup</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Body Care</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gift Sets</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h5 className="mb-4">Contact Us</h5>
            <div className="space-y-3 text-gray-400">
              <div>
                <p>📍 Makati City, Philippines</p>
              </div>
              <div>
                <p>📞 +63 2 8123 4567</p>
              </div>
              <div>
                <p>✉️ hello@bellafilipina.ph</p>
              </div>
              <div>
                <p className="text-sm">Mon-Fri: 9AM-6PM PST</p>
              </div>
            </div>
          </div>
        </div>
        
        <Separator className="bg-gray-800" />
        
        {/* Bottom Footer */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; 2024 Bella Filipina. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Shipping Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
}