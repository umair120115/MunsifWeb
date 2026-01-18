import Image from "next/image";
import { Award, Clock, MapPin } from "lucide-react";

export const metadata = {
  title: "About Us | JM Munsif Signage & Prints",
  description: "Learn about JM Munsif - A legacy of quality printing since 2010. We combine traditional craftsmanship with modern technology.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-28 pb-20">
      <div className="container mx-auto px-6">
        
        {/* Split Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="lg:w-1/2">
            <div className="relative">
              {/* Dummy Image Placeholder - Replace src with real image */}
              <div className="w-full h-96 bg-slate-200 rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                 <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500">
                    Your Shop/Office Image Here
                 </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-3xl shadow-xl">
                <p className="text-4xl font-bold">15+</p>
                <p className="text-sm opacity-90">Years Experience</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h4 className="text-blue-600 font-bold uppercase tracking-wider mb-2">Our Story</h4>
            <h1 className="text-4xl font-bold text-slate-900 mb-6">More Than Just Ink on Paper</h1>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Founded with a vision to revolutionize the local printing industry, JM Munsif has grown from a small shop to a full-scale signage and printing hub. We believe that every print tells a story, and we are here to help you tell yours perfectly.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Award className="w-6 h-6 text-blue-600" />
                <span className="font-medium text-slate-900">Award-winning print quality</span>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="w-6 h-6 text-blue-600" />
                <span className="font-medium text-slate-900">Fastest turnaround in the city</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="bg-slate-900 rounded-3xl p-12 text-white grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Happy Clients", val: "5000+" },
            { label: "Projects Done", val: "12k+" },
            { label: "Team Members", val: "25" },
            { label: "Cities Served", val: "10" }
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-3xl font-bold text-blue-400 mb-1">{stat.val}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}