const Image = require('../models/imagemodel')
// upload images
const uploadimages = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No image selected" })
        }
        const newimage = await Image.create({
            url: req.file.path,
            public_id: req.file.filename
        })
        res.status(201).json({
            message: "image uploaded Sucessfully",
            data: newimage
        })
    }
    catch (error) {
        res.status(500).json({ error: error.message })
    }
}
module.exports={uploadimages}