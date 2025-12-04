import { useEffect } from "react";
import Light from "./Light";
import { useTrafficLights } from "../context/TrafficLightsContext.jsx";

const TrafficLights = ({ direction = "vertical", onStatsChange }) => {
  const { lights, incrementClick } = useTrafficLights();
  const isVertical = direction === "vertical";

  
  const handleClick = (id) => {
    incrementClick(id);
  };

  useEffect(() => {
    if (!lights.length) return;

    const stats = {
      red: lights.find((l) => l.color === "red")?.clickcount || 0,
      yellow: lights.find((l) => l.color === "yellow")?.clickcount || 0,
      green: lights.find((l) => l.color === "green")?.clickcount || 0,
    };

    onStatsChange(stats);
  }, [lights, onStatsChange]); 

  return (
    <div className={`p-6 bg-neutral rounded-box shadow-2xl flex gap-4 items-center justify-center ${isVertical ? 'flex-col w-32' : 'flex-row w-auto'}`}>
      {lights.map((light) => (
        <Light
          key={light.id}
          tlColor={light.color}
          onClick={() => handleClick(light.id)}
        />
      ))}
    </div>
  );
};

export default TrafficLights;