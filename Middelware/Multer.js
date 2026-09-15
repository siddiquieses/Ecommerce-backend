const multer = require('multer');
const {CloudinaryStorage } = require('multer-storage-cloudinary')
const  cloudinary = require('../config/cloudinary')

const storage = new CloudinaryStorage({
    cloudinary:cloudinary,
    params:{
        folder:'shopella-images',
        allowed_formarts:['jpg','jpeg','png','webp']
    }
})
const upload = multer({storage:storage})
module.exports=upload;