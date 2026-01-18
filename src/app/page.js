// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.js file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }


'use client';

import { motion } from "framer-motion";
import { 
  Printer, 
  CreditCard, 
  Heart, 
  BookOpen, 
  Megaphone, 
  CheckCircle, 
  ArrowRight,
  Mail
} from "lucide-react";
import Image from "next/image";

// --- Animation Variants ---
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
        {/* Background Decorative Blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Premium Printing Solutions
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
              Bringing Your Vision <br className="hidden md:block" />
              <span className="text-blue-600">To Paper.</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              From elegant Wedding Cards to professional Corporate Identity packs. 
              We deliver crisp, high-quality printing that leaves a lasting impression.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="h-12 px-8 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg shadow-slate-900/20">
                Get a Quote <ArrowRight className="w-4 h-4" />
              </button>
              <button className="h-12 px-8 rounded-full bg-white text-slate-900 border border-slate-200 font-medium hover:bg-slate-50 transition-all hover:border-slate-300">
                View Portfolio
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. SERVICES SECTION (3D Cards) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Expertise</h2>
            <p className="text-slate-500">Everything you need to print, designed for perfection.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              title="Wedding & Events" 
              desc="Luxury wedding invitations, RSVP cards, and event signage with gold foil options."
              icon={<Heart className="w-6 h-6 text-rose-500" />}
              color="bg-rose-50"
            />
            <ServiceCard 
              title="School Essentials" 
              desc="ID cards, report cards, notebooks, and yearbooks printed in bulk with durability."
              icon={<BookOpen className="w-6 h-6 text-blue-500" />}
              color="bg-blue-50"
            />
            <ServiceCard 
              title="Corporate Branding" 
              desc="Business cards, letterheads, and envelopes that define your professional identity."
              icon={<Printer className="w-6 h-6 text-slate-700" />}
              color="bg-slate-50"
            />
            <ServiceCard 
              title="Marketing Materials" 
              desc="High-gloss flyers, brochures, and banners to boost your business reach."
              icon={<Megaphone className="w-6 h-6 text-orange-500" />}
              color="bg-orange-50"
            />
            <ServiceCard 
              title="Smart Cards & IDs" 
              desc="PVC cards for employees and students with secure printing technology."
              icon={<CreditCard className="w-6 h-6 text-purple-500" />}
              color="bg-purple-50"
            />
            <ServiceCard 
              title="Custom Packaging" 
              desc="Boxes, labels, and stickers customized for your product needs."
              icon={<CheckCircle className="w-6 h-6 text-green-500" />}
              color="bg-green-50"
            />
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US (Feature Grid) */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Left Content */}
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why we are the <span className="text-blue-400">#1 Choice</span></h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                We combine traditional craftsmanship with modern printing technology. 
                Whether it's a single prototype or 10,000 copies, quality is our guarantee.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Eco-friendly paper options",
                  "24-hour express delivery available",
                  "Free design consultation included",
                  "Best-in-class color accuracy"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Visual (Abstract Representation) */}
            <div className="flex-1 w-full relative">
              <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-slate-800 p-6 rounded-2xl h-48 flex flex-col justify-between border border-slate-700"
                >
                  <h3 className="text-4xl font-bold text-blue-400">10k+</h3>
                  <p className="text-slate-400">Projects Delivered</p>
                </motion.div>
                <motion.div 
                   whileHover={{ scale: 1.05 }}
                   className="bg-slate-800 p-6 rounded-2xl h-48 flex flex-col justify-between border border-slate-700 mt-8"
                >
                  <h3 className="text-4xl font-bold text-purple-400">99%</h3>
                  <p className="text-slate-400">Satisfaction Rate</p>
                </motion.div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION */}
      <section className="py-20 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">Ready to start your project?</h2>
          <p className="mb-8 text-blue-100 max-w-2xl mx-auto">
            Contact us today for a custom quote on your printing needs. 
            We are ready to bring your ideas to life.
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold shadow-xl hover:bg-slate-100 transition-colors flex items-center gap-2 mx-auto">
            <Mail className="w-5 h-5" />
            Contact Sales
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12 text-slate-500 text-sm text-center">
        <p>© 2024 Your Printing Press. All rights reserved.</p>
      </footer>

    </div>
  );
}

// --- Helper Components ---

function ServiceCard({ title, desc, icon, color }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }} // Simple "Lift" effect
      className="group relative bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-500 leading-relaxed">
        {desc}
      </p>
    </motion.div>
  );
}