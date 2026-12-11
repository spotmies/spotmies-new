import React from "react";

/** One shimmering bar. */
const Bar = ({ className = "" }: { className?: string }) => (
    <div
        className={`rounded-md bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0.10)_50%,rgba(255,255,255,0.04)_100%)] bg-[length:200%_100%] animate-shimmer-x ${className}`}
    />
);

/** Line widths for each skeleton section's paragraph, so the text looks ragged like real copy. */
const SECTIONS = [
    ["w-full", "w-11/12", "w-4/5"],
    ["w-full", "w-full", "w-3/4"],
    ["w-11/12", "w-full", "w-2/3"],
    ["w-full", "w-5/6"],
];

/** Loading placeholder shaped like the Privacy Policy and Terms pages. */
export default function LegalPageSkeleton() {
    return (
        <div className="min-h-screen bg-[#050505]" role="status" aria-label="Loading page">
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#00d3f3]/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px]" />
            </div>

            <main className="relative z-10 max-w-4xl mx-auto px-6 py-12 md:py-20">
                {/* Back button */}
                <Bar className="h-10 w-28 rounded-full mb-12" />

                <div className="space-y-12">
                    {/* Header */}
                    <div className="border-b border-white/10 pb-8">
                        <Bar className="h-10 md:h-12 w-2/3 mb-6" />
                        <Bar className="h-4 w-40 mb-6" />
                        <div className="space-y-3">
                            <Bar className="h-5 w-full" />
                            <Bar className="h-5 w-full" />
                            <Bar className="h-5 w-3/5" />
                        </div>
                    </div>

                    {/* Sections */}
                    {SECTIONS.map((lines, i) => (
                        <div key={i}>
                            <Bar className="h-8 w-1/2 mb-6" />
                            <div className="space-y-3">
                                {lines.map((w, j) => (
                                    <Bar key={j} className={`h-5 ${w}`} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <span className="sr-only">Loading…</span>
        </div>
    );
}
