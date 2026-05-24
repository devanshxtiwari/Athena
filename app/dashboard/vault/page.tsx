"use client";

import { useState, useEffect } from "react";
import { uploadDocument } from "@/actions/upload";
import { supabase } from "@/lib/supabase";
import { UploadCloud, FileText, Trash2 } from "lucide-react";

interface DocumentInfo {
    filename: string;
    uploadedAt: string;
    chunkCount: number;
    vault?: string;
}

export default function VaultPage() {
    const [isUploading, setIsUploading] = useState(false);
    const [documents, setDocuments] = useState<DocumentInfo[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch documents on mount
    useEffect(() => {
        fetchDocuments();
    }, []);

    async function fetchDocuments() {
        setIsLoading(true);
        try {
            const { data, error } = await supabase
                .from("documents")
                .select("metadata");

            if (error) {
                console.error("Error fetching documents:", error);
                return;
            }

            // Group by filename and get metadata
            const docMap = new Map<string, DocumentInfo>();
            data?.forEach((row: any) => {
                const meta = row.metadata;
                const filename = meta.filename;

                if (!docMap.has(filename)) {
                    docMap.set(filename, {
                        filename,
                        uploadedAt: meta.uploadedAt,
                        chunkCount: meta.totalChunks || 0,
                        vault: meta.vault,
                    });
                }
            });

            setDocuments(Array.from(docMap.values()));
        } catch (err) {
            console.error("Failed to fetch documents:", err);
        } finally {
            setIsLoading(false);
        }
    }

    async function handleUpload(formData: FormData) {
        setIsUploading(true);
        const result = await uploadDocument(formData);
        setIsUploading(false);

        if (result.success) {
            alert(`Document uploaded successfully! Processed ${result.chunks} chunks.`);
            // Refresh document list
            await fetchDocuments();
        } else {
            alert(`Upload failed: ${result.error}`);
        }
    }

    async function handleDelete(filename: string) {
        if (!confirm(`Delete "${filename}"? This will remove all chunks.`)) {
            return;
        }

        try {
            const { error } = await supabase
                .from("documents")
                .delete()
                .eq("metadata->>filename", filename);

            if (error) {
                alert(`Delete failed: ${error.message}`);
            } else {
                alert("Document deleted successfully!");
                await fetchDocuments();
            }
        } catch (err: any) {
            alert(`Delete failed: ${err.message}`);
        }
    }

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-[#4A3D24] mb-8">Knowledge Vault</h1>

            <div className="border-2 border-dashed border-[#C4A573] rounded-2xl p-10 text-center hover:border-[#B89454] transition-colors bg-white/60 shadow-sm">
                <UploadCloud className="mx-auto h-12 w-12 text-[#C4A573] mb-4" />
                <p className="text-[#786134] text-lg mb-6 font-medium">
                    Drag and drop your syllabus or notes here
                </p>
                <form action={handleUpload}>
                    <div className="mb-5 text-left">
                        <label className="block text-sm font-semibold text-[#5C4D32] mb-2">Select Vault</label>
                        <select
                            name="vault"
                            className="block w-full text-sm text-[#4A3D24] bg-[#FDF5E6] border border-[#D9C8AA] rounded-xl py-2.5 px-3 focus:ring-[#C4A573] focus:border-[#C4A573] outline-none shadow-sm"
                            required
                            defaultValue=""
                        >
                            <option value="" disabled>Select a Vault...</option>
                            <option value="books">📚 Books</option>
                            <option value="notes">📝 Notes</option>
                            <option value="question_bank">❓ Question Bank</option>
                        </select>
                    </div>
                    <input
                        type="file"
                        name="file"
                        accept=".pdf"
                        className="block w-full text-sm text-[#786134]
              file:mr-4 file:py-2 file:px-5
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-[#CAA662] file:text-white
              hover:file:bg-[#B89454]
              cursor-pointer mb-2"
                        required
                    />
                    <button
                        type="submit"
                        disabled={isUploading}
                        className="mt-5 px-8 py-2.5 bg-[#CAA662] rounded-full text-white font-semibold hover:bg-[#B89454] disabled:opacity-50 shadow-md transition-colors"
                    >
                        {isUploading ? "Processing..." : "Upload to Brain"}
                    </button>
                </form>
            </div>

            <div className="mt-10">
                <h2 className="text-xl font-bold text-[#4A3D24] mb-4">Your Library</h2>
                {isLoading ? (
                    <p className="text-[#786134] italic">Loading...</p>
                ) : documents.length === 0 ? (
                    <p className="text-[#A08050] italic">No documents yet. Upload your first file above!</p>
                ) : (
                    <div className="space-y-3">
                        {documents.map((doc) => (
                            <div
                                key={doc.filename}
                                className="flex items-center justify-between bg-white/70 border border-[#D9C8AA] rounded-xl p-4 hover:bg-[#FDF5E6] transition-colors shadow-sm"
                            >
                                <div className="flex items-center gap-3">
                                    <FileText className="h-5 w-5 text-[#C4A573] shrink-0" />
                                    <div>
                                        <p className="text-[#4A3D24] font-semibold">{doc.filename}</p>
                                        <p className="text-[#786134] text-sm mt-0.5">
                                            {doc.chunkCount} chunks • Uploaded {new Date(doc.uploadedAt).toLocaleDateString()} • Vault: <span className="text-[#CAA662] font-semibold capitalize">{doc.vault?.replace('_', ' ') || 'Unassigned'}</span>
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleDelete(doc.filename)}
                                    className="text-red-400 hover:text-red-600 transition-colors p-1.5 rounded-full hover:bg-red-50"
                                    title="Delete document"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
