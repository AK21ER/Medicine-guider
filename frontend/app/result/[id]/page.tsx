"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import MedicineCard, { MedicineInfo } from "@/components/MedicineCard";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

// Mock Data Store (Fallback)
const MOCK_DB: Record<string, MedicineInfo> = {
    "123": {
        name: "Paracetamol (Mock)",
        description: "A common pain reliever and fever reducer.",
        uses: ["Headaches", "Muscle aches", "Arthritis", "Backache", "Toothaches"],
        howItWorks: "Reduces production of prostaglandins in the brain.",
        whenToTake: "Every 4-6 hours as needed for pain.",
        howToTake: "Take with or without food. Dissolve soluble tablets in water.",
        sideEffects: ["Nausea", "Stomach pain", "Loss of appetite"],
        warnings: ["Do not exceed 4000mg/day.", "Avoid alcohol."],
        interactions: ["Warfarin", "Isoniazid"],
        advice: "This is a mock result. Paracetamol is generally safe but can cause liver damage if overdosed."
    },
    "456": {
        name: "Amoxicillin (500mg)",
        description: "A penicillin antibiotic used to treat bacterial infections.",
        uses: ["Bronchitis", "Pneumonia", "Ear infections", "Skin infections", "Urinary tract infections"],
        howItWorks: "It stops bacteria from multiplying by preventing them from forming the walls that surround them.",
        whenToTake: "Usually 3 times a day, every 8 hours.",
        howToTake: "Swallow whole with water. Can be taken with or without food.",
        sideEffects: ["Nausea", "Vomiting", "Diarrhea", "Rash", "Yeast infections"],
        warnings: ["Finish the full course even if you feel better.", "Do not use if allergic to penicillin.", "May reduce effectiveness of birth control pills."],
        interactions: ["Methotrexate", "Probenecid", "Allopurinol"],
        advice: "Amoxicillin is an antibiotic; only use it for bacterial infections. Do not share with others."
    }
};

export default function ResultPage() {
    const params = useParams();
    const router = useRouter();
    const [data, setData] = useState<MedicineInfo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const id = params?.id as string;
        if (!id) return;

        const fetchResult = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/result/${id}/`);
                if (!response.ok) {
                    throw new Error("Result not found");
                }
                const data = await response.json();

                // Transform backend response structure if needed to match MedicineInfo
                // Backend returns: { id, image, response_data: { ... } }
                if (data.response_data) {
                    setData(data.response_data);
                } else {
                    setError("Analysis unavailable or pending.");
                }
            } catch (err) {
                console.error("Fetch error:", err);
                setError("Failed to retrieve medicine info. Using Mock Data.");
                // Fallback for demo
                if (MOCK_DB[id]) {
                    setData(MOCK_DB[id]);
                } else if (MOCK_DB["123"]) {
                    setData(MOCK_DB["123"]); // Fallback to default mock for demo
                }
            } finally {
                setLoading(false);
            }
        };

        fetchResult();
    }, [params]);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950">
                <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
                <p className="text-zinc-600 dark:text-zinc-400 animate-pulse">Analyzing results...</p>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-6">
                <div className="max-w-md text-center">
                    <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-8">{error}</p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-full font-medium transition-transform hover:scale-105"
                    >
                        <ArrowLeft size={20} />
                        Try Again
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-12 px-6">
            <div className="max-w-3xl mx-auto">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-zinc-500 hover:text-blue-600 transition-colors mb-8"
                >
                    <ArrowLeft size={20} />
                    Back to Upload
                </Link>

                <MedicineCard info={data} />
            </div>
        </main>
    );
}
