import React, { useEffect, useState, useContext } from "react";
import axiosInstance from "../api/axiosInstance";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaUpload } from "react-icons/fa";
import Navbar from "../components/Navbar";
import MediaCard from "../components/MediaCard";
import Carousel from "../components/Carousel";

function Dashboard() {
  const { user } = useContext(AuthContext);
  const [media, setMedia] = useState([]);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [carouselOpen, setCarouselOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const navigate = useNavigate();

  const fetchMedia = async () => {
    try {
      const { data } = await axiosInstance.get("/media");
      setMedia(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (!user) navigate("/");
    else fetchMedia();
  }, [user]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Select file first");
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    try {
      await axiosInstance.post("/media", formData);
      setFile(null);
      setTitle("");
      fetchMedia();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/media/${id}`);
      fetchMedia();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDownload = (url) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = "media";
    link.click();
  };

  const openCarousel = (index) => {
    setStartIndex(index);
    setCarouselOpen(true);
  };

  return (
    <>
      <Navbar />
      <div className="p-6 bg-gray-100 min-h-screen">
        {/* Upload Form */}
        <form
          onSubmit={handleUpload}
          className="flex gap-4 mb-6 items-center"
        >
          <input
            type="text"
            placeholder="Title"
            className="px-3 py-2 border rounded-md flex-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="file"
            className="px-3 py-2 border rounded-md"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-green-600"
          >
            <FaUpload /> Upload
          </button>
        </form>

        {/* Media Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {media.map((m, idx) => (
            <MediaCard
              key={m._id}
              media={m}
              onDelete={() => handleDelete(m._id)}
              onDownload={() => handleDownload(m.url)}
              onClick={() => openCarousel(idx)}
            />
          ))}
        </div>

        {/* Carousel */}
        {carouselOpen && (
          <Carousel
            mediaList={media}
            startIndex={startIndex}
            onClose={() => setCarouselOpen(false)}
          />
        )}
      </div>
    </>
  );
}

export default Dashboard;
