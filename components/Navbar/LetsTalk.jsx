import React from "react";
import { useSpring, animated } from "@react-spring/web";

// Same address used in `Contact` and `SiteFooter`. If any of these change,
// keep all three places in sync.
const WHATSAPP_URL = "https://wa.me/917877175616?text=Hi%20Samar!%20I%20saw%20your%20portfolio%20and%20I'm%20interested%20in%20discussing%20a%20video%20editing%20project%20with%20you.";

// "LET'S TALK" was previously a mailto link. It now opens WhatsApp
// straight to a pre-filled message for new clients.
const LetsTalk = () => {
  const [springs, api] = useSpring(() => ({
    from: { x: 0 },
    x: -10,
  }));

  const [opacitySprings, opacityApi] = useSpring(() => ({
    opacity: 1,
    x: 0,
  }));

  const [opacitySpringsReverse, opacityApiReverse] = useSpring(() => ({
    opacity: 0,
    x: -10,
  }));

  return (
    <a
      href={WHATSAPP_URL}
      aria-label="WhatsApp Samar"
      target="_blank"
      rel="noreferrer"
      className="nav_btn_lg nav_btn_dark flex items-center justify-center hover:bg-brblue py-6"
      onMouseEnter={() => {
        api.start({ x: 20 });
        opacityApi.start({ opacity: 0, x: 5 });
        opacityApiReverse.start({ opacity: 1, x: 3 });
      }}
      onMouseLeave={() => {
        api.start({ x: 0 });
        opacityApi.start({ opacity: 1, x: 0 });
        opacityApiReverse.start({ opacity: 0, x: -10 });
      }}
    >
      <animated.span style={opacitySpringsReverse} className="opacity-0">➔</animated.span>
      <animated.span style={springs}>LET'S TALK &nbsp;</animated.span>
      <animated.span style={opacitySprings}>&nbsp;•&nbsp;</animated.span>
    </a>
  );
};

export default LetsTalk;
