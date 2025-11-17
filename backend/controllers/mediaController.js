import Media from "../models/Media.js";
import cloudinary from "../config/cloudinary.js";

// Upload media
export const uploadMedia = async (req, res) => {
  try {
    const { title } = req.body;
    const file = req.file;
    if (!file) return res.status(400).json({ message: "No file uploaded" });

    const type = file.mimetype.startsWith("video") ? "video" : "image";

    const result = await cloudinary.uploader.upload(file.path, {
      resource_type: type === "video" ? "video" : "image",
      folder: "gallery-app",
    });

    const media = await Media.create({
      user: req.user._id,
      url: result.secure_url,
      public_id: result.public_id,
      type,
      title,
    });

    res.status(201).json(media);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all media for logged-in user
export const getMedia = async (req, res) => {
  const media = await Media.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(media);
};

// Delete media
export const deleteMedia = async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) return res.status(404).json({ message: "Media not found" });

    await cloudinary.uploader.destroy(media.public_id, {
      resource_type: media.type === "video" ? "video" : "image",
    });

    await media.remove();
    res.json({ message: "Media deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
