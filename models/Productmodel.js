const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String
    },
    image: {
        type: String   // image ka path/filename store hoga
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',   // Category model se link ho raha hai
        required: true
    }
}, { timestamps: true });
module.exports = mongoose.model('Product', productSchema);