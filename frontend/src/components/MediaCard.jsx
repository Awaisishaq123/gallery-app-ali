import React from "react";
import { FaTrash, FaDownload } from "react-icons/fa";

function MediaCard({ media, onDelete, onDownload, onClick }) {
  return (
    <div className="relative group">
      {media.type === "image" ? (
        <img
          src={media.url}
          alt={media.title}
          className="w-full h-48 object-cover rounded-md cursor-pointer"
          onClick={onClick}
        />
      ) : (
        <video
          src={media.url}
          className="w-full h-48 object-cover rounded-md cursor-pointer"
          onClick={onClick}
        />
      )}
      <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition">
        <button
          onClick={onDelete}
          className="bg-red-500 text-white p-1 rounded-md"
        >
          <FaTrash />
        </button>
        <button
          onClick={onDownload}
          className="bg-blue-500 text-white p-1 rounded-md"
        >
          <FaDownload />
        </button>
      </div>
    </div>
  );
}

export default MediaCard;
