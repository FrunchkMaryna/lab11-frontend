import { createContext, useContext, useEffect, useState } from "react";
import {
  getAllLights,
  incrementClick as apiIncrementClick
} from "../../googleapp";

const TrafficLightsContext = createContext();

export function TrafficLightsProvider({ children }) {
  const [lights, setLights] = useState([]);

  // Завантажуємо дані з Google API
  useEffect(() => {
    loadLights();
  }, []);

  const loadLights = async () => {
    try {
      const data = await getAllLights();
      setLights(data);
    } catch (err) {
      console.error("API load error:", err);
    }
  };

  // Локальне + API збільшення clickcount
  const incrementClick = async (id) => {
    // локально оновлюємо
    setLights((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, clickcount: l.clickcount + 1 } : l
      )
    );

    // оновлюємо в Google API
    try {
      await apiIncrementClick(id);
      await loadLights(); // обов’язково — щоб стан не відставав
    } catch (err) {
      console.error("Increment API error:", err);
    }
  };

  return (
    <TrafficLightsContext.Provider value={{ lights, incrementClick }}>
      {children}
    </TrafficLightsContext.Provider>
  );
}

export function useTrafficLights() {
  return useContext(TrafficLightsContext);
}
