import React, { useEffect, useMemo } from "react"; 
import PropTypes from "prop-types";
import { motion, useAnimation } from "framer-motion";

const BLINK_DURATION = 0.6;
const BLINK_COUNT = 2;
const BRIGHTNESS_ON = "brightness(1.5)";
const BRIGHTNESS_BLINK = "brightness(3)";
const OPACITY_ON = 1;
const OPACITY_OFF = 0.3;
const OPACITY_BLINK = 0.5;

const INACTIVE_COLOR = "#4b5563"; 

const filterKeyframes = [];
const opacityKeyframes = [];
const timesKeyframes = [];
const phases = BLINK_COUNT * 2 + 1;
for (let i = 0; i < phases; i++) {
  const progress = i / (phases - 1);
  const isBlinkPhase = i % 2 === 0 && i < phases - 1;
  filterKeyframes.push(isBlinkPhase ? BRIGHTNESS_BLINK : BRIGHTNESS_ON);
  opacityKeyframes.push(isBlinkPhase ? OPACITY_BLINK : OPACITY_ON);
  timesKeyframes.push(progress);
}
filterKeyframes[filterKeyframes.length - 1] = BRIGHTNESS_ON;
opacityKeyframes[opacityKeyframes.length - 1] = OPACITY_ON;

const Light = ({ tlColor = INACTIVE_COLOR, onClick }) => {
  const controls = useAnimation();
  const isActive = tlColor !== INACTIVE_COLOR;

  const lightVariants = useMemo(() => ({
    off: {
      opacity: OPACITY_OFF,
      filter: "brightness(1)",
      backgroundColor: INACTIVE_COLOR
    },
    on: {
      opacity: OPACITY_ON,
      filter: BRIGHTNESS_ON,
      backgroundColor: tlColor 
    }
  }), [tlColor]);

  useEffect(() => {
    if (isActive) {
      controls.set(lightVariants.on); 
    } else {
      controls.set(lightVariants.off);
    }
  }, [isActive, tlColor, controls, lightVariants]); 

  const handleClick = async () => {
    if (onClick) {
      onClick();
    }

    if (isActive) { 
      await controls.start({
        backgroundColor: tlColor, 
        filter: filterKeyframes,
        opacity: opacityKeyframes,
        transition: {
          duration: BLINK_DURATION,
          times: timesKeyframes,
          ease: "easeInOut"
        }
      });
      controls.set(lightVariants.on); 
    }
  };

  return (
    <motion.div
     
      className="w-16 h-16 rounded-full border-4 border-base-300 shadow-inner cursor-pointer hover:shadow-lg transition-shadow duration-300"
      onClick={handleClick} 
      animate={controls}
      initial={isActive ? lightVariants.on : lightVariants.off} 
    />
  );
};

Light.propTypes = {
  tlColor: PropTypes.string,
  onClick: PropTypes.func,
};

export default Light;