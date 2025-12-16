import { useEffect } from "react";

export default function Snowfall() {
  useEffect(() => {
    const snow = document.createElement("div");
    snow.className = "snow";
    document.body.appendChild(snow);
  }, []);

  return null;
}
