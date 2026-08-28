const { default: mongoose } = require('mongoose');
const mongose = require('mongoose');


const categoryschema =  new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
        description:{
            type:String,
         
        },
         slug:{
            type:String,
            unique:true,
           lowercase:true,
        },
        
},{timestamps:true})
module.exports = mongose.model('Category',categoryschema)