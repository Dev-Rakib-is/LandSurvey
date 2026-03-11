import { v2 as cloudinary } from "cloudinary";


cloudinary.config({
    cloude_name: process.env.CLOUD_NAME,
    cloude_api_key: process.env.CLOUD_API_KEY,
    cloude_api_secret: process.env.CLOUD_API_SECRET
});

export const uploadImage = async (filePath: string) => {
    return await cloudinary.uploader.upload(filePath, { folder: "myapp" });
}
