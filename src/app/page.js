



'use client';

import { motion } from "framer-motion";
import { 
  Phone,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Instagram,
  MessageCircle,
  Search,
  MapPin,
  Camera,
  Mail,
  Send,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const containerRef = useRef(null);

  // Handle scroll inside the snap container to toggle header style
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      // If we scroll past 50px inside the container, turn header white
      setIsScrolled(container.scrollTop > 50);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);
  // 1. Add this Logic specific to the Contact Form
const [formData, setFormData] = useState({
  name: "",
  phone: "",
  message: ""
});

const handleWhatsAppSubmit = (e) => {
  e.preventDefault();
  
  // 2. This formats the message
  const text = `*New Project Enquiry* %0A%0A` +
               `*Name:* ${formData.name} %0A` +
               `*Phone:* ${formData.phone} %0A` +
               `*Message:* ${formData.message}`;
               
  // 3. This opens WhatsApp with your number (917007648132)
  window.open(`https://wa.me/917007648132?text=${text}`, '_blank');
};

  return (
    <div 
      ref={containerRef} 
      className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-white text-slate-900 selection:bg-blue-600 selection:text-white"
    >
      
      {/* --- FIXED HEADER (Adapts to Scroll) --- */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        
        {/* Top Bar - Collapses on Scroll */}
        <div className={`bg-[#2d3436] text-white overflow-hidden transition-all duration-300 ${isScrolled ? 'max-h-0 opacity-0' : 'max-h-12 py-2 px-6 opacity-100'}`}>
          <div className="container mx-auto flex justify-between items-center text-xs">
            <div className="flex items-center gap-4">
              <a href="tel:07007648132" className="flex items-center gap-2 hover:text-blue-300">
                <Phone className="w-3 h-3" /> 07007648132
              </a>
              <span className="hidden sm:flex items-center gap-2 text-slate-400">
                <MapPin className="w-3 h-3" /> Adil Nagar, Lucknow
              </span>
            </div>
            {/* <div className="flex items-center gap-4">
              <span className="text-slate-400">Follow Us:</span>
              <div className="flex gap-3">
                <Facebook className="w-3.5 h-3.5 cursor-pointer hover:text-blue-400" />
                <Instagram className="w-3.5 h-3.5 cursor-pointer hover:text-blue-400" />
                <Linkedin className="w-3.5 h-3.5 cursor-pointer hover:text-blue-400" />
              </div>
            </div> */}
            <div className="flex items-center gap-4">
              <span className="text-slate-400">Follow Us:</span>
            <div className="flex gap-3">
    {/* FACEBOOK */}
              <a href="https://facebook.com/JMMUNSIF" target="_blank" rel="noopener noreferrer">
      <Facebook className="w-3.5 h-3.5 cursor-pointer hover:text-blue-400 transition-colors" />
              </a>

    {/* INSTAGRAM */}
              <a href="https://instagram.com/jm_munsif_prints" target="_blank" rel="noopener noreferrer">
      <Instagram className="w-3.5 h-3.5 cursor-pointer hover:text-blue-400 transition-colors" />
              </a>

    {/* LINKEDIN */}
              {/* <a href="https://linkedin.com/in/YOUR_PROFILE_LINK" target="_blank" rel="noopener noreferrer">
      <Linkedin className="w-3.5 h-3.5 cursor-pointer hover:text-blue-400 transition-colors" />
              </a> */}
            </div>
          </div>
          </div>
        </div>

        {/* Main Nav */}
        <div className={`transition-colors duration-300 ${isScrolled ? 'py-2' : 'py-4 border-b border-white/10 bg-gradient-to-b from-black/40 to-transparent'}`}>
          <div className="container mx-auto px-6 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className={`relative w-12 h-12 rounded-lg p-1 ${isScrolled ? 'bg-transparent' : 'bg-white/10 backdrop-blur-sm'}`}>
                <Image src="/assets/logo.png" alt="Logo" fill className="object-contain" priority />
              </div>
              <div className={isScrolled ? 'text-slate-900' : 'text-white'}>
                <h1 className="text-lg font-black uppercase leading-none tracking-tight">JM Munsif</h1>
                <p className={`text-[10px] font-bold tracking-widest uppercase ${isScrolled ? 'text-slate-500' : 'text-slate-300'}`}>Design & Prints</p>
              </div>
            </div>

            {/* Links */}
            <nav className={`hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-wider ${isScrolled ? 'text-slate-600' : 'text-white'}`}>
              <a href="#home" className="hover:text-blue-500 transition-colors">Home</a>
              <a href="#services" className="hover:text-blue-500 transition-colors">Services</a>
              <a href="#about" className="hover:text-blue-500 transition-colors">About</a>
              <a href="#contact" className="px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* --- SECTION 1: HOME (Hero) --- */}
      <section id="home" className="h-screen snap-start relative flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=2070" 
            alt="Printing Workshop" 
            fill 
            className="object-cover brightness-[0.3]" 
            priority
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center text-white mt-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-5xl md:text-8xl font-black mb-6 tracking-tight">
              JM Munsif <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Prints</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 font-light max-w-2xl mx-auto">
              The <strong>best printing shop</strong> in Lucknow. We deliver the <strong>best print results</strong> and <strong>decor</strong> for your brand.
            </p>
            {/* Search Pill */}
            {/* <div className="bg-white p-2 rounded-full max-w-xl mx-auto flex shadow-2xl">
              <input className="flex-1 bg-transparent px-6 outline-none text-slate-800 placeholder:text-slate-400" placeholder="I want to print..." />
              <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-all">
                Search
              </button>
            </div> */}
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 2: SERVICES (Gallery) --- */}
      <section id="services" className="h-screen snap-start bg-slate-50 flex flex-col justify-center py-20 relative">
        <div className="container mx-auto px-6 h-full flex flex-col justify-center">
          <div className="text-center mb-12">
            <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">What We Do</h4>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">Our Premium Services</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[60vh]">
            {[
    { title: "Wedding Cards", img: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f" },
    { title: "Business Branding", img: "https://images.unsplash.com/photo-1633409361618-c73427e4e206" },
    { title: "Large Format", img: "https://images.unsplash.com/photo-1572927520449-db51a39fd821" },
    { title: "Custom Decor", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7" },
    { title: "ID Cards", img: "https://images.unsplash.com/photo-1587560699334-cc4da63c24b9" },
    { title: "Brochures", img: "https://images.unsplash.com/photo-1596522354195-e8448ea165dc" },
    { title: "3D Signage", img: "https://images.unsplash.com/photo-1550950158-d0d960dff51b" },
    { title: "Gift Items", img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d" },
  ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 0.98 }}
                className="relative rounded-2xl overflow-hidden group shadow-lg cursor-pointer bg-slate-200"
              >
                <Image src={`${item.img}?q=80&w=600&auto=format&fit=crop`} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 md:opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <h3 className="text-white font-bold text-xl">{item.title}</h3>
                  <div className="w-10 h-1 bg-blue-500 mt-2"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 3: ABOUT US (Owner & Stats) --- */}
      <section id="about" className="h-screen snap-start bg-white flex items-center relative overflow-hidden">
        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -skew-x-12 translate-x-32 -z-10 hidden lg:block"></div>

        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Image & Stats */}
            <div className="relative">
              <div className="relative h-[500px] w-full rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
                <Image src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069" alt="Shop Interior" fill className="object-cover" />
              </div>
              {/* Stats Strip Floating */}
              <div className="absolute -bottom-10 left-10 right-10 bg-slate-900 text-white p-8 rounded-2xl shadow-xl flex justify-between text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-400">2010</div>
                  <div className="text-xs uppercase text-slate-400 tracking-wider">Est. Since</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400">15k+</div>
                  <div className="text-xs uppercase text-slate-400 tracking-wider">Projects</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400">100%</div>
                  <div className="text-xs uppercase text-slate-400 tracking-wider">Quality</div>
                </div>
              </div>
            </div>

            {/* Right: Content & Owner */}
            <div className="pt-10 lg:pt-0">
              <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Our Story</h4>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                Crafting Impressions <br/> Since 2010.
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                At <span className="font-bold text-slate-900">JM Munsif Design & Prints</span>, we don't just print ink on paper; we bring your imagination to life. From humble beginnings, we have grown into Lucknow's most trusted printing hub.
              </p>

              {/* Owner Card */}
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg flex items-center gap-6 max-w-md">
                <div className="w-20 h-20 bg-slate-200 rounded-full overflow-hidden relative border-2 border-blue-100">
                   {/* Replace with owner photo */}
                   <Image src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070" alt="Munsif Khan" fill className="object-cover" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">Munsif Khan</h4>
                  <p className="text-blue-600 font-medium text-sm">Founder & Owner</p>
                  <div className="flex gap-1 mt-2">
                    {[1,2,3,4,5].map(s => <span key={s} className="text-yellow-400 text-xs">★</span>)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 4: CONTACT (Dark Theme) --- */}
      <section id="contact" className="h-screen snap-start bg-[#0f172a] text-white flex items-center justify-center relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div>
              <h2 className="text-5xl font-bold mb-8">Get In Touch</h2>
              <p className="text-slate-400 mb-12 text-lg">
                Ready to start your project? Visit our shop or send us a message directly.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold">Call Us</p>
                    <p className="text-2xl font-bold">07007648132</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold">Visit Us</p>
                    <p className="text-lg font-medium text-slate-300">Shop No. 10, Ratan Plaza,<br/>Kursi Rd, Adil Nagar, Lucknow</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-green-600/10 rounded-2xl flex items-center justify-center text-green-500 group-hover:bg-green-600 group-hover:text-white transition-all">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold">WhatsApp Support</p>
                    <p className="text-lg font-medium text-slate-300">Available 24/7 for queries</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simple Form */}
            {/* <div className="bg-white rounded-3xl p-10 text-slate-900 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <form className="space-y-4">
                <input className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-colors" placeholder="Your Name" />
                <input className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-colors" placeholder="Phone Number" />
                <textarea className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-colors" rows="4" placeholder="How can we help you?"></textarea>
                <button className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            </div> */}
            {/* Simple Form - NOW WORKING */}
<div className="bg-white rounded-3xl p-10 text-slate-900 shadow-2xl">
  <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
  <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
    <input 
      required
      className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-colors" 
      placeholder="Your Name" 
      value={formData.name}
      onChange={(e) => setFormData({...formData, name: e.target.value})}
    />
    <input 
      required
      type="tel"
      className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-colors" 
      placeholder="Phone Number" 
      value={formData.phone}
      onChange={(e) => setFormData({...formData, phone: e.target.value})}
    />
    <textarea 
      required
      className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-colors" 
      rows="4" 
      placeholder="How can we help you?"
      value={formData.message}
      onChange={(e) => setFormData({...formData, message: e.target.value})}
    ></textarea>
    <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2">
      <Send className="w-4 h-4" /> Send to WhatsApp
    </button>
  </form>
</div>
          </div>
        </div>
      </section>

      {/* --- FLOATING WHATSAPP --- */}
      <a href="https://wa.me/917007648132" target="_blank" className="fixed bottom-8 left-8 z-50 hover:scale-110 transition-transform">
        <div className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center">
          <MessageCircle className="w-8 h-8" />
        </div>
      </a>

    </div>
  );
}