import React from "react";
import Rightcard from "./Rightcard";

const RightContent = ({ users }) => {
    return (
        <div className="flex gap-10 overflow-x-auto pb-10 scrollbar-hide">
            {users.map((user, index) => (
                <Rightcard
                    key={index}
                    index={index + 1}
                    img={user.img}
                    tag={user.tag}
                />
            ))}
        </div>
    );
};

export default RightContent;
