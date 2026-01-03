"use client";
import { Edit2, Loader2, Trash2, Upload, X } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

export function SectionCard({ title, description, children, onDelete, icon }: { title: string, description?: string, children: React.ReactNode, onDelete?: () => void, icon?: any }) {
    return (
        <div className="group bg-white/[0.03] backdrop-blur-xl rounded-[24px] border border-white/5 hover:border-white/10 shadow-xl overflow-hidden transition-all duration-300">
            <div className="px-8 py-6 border-b border-white/5 bg-white/[0.02] flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-xl text-white flex items-center gap-2">
                        {icon}
                        {title}
                    </h3>
                    {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
                </div>
                {onDelete && (
                    <button
                        onClick={onDelete}
                        className="text-red-400/60 hover:text-red-400 hover:bg-red-500/10 p-2.5 rounded-xl transition-all duration-200 group-hover:opacity-100"
                    >
                        <Trash2 className="h-5 w-5" />
                    </button>
                )}
            </div>
            <div className="p-8 space-y-8">
                {children}
            </div>
        </div>
    )
}

export function CompactCard({ title, subtitle, icon, onClick, children }: { title: string, subtitle?: string, icon?: any, onClick: () => void, children?: React.ReactNode }) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="group cursor-pointer bg-white/[0.03] backdrop-blur-md rounded-2xl border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.05] p-6 transition-all duration-200"
        >
            <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-blue-500/20 text-white group-hover:text-blue-400 transition-colors">
                    {icon}
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit2 className="h-4 w-4 text-blue-400" />
                </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
            {subtitle && <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{subtitle}</p>}
            {children}
        </motion.div>
    )
}

export function InputGroup({ label, value, onChange, type = "text", icon }: { label: string, value: string, onChange: (val: string) => void, type?: string, icon?: any }) {
    return (
        <div className="space-y-2 group">
            <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 group-focus-within:text-blue-400 transition-colors">
                {icon}
                {label}
            </label>
            <div className="relative">
                <input
                    type={type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 hover:border-white/20 transition-all font-light"
                />
            </div>
        </div>
    )
}

export function TextAreaGroup({ label, value, onChange, rows = 4 }: { label: string, value: string, onChange: (val: string) => void, rows?: number }) {
    return (
        <div className="space-y-2 group">
            <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider group-focus-within:text-blue-400 transition-colors">{label}</label>
            <textarea
                rows={rows}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 hover:border-white/20 transition-all resize-none font-light leading-relaxed"
            />
        </div>
    )
}

export function ImageUpload({ label, value, onChange, allowedTypes, errorMessage }: { label: string, value: string, onChange: (val: string) => void, allowedTypes?: string[], errorMessage?: string }) {
    const [uploading, setUploading] = useState(false);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validation for File Type
        if (allowedTypes && allowedTypes.length > 0) {
            if (!allowedTypes.includes(file.type)) {
                alert(errorMessage || `Invalid file format. Allowed: ${allowedTypes.join(", ")}`);
                return;
            }
        }

        setUploading(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (data.url) {
                onChange(data.url);
            }
        } catch (error) {
            alert("Upload failed");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="space-y-2 group">
            <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider group-focus-within:text-blue-400 transition-colors">{label}</label>
            <div className="flex gap-4 items-start">
                <div className="flex-1">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-white/10 border-dashed rounded-xl cursor-pointer bg-white/5 hover:bg-white/10 transition-colors group/upload relative overflow-hidden">
                        {value ? (
                            <Image src={value} alt="Preview" fill className="absolute inset-0 object-cover opacity-50 group-hover/upload:opacity-40 transition-opacity" unoptimized />
                        ) : null}
                        <div className="flex flex-col items-center justify-center pt-5 pb-6 relative z-10">
                            {uploading ? (
                                <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-2" />
                            ) : (
                                <Upload className="w-8 h-8 text-gray-400 mb-2 group-hover/upload:text-blue-400 transition-colors" />
                            )}
                            <p className="text-xs text-gray-400 group-hover/upload:text-gray-300">
                                <span className="font-semibold">Click to upload</span> or drag and drop
                            </p>
                            {allowedTypes && (
                                <p className="text-[9px] text-gray-500 mt-1 uppercase">
                                    {allowedTypes.map(t => t.split('/')[1]).join(', ')} ONLY
                                </p>
                            )}
                        </div>
                        <input
                            type="file"
                            className="hidden"
                            accept={allowedTypes?.join(',') || "image/*"}
                            onChange={handleFileChange}
                            disabled={uploading}
                        />
                    </label>
                </div>
                {value && (
                    <div className="flex flex-col gap-2">
                        <div className="relative h-20 w-20 rounded-lg overflow-hidden border border-white/10 bg-black/20">
                            <Image src={value} alt="Mini Preview" fill className="object-cover" unoptimized />
                        </div>
                        <button onClick={() => onChange("")} className="text-xs text-red-400 hover:scale-105 active:scale-95 transition-transform">Remove Image</button>
                    </div>
                )}
            </div>
            {/* Fallback Text Input just in case */}
            <div className="relative">
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Or paste image URL..."
                    className="w-full px-4 py-2 text-xs rounded-lg bg-black/20 border border-white/10 text-gray-500 focus:outline-none focus:border-blue-500/30 transition-all font-mono"
                />
            </div>
        </div>
    )
}

export function TagInput({ label, value, onChange, placeholder }: { label: string, value: string[], onChange: (val: string[]) => void, placeholder?: string }) {
    const [inputValue, setInputValue] = useState("");

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && inputValue.trim()) {
            e.preventDefault();
            if (!value.includes(inputValue.trim())) {
                onChange([...value, inputValue.trim()]);
            }
            setInputValue("");
        }
    };

    const removeTag = (index: number) => {
        onChange(value.filter((_, i) => i !== index));
    };

    return (
        <div className="space-y-2 group">
            <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 group-focus-within:text-blue-400 transition-colors">
                {label}
            </label>
            <div className="w-full px-4 py-2.5 rounded-lg bg-black/20 border border-white/10 flex flex-wrap gap-2 focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-500/50 transition-all min-h-[46px]">
                {value.map((tag, index) => (
                    <span
                        key={index}
                        className={`text-[10px] px-2.5 py-1 rounded-md font-medium border border-white/5 flex items-center gap-1 ${index % 3 === 0 ? 'bg-blue-500/20 text-blue-300' :
                            index % 3 === 1 ? 'bg-emerald-500/20 text-emerald-300' :
                                'bg-purple-500/20 text-purple-300'
                            }`}
                    >
                        {tag}
                        <button onClick={() => removeTag(index)} className="hover:text-white transition-colors">
                            <X className="h-3 w-3" />
                        </button>
                    </span>
                ))}
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={value.length === 0 ? (placeholder || "Type and press Space...") : ""}
                    className="bg-transparent border-none outline-none text-white text-sm placeholder-gray-600 flex-1 min-w-[120px]"
                />
            </div>
        </div>
    );
}
