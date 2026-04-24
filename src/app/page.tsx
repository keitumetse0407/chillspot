import Link from "next/link";
import {
  Car,
  Sparkles,
  ShowerHead,
  Wand2,
  Flame,
  Cookie,
  Fish,
  Apple,
  Calendar,
  Phone,
  MessageCircle,
  ArrowRight,
  Star,
} from "lucide-react";

const services = [
  {
    icon: <Car className="w-8 h-8" />,
    title: "Car Wash",
    description: "Express exterior wash to full detail. Your car deserves the sparkle treatment.",
    price: "From R50",
    color: "sky",
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: "Interior Clean",
    description: "Vacuum, wipe, and freshen up your car's interior until it feels brand new.",
    price: "From R80",
    color: "sky",
  },
  {
    icon: <ShowerHead className="w-8 h-8" />,
    title: "Full Detail",
    description: "Complete inside and outside detail. The works for the car that deserves it all.",
    price: "From R150",
    color: "sky",
  },
  {
    icon: <Wand2 className="w-8 h-8" />,
    title: "Premium Package",
    description: "Full detail plus wax, tire shine, and air freshener. Luxury treatment.",
    price: "From R250",
    color: "sky",
  },
];

const foodServices = [
  {
    icon: <Flame className="w-8 h-8" />,
    title: "Grilled Chicken",
    description: "Juicy rotisserie chicken, flame-grilled to perfection. Crispy skin, tender meat.",
    price: "From R45",
    color: "orange",
  },
  {
    icon: <Cookie className="w-8 h-8" />,
    title: "Russians",
    description: "Golden, flaky savory pastries. Your new favorite snack. Fresh from the oven.",
    price: "From R25",
    color: "orange",
  },
  {
    icon: <Fish className="w-8 h-8" />,
    title: "Fresh Fish",
    description: "Daily fresh fish, grilled or fried. Perfect with chips and salad.",
    price: "From R55",
    color: "orange",
  },
  {
    icon: <Apple className="w-8 h-8" />,
    title: "Fruits & Veggies",
    description: "Farm-fresh produce daily. Quality you can taste, prices you'll love.",
    price: "Market prices",
    color: "green",
  },
];

const testimonials = [
  {
    name: "Thabo M.",
    text: "Best car wash in the area! They even helped me clean the inside. Chicken was delicious too!",
    rating: 5,
  },
  {
    name: "Nokuthula K.",
    text: "Stopped for a quick wash and ended up buying dinner. The grilled chicken is amazing.",
    rating: 5,
  },
  {
    name: "Johan S.",
    text: "Professional service, fair prices. My go-to place every Saturday morning.",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-sky-600 via-sky-700 to-slate-900 min-h-screen flex items-center">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CjxyZWN0IHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgZmlsbD0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIiBmaWxsPSJ3aGl0ZSwwLjEiLz4KPC9zdmc+')] opacity-30" />
        <div className="max-w-6xl mx-auto px-4 py-32 relative">
          <div className="max-w-2xl">
            <span className="inline-block bg-orange-500 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              NOWADAYS CHILLSPOT
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              <span className="font-extrabold">NOWADAYS</span><span className="font-light text-sky-400">CHILLSPOT</span> Your Car,
              <br />
              <span className="text-orange-400">Taste the Grill</span>
            </h1>
            <p className="text-xl text-slate-200 mb-8">
              Premium car wash services AND delicious grilled chicken, russians, fish, and fresh produce.
              One stop, double the goodness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#booking"
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors"
              >
                <Calendar className="w-5 h-5" />
                Book Car Wash
              </Link>
              <Link
                href="https://wa.me/27000000000"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-full font-semibold text-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Order Food
              </Link>
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Car Wash Services
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              From a quick rinse to a full detail, we make your car shine like new.
              Professional service, honest prices.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-2xl p-6 hover:shadow-xl hover:shadow-sky-500/10 transition-shadow border border-slate-100"
              >
                <div className="bg-sky-100 w-14 h-14 rounded-xl flex items-center justify-center text-sky-600 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-600 mb-4">{service.description}</p>
                <p className="text-sky-600 font-semibold">{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Food Menu Section */}
      <section id="menu" className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Fresh Food, Great Taste
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              While you wait for your car, enjoy our delicious grilled meals.
              Made fresh daily with quality ingredients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {foodServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 hover:shadow-xl hover:shadow-orange-500/10 transition-shadow border border-orange-100"
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                    service.color === "orange"
                      ? "bg-orange-100 text-orange-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-600 mb-4">{service.description}</p>
                <p className="text-orange-600 font-semibold">{service.price}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="https://wa.me/27000000000"
              className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold"
            >
              <MessageCircle className="w-5 h-5" />
              Order via WhatsApp
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Book Your Car Wash
            </h2>
            <p className="text-slate-400 text-lg">
              Schedule your wash. Choose your service, pick a time, and we'll have your car sparkling.
            </p>
          </div>

          {/* Calendly Embed Placeholder */}
          <div className="bg-white rounded-2xl p-8 text-center">
            <Calendar className="w-16 h-16 text-sky-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Online Booking Coming Soon!
            </h3>
            <p className="text-slate-600 mb-6">
              For now, call or WhatsApp us to book your wash appointment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="tel:+27000000000"
                className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-full font-semibold transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call to Book
              </Link>
              <Link
                href="https://wa.me/27000000000"
                className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </Link>
            </div>
            {/* Calendly placeholder - replace with actual embed when ready */}
            <div className="mt-8 border-2 border-dashed border-slate-200 rounded-xl p-8">
              <p className="text-slate-400 text-sm">
                Calendly booking widget will be embedded here
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-4">"{testimonial.text}"</p>
                <p className="font-semibold text-slate-900">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-sky-50 to-slate-100">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-slate-600 text-lg">
              Questions? Orders? Bookings? We'd love to hear from you.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                    placeholder="+27 XX XXX XXXX"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Service Interested In
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all">
                  <option>Car Wash - Express</option>
                  <option>Car Wash - Full Detail</option>
                  <option>Grilled Chicken</option>
                  <option>Russians</option>
                  <option>Fish</option>
                  <option>Fruits & Veggies</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all resize-none"
                  placeholder="Tell us what you need..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-sky-500 hover:bg-sky-600 text-white py-4 rounded-xl font-semibold text-lg transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}