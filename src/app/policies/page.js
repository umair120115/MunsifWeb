import { ShieldCheck, RefreshCw, Lock } from "lucide-react";

export const metadata = {
  title: "Policies & Terms | JM Munsif",
  description: "Read our privacy policy, refund policy, and terms of service.",
};

export default function PoliciesPage() {
  return (
    <div className="min-h-screen bg-white pt-28 pb-20">
      <div className="container mx-auto px-6 max-w-4xl">
        
        <h1 className="text-4xl font-bold text-slate-900 mb-12 border-b pb-6">Company Policies</h1>

        <div className="space-y-12">
          
          {/* Policy Block 1 */}
          <section className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-bold text-slate-800">Quality Guarantee</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              We stand by our print quality. If there is a production error on our part (misalignment, color streaks), we will reprint the order free of charge. Claims must be made within 48 hours of delivery.
            </p>
          </section>

          {/* Policy Block 2 */}
          <section className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <RefreshCw className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-slate-800">Returns & Refunds</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Since all orders are custom-made, we do not offer refunds for spelling errors or low-resolution images provided by the client. However, if the product arrives damaged, please contact us immediately for a resolution.
            </p>
          </section>

          {/* Policy Block 3 */}
          <section className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-purple-600" />
              <h2 className="text-2xl font-bold text-slate-800">Privacy Policy</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Your design files and personal data are secure with us. We do not sell your data to third parties. We may keep your design files for up to 1 year to facilitate easy re-ordering.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}