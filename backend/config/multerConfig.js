const multer = require('multer');
const MIME_TYPES = {
    'image/jpg': 'jpg',
    'image/jpeg': 'jpg',
    'image/png': 'png'
  };
  
const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, 'images/');
    }, 
    filename: (req, file, callback) => {
        const name = file.originalname.split(' ').join('_');
        const extension = MIME_TYPES[file.mimetype];
        callback(null, Date.now()+'.'+extension);
    }, 
    limits: { // The maximum size of the files that can be uploaded
        fileSize: 500 * 1024 * 1024, // 0.5 GB
      }
});

exports.singleImgUpload = function (inputName) {
    return multer({storage}).single(inputName);
}

exports.multipleImgUpload = function (inputName) {
    return multer({storage}).array(inputName);
}