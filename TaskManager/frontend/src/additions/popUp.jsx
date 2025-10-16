import React, { useEffect, useState } from "react";
import "./additions.css";

export function PopUp({ alert, duration = 3000 }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  if (!visible) return null;

  return <div className="popup">{alert}</div>;
}
