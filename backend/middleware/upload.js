import path from 'path';
import multer from 'multer';

const storage = multer.memoryStorage();


const fileFilter = (req, file, cb) => {
    const allowed = ['.jpeg', '.png', '.jpg', '.gif', '.pdf'];
    if (allowed.includes(path.extname(file.originalname).toLowerCase())) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type'), false);
    }
};
const upload = multer(
{
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 2* 1024 * 1024 } // 2MB limit
});

export default upload;
