
import React from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

const Page1content = ({ users }) => {
    return (
        <section className="relative z-10 max-w-7xl mx-auto px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <LeftContent />
                <RightContent users={users} />
            </div>
        </section>
    );
};

export default Page1content;
