import React, { useState } from "react";

const initialItems = [
  {
    id: 1,
    title: "Boy fishing (anime)",
    image:
      "https://media.craiyon.com/2025-04-28/b3iwXf51TkiGTVwWhNSX1w.webp",
    likes: 2,
  },
  {
    id: 2,
    title: "Boy riding bicycle – 2201 (anime)",
    image:
      "https://media.craiyon.com/2025-04-08/Dm88-PThTwiE4FVLWb3rrA.webp",
    likes: 5,
  },
  {
    id: 3,
    title: "Kid flying on toy car",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhIpqEjWGojoM12kR33gZF9JLhphiy5IAeGw&s",
    likes: 1,
  },
];

export default function VenmMini() {
  const [items, setItems] = useState(initialItems);
  const [liked, setLiked] = useState({});

  function toggleLike(id) {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
    setItems((prev) =>
      prev.map((it) =>
        it.id === id
          ? { ...it, likes: prev.find((p) => p.id === id).likes + (liked[id] ? -1 : 1) }
          : it
      )
    );
  }

  return (
   
    <div className="min-h-screen bg-white p-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div key={it.id} className="rounded-2xl overflow-hidden border">
              <div className="relative aspect-[4/3]">
                <img
                  src={it.image}
                  alt={it.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="p-3 flex items-center justify-between text-sm text-gray-700">
                <span className="truncate">{it.title}</span>
                <button
                  onClick={() => toggleLike(it.id)}
                  className={`ml-2 flex items-center gap-1 ${liked[it.id] ? "text-red-500" : "text-gray-400"}`}
                >
                  ♥<span className="text-xs">{it.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
