import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// export default function printAPI() {
//     console.log(process.env.CLOUDINARY_CLOUD_NAME)
//     console.log(process.env.CLOUDINARY_API_KEY)
//     console.log(process.env.CLOUDINARY_API_SECRET)
// }

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "posts",        // folder in Cloudinary
        allowed_formats: ["jpg", "jpeg", "png"],
    },
});

const parser = multer({ storage });

export default parser;
