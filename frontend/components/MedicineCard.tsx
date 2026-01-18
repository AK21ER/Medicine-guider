import { AlertTriangle, CheckCircle, Info, ShieldAlert, Activity, Clock, Utensils, HeartHandshake } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export interface MedicineInfo {
    name: string;
    description: string;
    uses: string[];
    howItWorks: string;
    whenToTake: string;
    howToTake: string;
    sideEffects: string[];
    warnings: string[];
    interactions: string[];
    advice: string;
}

interface MedicineCardProps {
    info: MedicineInfo;
    className?: string;
}

export default function MedicineCard({ info, className }: MedicineCardProps) {
    return (
        <div className={cn("w-full max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500", className)}>

            {/* Header - Name & Basic Desc */}
            <div className="bg-white dark:bg-zinc-800 rounded-2xl p-6 shadow-lg border border-zinc-100 dark:border-zinc-700">
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 mb-2">
                    {info.name}
                </h2>
                <p className="text-zinc-600 dark:text-zinc-300 text-lg leading-relaxed">
                    {info.description}
                </p>
            </div>

            {/* Usage Grid */}
            <div className="grid md:grid-cols-2 gap-6">
                <CardSection
                    title="What is it used for?"
                    icon={<CheckCircle className="text-green-600 dark:text-green-500" />}
                    className="bg-green-50 dark:bg-green-900/10 border-green-100 dark:border-green-900/30 md:col-span-2"
                >
                    <ul className="list-disc list-inside space-y-1 text-zinc-700 dark:text-zinc-300">
                        {info.uses.map((use, i) => <li key={i}>{use}</li>)}
                    </ul>
                </CardSection>

                <CardSection
                    title="When to take it?"
                    icon={<Clock className="text-blue-600 dark:text-blue-500" />}
                    className="bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30"
                >
                    <p className="text-zinc-700 dark:text-zinc-300">{info.whenToTake}</p>
                </CardSection>

                <CardSection
                    title="How to take it?"
                    icon={<Utensils className="text-purple-600 dark:text-purple-500" />}
                    className="bg-purple-50 dark:bg-purple-900/10 border-purple-100 dark:border-purple-900/30"
                >
                    <p className="text-zinc-700 dark:text-zinc-300">{info.howToTake}</p>
                </CardSection>
            </div>

            {/* Mechanism */}
            <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-700">
                <div className="flex items-center gap-3 mb-3">
                    <Activity className="text-indigo-600 dark:text-indigo-400" />
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">How does it work?</h3>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{info.howItWorks}</p>
            </div>

            {/* Warnings & Side Effects */}
            <div className="space-y-6">
                <div className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl p-6 border border-amber-200 dark:border-amber-900/30">
                    <div className="flex items-center gap-3 mb-4">
                        <AlertTriangle className="text-amber-600 dark:text-amber-500" size={24} />
                        <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-100">Possible Side Effects</h3>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-x-4 gap-y-2">
                        {info.sideEffects.map((effect, i) => (
                            <div key={i} className="flex items-start gap-2 text-amber-900/80 dark:text-amber-100/80">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 dark:bg-amber-600 shrink-0" />
                                <span>{effect}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-red-50 dark:bg-red-900/10 rounded-2xl p-6 border border-red-200 dark:border-red-900/30">
                    <div className="flex items-center gap-3 mb-4">
                        <ShieldAlert className="text-red-600 dark:text-red-500" size={24} />
                        <h3 className="text-xl font-semibold text-red-900 dark:text-red-100">Important Warnings</h3>
                    </div>
                    <ul className="space-y-2">
                        {info.warnings.map((warning, i) => (
                            <li key={i} className="flex items-start gap-3 text-red-900/80 dark:text-red-100/80">
                                <Info className="w-5 h-5 shrink-0 mt-0.5" />
                                <span>{warning}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Advice / Disclaimer */}
            <div className="bg-teal-50 dark:bg-teal-900/10 p-6 rounded-2xl border border-teal-200 dark:border-teal-900/30">
                <div className="flex items-start gap-3">
                    <HeartHandshake className="text-teal-600 dark:text-teal-400 w-6 h-6 shrink-0" />
                    <div>
                        <h3 className="text-lg font-semibold text-teal-900 dark:text-teal-100 mb-1">Health Advice</h3>
                        <p className="text-teal-800 dark:text-teal-200 text-sm leading-relaxed">{info.advice}</p>
                    </div>
                </div>
            </div>

        </div>
    );
}

function CardSection({ title, icon, children, className }: { title: string, icon: React.ReactNode, children: React.ReactNode, className?: string }) {
    return (
        <div className={cn("rounded-2xl p-6 border", className)}>
            <div className="flex items-center gap-3 mb-3">
                {icon}
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
            </div>
            <div className="pl-0 sm:pl-1">
                {children}
            </div>
        </div>
    );
}
