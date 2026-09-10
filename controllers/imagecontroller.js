// Sirf image upload handle karne wala controller

const uploadimage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No image file provided" });
        }

        res.status(200).json({
            message: "Image uploaded successfully",
            filename: req.file.filename,
            path: `/uploads/${req.file.filename}`
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { uploadimage };