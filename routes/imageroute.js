const route= require('express').Router()
const upload = require('../Middelware/Multer')
const {uploadimages}= require('../controllers/imagecontroller')

route.post('/upload',upload.single('image'), uploadimages)


module.exports=route