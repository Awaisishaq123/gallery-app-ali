import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight, FaTimes } from "react-icons/fa";

function Carousel({ mediaList, startIndex = 0, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);

  const prev = () =>
    setCurrentIndex((i) => (i === 0 ? mediaList.length - 1 : i - 1));
  const next = () =>
    setCurrentIndex((i) => (i === mediaList.length - 1 ? 0 : i + 1));

  const currentMedia = mediaList[currentIndex];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-xl"
      >
        <FaTimes />
      </button>

      <button
        onClick={prev}
        className="absolute left-4 text-white text-3xl"
      >
        <FaArrowLeft />
      </button>

      {currentMedia.type === "image" ? (
        <img
          src={currentMedia.url}
          alt={currentMedia.title}
          className="max-h-full max-w-full rounded-md"
        />
      ) : (
        <video
          src={currentMedia.url}
          controls
          className="max-h-full max-w-full rounded-md"
        />
      )}

      <button
        onClick={next}
        className="absolute right-4 text-white text-3xl"
      >
        <FaArrowRight />
      </button>
    </div>
  );
}

export default Carousel;
