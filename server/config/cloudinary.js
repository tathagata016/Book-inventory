const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config({ 
        cloud_name: 'dqitvtscl', 
        api_key: '278844659772883', 
        api_secret: '_WKTFHt5yS9k1JKFYlaGN3v4b78' // Click 'View API Keys' above to copy your API secret
    });

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "book_images", // Cloudinary folder name
    allowed_formats: ["jpg", "jpeg", "png"],
    transformation: [{ width: 500, height: 750, crop: "limit" }],
  },
});

module.exports = { cloudinary, storage };
