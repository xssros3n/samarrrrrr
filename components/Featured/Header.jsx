import { a, useSpring } from "@react-spring/web";
import { Trail } from "./TrailText";
import React, { useEffect, useState } from "react";

const Header = () => {
  const [open, set] = useState();

  useEffect(() => {
    set(true);
  }, []);

  const [horizontal, api] = useSpring(() => ({ from: { transform: 'translateX(0%)' } }));

  const horizontalCallback = open => api.start({ transform: `translateX(${open ? '20%' : '0%'})` });
  return (
    <div className="w-full z-10 relative px-5 md:px-0 md:pl-6 font-semibold text-3xl sm:text-5xl md:text-[9rem] text-center md:text-left leading-tight md:leading-none pt-6 md:pt-0" style={{ letterSpacing: "-0.07em" }}>
      <Trail callback={horizontalCallback}>
        <a.div className="flex justify-center md:justify-start flex-wrap md:flex-nowrap" style={horizontal}>
          <div>Crafting&nbsp;</div>
          <div>Visual&nbsp;</div>
        </a.div>
        <div className="flex justify-center md:justify-start flex-wrap md:flex-nowrap">
          <div>Stories&nbsp;</div>
        </div>
      </Trail>
    </div>
  );
};

export default Header;
