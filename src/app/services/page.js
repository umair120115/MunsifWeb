import { Layers, PenTool, Printer, Package, Image as ImageIcon, CreditCard } from "lucide-react";

export const metadata = {
  title: "Our Printing Services | JM Munsif Signage & Prints",
  description: "Explore our premium printing services: Digital Signage, Wedding Cards, Corporate Branding, Offset Printing, and Custom Packaging.",
  keywords: ["Printing Services", "Digital Printing", "Signage", "Wedding Cards", "Business Cards", "Offset Printing"],
};

export default function ServicesPage() {
  const services = [
    { title: "Digital Signage", desc: "LED boards, glow signs, and large format banners.", icon: ImageIcon },
    { title: "Corporate Stationery", desc: "Letterheads, business cards, and envelopes.", icon: Printer },
    { title: "Wedding Invites", desc: "Luxury cards with gold foil and embossing.", icon: Layers },
    { title: "Custom Packaging", desc: "Product boxes, labels, and stickers.", icon: Package },
    { title: "Graphic Design", desc: "Logo creation and layout design by experts.", icon: PenTool },
    { title: "Smart Cards", desc: "PVC ID cards for schools and offices.", icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Premium <span className="text-blue-600">Printing Solutions</span>
          </h1>
          <p className="text-lg text-slate-600">
            From concept to completion, we provide comprehensive printing services tailored to your unique business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 overflow-hidden"
            >
              {/* Decorative Gradient Blob */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity opacity-50 group-hover:opacity-100"></div>

              <div className="relative z-10">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                  <s.icon className="w-7 h-7 text-slate-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}