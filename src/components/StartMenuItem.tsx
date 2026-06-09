import { useState } from "react";

const StartMenuItem = () => {
  const [active, setActive] = useState("start");

  const items = [
    { id: "start", label: "Start" },
    { id: "tours", label: "Tours" },
    { id: "articles", label: "Articles" },
    { id: "about", label: "About us" },
  ];

  return (
    <div className="flex flex-col gap-2 mb-4">
      {items.map((item) => {
        const isActive = active === item.id;

        return (
          <span
            key={item.id}
            onMouseEnter={() => setActive(item.id)}
            className={`font-manuale text-2xl font-medium cursor-pointer transition ${
              isActive
                ? "text-white drop-shadow-[0_0_10px_white]"
                : "text-gray-300"
            }`}
          >
            {item.label}
          </span>
        );
      })}
    </div>
  );
};

export default StartMenuItem;