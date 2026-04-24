import Link from "next/link";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo-icon.svg" alt="ChillSpot" className="w-10 h-10" />
              <div>
                <span className="font-bold text-xl"><span className="font-extrabold">NOWADAYS</span><span className="font-light text-sky-400">CHILLSPOT</span></span>
                <p className="text-xs text-slate-500 tracking-wider">CAR WASH • GRILL • FRESH</p>
              </div>
            </div>
            <p className="text-slate-400">
              Your one-stop destination for a spotless car and delicious grilled meals. Clean cars, great food.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <Link href="tel:+27000000000" className="flex items-center gap-2 text-slate-400 hover:text-sky-400">
                <Phone className="w-4 h-4" />
                +27 00 000 0000
              </Link>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4" />
                South Africa
              </div>
              <Link href="https://wa.me/27000000000" className="flex items-center gap-2 text-slate-400 hover:text-green-400">
                <MessageCircle className="w-4 h-4" />
                WhatsApp Order
              </Link>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Opening Hours</h3>
            <div className="flex items-start gap-2 text-slate-400">
              <Clock className="w-4 h-4 mt-1" />
              <div>
                <p className="font-medium text-white">Mon - Sat</p>
                <p className="text-sm">7:00 AM - 7:00 PM</p>
                <p className="mt-2 font-medium text-white">Sunday</p>
                <p className="text-sm">8:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} ChillSpot. All rights reserved. | Car Wash • Grill • Fresh</p>
        </div>
      </div>
    </footer>
  );
}