"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Upload, X, Camera, Loader2, Search, Type } from "lucide-react";
import { useRouter } from "next/navigation";

export default function MedicineSearch() {
    const [activeTab, setActiveTab] = useState<'image' | 'text'>('image');
    const [image, setImage] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [isDragOver, setIsDragOver] = useState(false);
    const [textQuery, setTextQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            setImage(URL.createObjectURL(selectedFile));
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const selectedFile = e.dataTransfer.files[0];
            setFile(selectedFile);
            setImage(URL.createObjectURL(selectedFile));
        }
    };

    const handleSubmit = async () => {
        if (activeTab === 'image' && !file) return;
        if (activeTab === 'text' && !textQuery.trim()) return;

        setLoading(true);

        const formData = new FormData();
        if (activeTab === 'image' && file) {
            formData.append("image", file);
        } else {
            formData.append("query_text", textQuery);
        }

        try {
            const response = await fetch("http://localhost:8000/api/upload/", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                throw new Error("Submission failed");
            }

            const data = await response.json();
            const id = data.id;

            router.push(`/result/${id}`);
        } catch (error) {
            console.error("Error submitting query:", error);
            alert("Failed to analyze. Please check backend connection.");
            setLoading(false);
        }
    };

    const clearImage = () => {
        setImage(null);
        setFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <div className="w-full max-w-md mx-auto bg-white dark:bg-zinc-800 rounded-2xl shadow-xl overflow-hidden border border-zinc-200 dark:border-zinc-700">

            {/* Tabs */}
            <div className="flex border-b border-zinc-200 dark:border-zinc-700">
                <button
                    onClick={() => setActiveTab('image')}
                    className={`flex-1 py-4 font-medium text-sm flex items-center justify-center gap-2 transition-colors
                ${activeTab === 'image'
                            ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50 dark:bg-blue-900/20'
                            : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200'
                        }`}
                >
                    <Camera size={18} />
                    Upload Photo
                </button>
                <button
                    onClick={() => setActiveTab('text')}
                    className={`flex-1 py-4 font-medium text-sm flex items-center justify-center gap-2 transition-colors
                ${activeTab === 'text'
                            ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50 dark:bg-blue-900/20'
                            : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200'
                        }`}
                >
                    <Type size={18} />
                    Type Name
                </button>
            </div>

            <div className="p-6">
                {activeTab === 'image' ? (
                    // Image Upload Tab
                    <div
                        className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl transition-all duration-200 ease-in-out cursor-pointer group
                    ${isDragOver
                                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                                : "border-zinc-300 dark:border-zinc-600 hover:border-blue-400 dark:hover:border-blue-500 bg-zinc-50 dark:bg-zinc-900/50"
                            }
                    ${image ? "border-transparent" : ""}
                `}
                        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                        onDragLeave={() => setIsDragOver(false)}
                        onDrop={handleDrop}
                        onClick={() => !image && fileInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/*"
                            className="hidden"
                        />

                        {image ? (
                            <div className="relative w-full h-full">
                                <Image
                                    src={image}
                                    alt="Preview"
                                    fill
                                    className="object-contain rounded-lg p-2"
                                />
                                <button
                                    onClick={(e) => { e.stopPropagation(); clearImage(); }}
                                    className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-red-500 text-white rounded-full transition-colors backdrop-blur-sm"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-3 text-zinc-500 dark:text-zinc-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                                <div className="p-4 rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700 group-hover:scale-110 transition-transform duration-200">
                                    <Upload size={32} />
                                </div>
                                <div className="text-center">
                                    <p className="font-semibold text-lg">Click to Upload</p>
                                    <p className="text-sm opacity-75">or drag and drop</p>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    // Text Search Tab
                    <div className="h-64 flex flex-col justify-center">
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                            Enter Medicine Name
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                value={textQuery}
                                onChange={(e) => setTextQuery(e.target.value)}
                                placeholder="e.g., Paracetamol, Amoxicillin..."
                                className="w-full px-4 py-3 pl-11 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            />
                            <Search className="absolute left-3 top-3.5 text-zinc-400" size={20} />
                        </div>
                        <p className="mt-4 text-xs text-zinc-500 text-center">
                            Enter the generic or brand name of the medicine you want to know about.
                        </p>
                    </div>
                )}

                <div className="mt-6">
                    <button
                        onClick={handleSubmit}
                        disabled={loading || (activeTab === 'image' && !file) || (activeTab === 'text' && !textQuery.trim())}
                        className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 transform active:scale-[0.98] transition-all"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Analyzing...
                            </>
                        ) : (
                            <>
                                {activeTab === 'image' ? 'Identify Medicine' : 'Search Information'}
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
