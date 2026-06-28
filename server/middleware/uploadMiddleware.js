const upload = require('../config/multer');

// expects <input type="file" name="image" />
module.exports = upload.single('image');

