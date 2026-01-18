import { Quote, Linkedin, Mail } from "lucide-react";

export const metadata = {
  title: "Leadership & Management | JM Munsif",
  description: "Meet the visionaries behind JM Munsif Signage & Prints.",
};

export default function OwnersPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900">Meet the Leadership</h1>
          <p className="text-slate-600 mt-4">Driven by passion, led by expertise.</p>
        </div>

        {/* Profile Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col md:flex-row">
          
          {/* Image Side */}
          <div className="md:w-2/5 bg-slate-200 min-h-[400px] relative">
            {/* Replace with Owner Image */}
             <div className="absolute inset-0 flex items-center justify-center bg-slate-300 text-slate-500 font-medium">
               [Owner Photo Placeholder]
             </div>
          </div>

          {/* Content Side */}
          <div className="md:w-3/5 p-10 flex flex-col justify-center">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">Mr. Munsif</h2>
                <p className="text-blue-600 font-medium">Founder & CEO</p>
              </div>
              <Quote className="w-10 h-10 text-slate-200" />
            </div>
            
            <p className="text-slate-600 leading-relaxed mb-8 italic">
              "Quality is not an act, it is a habit. At JM Munsif, we treat every single business card with the same attention to detail as a large format billboard. Our clients' success is our success."
            </p>

            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-colors">
                <Mail className="w-4 h-4" /> Contact Directly
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}