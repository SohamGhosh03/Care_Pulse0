import multer from "multer";

// Store files in memory (or you can use diskStorage)
const storage = multer.memoryStorage();
const upload = multer({ storage });

export default upload;