import MedicineSearch from "../components/MedicineSearch";
import { Pill, ShieldCheck, HeartPulse } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-blue-100 dark:selection:bg-blue-900">

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 -z-10" />

        <div className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
            <Pill size={16} />
            <span>AI-Powered Medicine Assistant</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
            Understand Your Medicine <br className="hidden sm:block" /> Instantly & Safely
          </h1>

          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Upload a photo of any pill, packaging, or syrup. Our AI identifies it and explains its uses, side effects, and warnings in simple, plain language.
          </p>

          <MedicineSearch />

          <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-500 font-medium">
            <ShieldCheck className="inline-block w-4 h-4 mr-1.5 align-text-bottom text-green-600 dark:text-green-500" />
            Private & Secure • No Registration Required
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Pill className="text-blue-600 dark:text-blue-400" size={24} />}
            title="Instant Identification"
            description="Snap a photo of a loose pill or a box, and get immediate details about what it is."
          />
          <FeatureCard
            icon={<HeartPulse className="text-red-500 dark:text-red-400" size={24} />}
            title="Simple Explanations"
            description="No medical jargon. We explain what the medicine does and how to take it safely."
          />
          <FeatureCard
            icon={<ShieldCheck className="text-green-600 dark:text-green-400" size={24} />}
            title="Safety First"
            description="Get clear warnings about side effects, interactions, and who should avoid it."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-12 bg-white dark:bg-zinc-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">
            <strong>Disclaimer:</strong> This tool is for informational purposes only and does not provide medical advice.
            Always consult a healthcare professional before taking any medication.
          </p>
          <p className="text-zinc-400 dark:text-zinc-600 text-xs">
            © {new Date().getFullYear()} Medicine Guide AI. Built for accessibility.
          </p>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
      <div className="w-12 h-12 rounded-xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-2 text-zinc-900 dark:text-zinc-100">{title}</h3>
      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{description}</p>
    </div>
  );
}
