
import React from "react";
import Rightcontent from "./RightContent";
import Page2 from "../Page2/Page2"; // ✅ correct path

const Page1 = ({ users }) => {
    return (
        <div className="bg-[#0b0b0d] text-white">

            {/* ===== PAGE 1 SECTION ===== */}
            <section className="min-h-screen px-16 py-16">
                <div className="flex justify-between items-center mb-14">
                    <h2 className="text-sm tracking-widest uppercase text-white/80">
                        Target Audience
                    </h2>
                    <h2 className="text-sm tracking-widest uppercase text-white/80">
                        Digital Platform
                    </h2>
                </div>

                <h1 className="text-6xl font-semibold text-white/90 mb-14">
                    Prospective <br /> Customer
                </h1>

                <Rightcontent users={users} />
            </section>

            {/* ===== PAGE 2 SECTION (ATTACHED) ===== */}
            <section className="min-h-screen px-16 py-16 border-t border-white/10">
                <Page2 />
            </section>

        </div>
    );
};

export default Page1;
