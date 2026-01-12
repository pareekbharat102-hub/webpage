
import React from "react";
import Rightcardcontent from "./Rightcardcontent";

const Rightcard = ({ img, tag, intro, active }) => {
    return (
        <div className={`
  relative h-[340px]
  min-w-[280px] sm:min-w-[360px] lg:min-w-[420px]
  shrink-0 rounded-3xl overflow-hidden
  snap-start card-glow
  transition-all duration-300
  ${active ? "scale-[1.05]" : "opacity-95"}
  hover:scale-[1.03]
`}>

        >
            <img
                src={img}
                alt="Brand visual"
                className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            <Rightcardcontent tag={tag} intro={intro} />
        </div>
    );
};

export default Rightcard;
