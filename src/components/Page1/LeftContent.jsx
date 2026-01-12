import React from "react";

const LeftContent = () => {
    return (
        <div className="space-y-6 max-w-xl">
            <span className="inline-block px-4 py-1 rounded-full bg-black text-white text-xs font-medium">
                TARGET AUDIENCE
            </span>

            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Prospective
                <br /> Customer
            </h1>

            <p className="text-gray-600 text-sm leading-relaxed">
                We help brands identify, attract, and engage prospective customers
                using data-driven digital strategies, creative storytelling,
                and targeted platforms that increase visibility, build trust,
                and drive long-term business growth.
            </p>

            <button className="inline-flex items-center gap-2 px-6 py-3
                bg-gray-900 text-white rounded-xl text-sm font-medium
                hover:bg-gray-800 transition shadow-lg">
                Explore Platform →
            </button>
        </div>
    );
};

export default LeftContent;
