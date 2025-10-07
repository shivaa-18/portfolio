import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";


const getUploader = (folderName) => {
  const storage = new CloudinaryStorage({
    cloudinary,
    params: {
      folder: folderName,
      allowed_formats: ["jpg", "jpeg", "png", "avif", "webp"],
      transformation: [{ width: 500, height: 500, crop: "limit" }],
      public_id: (req, file) => `${folderName}-${Date.now()}`,
    },
  });

  return multer({ storage });
};

export default getUploader;