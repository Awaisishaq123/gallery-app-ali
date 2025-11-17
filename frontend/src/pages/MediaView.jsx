import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

function MediaView() {
  const { id } = useParams();
  const [media, setMedia] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMedia = async () => {
      const { data } = await axiosInstance.get("/media");
      setMedia(data);
      const idx = data.findIndex((m) => m._id === id);
      setCurrentIndex(idx >= 0 ? idx : 0);
    };
    fetchMedia();
  }, [id]);

  const prev = () => setCurrentIndex((i) => (i === 0 ? media.length - 1 : i - 1));
  const next = () => setCurrentIndex((i) => (i === media.length - 1 ? 0 : i + 1));

  if (!media.length) return null;

  const currentMedia = media[currentIndex];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center">
      <button
        onClick={() => navigate("/dashboard")}
        className="absolute top-4 right-4 text-white text-xl"
      >
        Close
      </button>

      <button
        onClick={prev}
        className="absolute left-4 text-white text-3xl"
      >
        <FaArrowLeft />
      </button>

      {currentMedia.type === "image" ? (
        <img src={currentMedia.url} alt={currentMedia.title} className="max-h-full max-w-full rounded-md" />
      ) : (
        <video src={currentMedia.url} controls className="max-h-full max-w-full rounded-md" />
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

export default MediaView;
