import React from "react";
import { RiArrowRightUpLine } from "react-icons/ri";

const Rightcardcontent = ({ tag = "Satisfied", intro }) => {
    return (
        <div className="absolute inset-0 z-10 flex flex-col justify-between p-4">

            {/* Top badge */}
            <div className="h-8 w-8 rounded-full bg-white/90 text-black text-sm font-semibold flex items-center justify-center">
                1
            </div>

            {/* Bottom content */}
            <div className="text-white space-y-2">
                <p className="text-xs leading-relaxed max-w-md">
                    {intro ||
                        "Innovative growth driven by creativity, trust, simplicity, collaboration, technology, and purpose."}
                </p>

                <button className="inline-flex items-center gap-1 px-3 py-1 text-xs bg-white/90 text-black rounded-md hover:bg-white transition">
                    {tag}
                    <RiArrowRightUpLine />
                </button>
            </div>
        </div>
    );
};

export default Rightcardcontent;
