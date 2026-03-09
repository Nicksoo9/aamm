import { useState } from 'react';
import { Phone, Mail, MapPin, Truck, Package, Home, Building2, Shield, Clock, Users, Star, Menu, X, MessageCircle } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import residentialImg from 'figma:asset/055ee3d9f7576780ed0228a4695d0a0a70da7b03.png';
import officeImg from 'figma:asset/0100adeaf6cae017e53e6a7ad06aaf637dd3f084.png';
import storageImg from 'figma:asset/aaa0be49c8e72c6b0f90cec33263d9cb750af15c.png';
import logoImg from 'figma:asset/f2313e1521d147a53f630572f83ad3167fa82b73.png';
import officeRelocationImg from '../81be1de2-e4f2-4dfb-8fbf-0d28deb68f2d.jpg';

const HERO_BG = "https://images.unsplash.com/photo-1656068218535-85db26125e13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOYWlyb2JpJTIwS2VueWElMjBzdHJlZXQlMjBidXN5JTIwdHJhbnNwb3J0JTIwcGVvcGxlfGVufDF8fHx8MTc3MzA0MDE2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const ABOUT_IMG = "https://images.unsplash.com/photo-1602697245559-168e404701a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbW92ZXJzJTIwY2FycnlpbmclMjBmdXJuaXR1cmUlMjBLZW55YXxlbnwxfHx8fDE3NzI3NzU4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080";
const RESIDENTIAL_IMG = "https://images.unsplash.com/photo-1728957422037-eafc47af6f18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFtaWx5JTIwaGFwcHklMjBuZXclMjBob21lJTIwbW92aW5nfGVufDF8fHx8MTc3Mjc3NTgzOXww&ixlib=rb-4.1.0&q=80&w=1080";
const OFFICE_IMG = "https://images.unsplash.com/photo-1611144727915-ef30a08aaeb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwb2ZmaWNlJTIwd29ya2VycyUyMGJ1c2luZXNzJTIwTmFpcm9iaXxlbnwxfHx8fDE3NzI3NzU4Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: Home,
      title: "Residential Moving",
      description: "Professional home relocation services with care and precision. We handle everything from packing to unpacking.",
      image: residentialImg
    },
    {
      icon: Building2,
      title: "Office Relocation",
      description: "Efficient business moving solutions to minimize downtime. We ensure your office is up and running quickly.",
      image: officeRelocationImg
    },
    {
      icon: Package,
      title: "Packing Services",
      description: "Expert packing with quality materials to protect your belongings. We pack, label, and organize everything.",
      image: "https://images.unsplash.com/photo-1600725935160-f67ee4f6084a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWNraW5nJTIwYm94ZXMlMjBtb3Zpbmd8ZW58MXx8fHwxNzcyNzAxNDk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      icon: Truck,
      title: "Storage Solutions",
      description: "Secure short-term and long-term storage facilities. Climate-controlled units available for your valuables.",
      image: storageImg
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Fully Insured",
      description: "Complete protection for your belongings during transit"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer service for your peace of mind"
    },
    {
      icon: Users,
      title: "Trained Staff",
      description: "Professional, experienced moving teams"
    },
    {
      icon: Star,
      title: "Top Rated",
      description: "Trusted by hundreds of satisfied customers"
    }
  ];

  const testimonials = [
    {
      name: "James Mwangi",
      role: "Homeowner, Westlands",
      content: "Rayshine Movers exceeded all expectations! The team was professional, punctual, and handled our items with great care. Highly recommended to every Kenyan family!",
      rating: 5,
      initials: "JM"
    },
    {
      name: "Sarah Njeri",
      role: "Business Owner, CBD Nairobi",
      content: "We needed to relocate our office quickly and Rayshine Movers delivered perfectly. Very efficient and our downtime was minimal. Excellent service!",
      rating: 5,
      initials: "SN"
    },
    {
      name: "David Omondi",
      role: "Resident, Kisumu",
      content: "Excellent service from start to finish. The packing was meticulous and everything arrived safely from Nairobi to Kisumu. Great value for money!",
      rating: 5,
      initials: "DO"
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/254720490152', '_blank');
  };

  const handleCall = () => {
    window.location.href = 'tel:+254720490152';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img src={logoImg} alt="Rayshine Logo" className="h-10 w-10 rounded-lg" />
              <span className="font-bold text-xl text-gray-900">Rayshine Movers</span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-red-600 transition-colors">Home</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-red-600 transition-colors">Services</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-red-600 transition-colors">About</button>
              <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-red-600 transition-colors">Testimonials</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-red-600 transition-colors">Contact</button>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Button onClick={handleCall} variant="outline" size="sm" className="border-red-600 text-red-600 hover:bg-red-50">
                <Phone className="h-4 w-4 mr-2" />
                Call Us
              </Button>
              <Button onClick={handleWhatsApp} className="bg-red-600 hover:bg-red-700">
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 border-t">
              <div className="flex flex-col gap-4">
                <button onClick={() => scrollToSection('home')} className="text-left text-gray-700 hover:text-red-600 transition-colors">Home</button>
                <button onClick={() => scrollToSection('services')} className="text-left text-gray-700 hover:text-red-600 transition-colors">Services</button>
                <button onClick={() => scrollToSection('about')} className="text-left text-gray-700 hover:text-red-600 transition-colors">About</button>
                <button onClick={() => scrollToSection('testimonials')} className="text-left text-gray-700 hover:text-red-600 transition-colors">Testimonials</button>
                <button onClick={() => scrollToSection('contact')} className="text-left text-gray-700 hover:text-red-600 transition-colors">Contact</button>
                <div className="flex flex-col gap-2 pt-2 border-t">
                  <Button onClick={handleCall} variant="outline" size="sm" className="border-red-600 text-red-600 hover:bg-red-50">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Us
                  </Button>
                  <Button onClick={handleWhatsApp} className="bg-red-600 hover:bg-red-700">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    WhatsApp
                  </Button>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-black to-red-700 text-white py-20 md:py-32">
        <div className="absolute inset-0">
          <ImageWithFallback 
            src={HERO_BG}
            alt="Moving truck Kenya"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 to-red-900/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block bg-red-600 text-white px-3 py-1 rounded-full text-sm mb-4">
              Office Relocation & Residential Moving
            </div>
            <h1 className="text-4xl md:text-6xl mb-4">
              Your Trusted Moving Partner in Kenya
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">
              Professional, reliable, and affordable moving services for homes, offices and businesses across Kenya
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => scrollToSection('contact')} size="lg" className="bg-red-600 text-white hover:bg-red-700">
                Get Free Quote
              </Button>
              <Button onClick={handleWhatsApp} size="lg" className="bg-white text-red-600 hover:bg-gray-100">
                <MessageCircle className="h-5 w-5 mr-2" />
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-600 mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive moving solutions tailored to your needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow border-2 border-red-200">
                <div className="relative h-48">
                  <ImageWithFallback 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 bg-white">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-red-100 text-red-600">
                      <service.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl">{service.title}</h3>
                  </div>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-gradient-to-br from-gray-100 to-red-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-3xl md:text-4xl mb-6 text-gray-900">About Rayshine Movers</h2>
              <p className="text-lg text-gray-600 mb-4">
                Rayshine Movers is Kenya's premier moving and relocation service provider. With years of experience in the industry, we've built a reputation for excellence, reliability, and customer satisfaction.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                Our team of trained professionals uses modern equipment and techniques to ensure your belongings are transported safely and efficiently. Whether you're moving across town or across the country, we're here to make your move seamless.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We pride ourselves on transparent pricing, punctual service, and treating every item as if it were our own. Your trust is our most valuable asset.
              </p>
              <Button onClick={() => scrollToSection('contact')} size="lg" className="bg-red-600 text-white hover:bg-red-700">
                Get Started Today
              </Button>
            </div>
            <div className="relative h-96 lg:h-full min-h-[400px] rounded-lg overflow-hidden shadow-xl border-4 border-white">
              <ImageWithFallback 
                src={storageImg}
                alt="Rayshine Movers team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow bg-gray-50 border-2 border-red-200">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-red-600 text-red-600" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {testimonial.initials}
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-black to-red-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Ready to Move?</h2>
          <p className="text-xl mb-8 text-gray-100">
            Contact us today for a free, no-obligation quote
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={handleWhatsApp} size="lg" className="bg-red-600 hover:bg-red-700">
              <MessageCircle className="h-5 w-5 mr-2" />
              WhatsApp: 0720 490 152
            </Button>
            <Button onClick={handleCall} size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Phone className="h-5 w-5 mr-2" />
              Call Now
            </Button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're here to help with all your moving needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center hover:shadow-xl transition-shadow bg-white border-2 border-red-200">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-100 text-red-600 mb-4">
                  <Phone className="h-7 w-7" />
                </div>
                <h3 className="mb-2">Call Us</h3>
                <a href="tel:+254720490152" className="text-red-600 hover:underline">
                  0720 490 152
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow bg-white border-2 border-red-200">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-100 text-red-600 mb-4">
                  <MessageCircle className="h-7 w-7" />
                </div>
                <h3 className="mb-2">WhatsApp</h3>
                <button onClick={handleWhatsApp} className="text-red-600 hover:underline">
                  Chat with us
                </button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow bg-white border-2 border-red-200">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-100 text-red-600 mb-4">
                  <Mail className="h-7 w-7" />
                </div>
                <h3 className="mb-2">Email</h3>
                <a href="mailto:info@rayshinemovers.co.ke" className="text-red-600 hover:underline">
                  info@rayshinemovers.co.ke
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logoImg} alt="Rayshine Logo" className="h-8 w-8 rounded-lg" />
                <span className="font-bold text-lg">Rayshine Movers</span>
              </div>
              <p className="text-gray-400">
                Your trusted partner for professional moving services across Kenya.
              </p>
            </div>
            
            <div>
              <h4 className="mb-4">Quick Links</h4>
              <div className="flex flex-col gap-2">
                <button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-white text-left transition-colors">Home</button>
                <button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-white text-left transition-colors">Services</button>
                <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-white text-left transition-colors">About</button>
                <button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-white text-left transition-colors">Contact</button>
              </div>
            </div>
            
            <div>
              <h4 className="mb-4">Services</h4>
              <div className="flex flex-col gap-2 text-gray-400">
                <p>Residential Moving</p>
                <p>Office Relocation</p>
                <p>Packing Services</p>
                <p>Storage Solutions</p>
              </div>
            </div>
            
            <div>
              <h4 className="mb-4">Contact Info</h4>
              <div className="flex flex-col gap-3 text-gray-400">
                <div className="flex items-start gap-2">
                  <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <a href="tel:+254720490152" className="hover:text-white transition-colors">
                    0720 490 152
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <a href="mailto:info@rayshinemovers.co.ke" className="hover:text-white transition-colors">
                    info@rayshinemovers.co.ke
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <span>Nairobi, Kenya</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Rayshine Movers. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white rounded-full p-4 shadow-lg transition-all hover:scale-110 z-50"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  );
}