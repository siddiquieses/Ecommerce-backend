const Categorymodel = require('../models/Category')

exports.createcategory = async (request, response) => {
    try {
        const { name, description } = request.body;

        const slug = name.toLowerCase().trim().replace(/\s+/g, '-')

        const existing = await Categorymodel.findOne({ name })
        if (existing) {
            return response.status(400).json({ sucess: false, message: 'category already exist' })
        }

        const category = await Categorymodel.create({
            name,
            description,
            slug
        })
        response.status(201).json({ sucess: true, data: category })
    }

    catch (error) {
        response.status(500).json({ sucess: false, message: error.message })
    }
}


exports.getcategory = async (request, response) => {
    try {
        const categories = await Categorymodel.find();
        response.status(201).json({ sucess: true, count: categories.length, data: categories })
    }
    catch (error) {
        response.status(500).json({ sucess: false, message: error.message });
    }
} 
exports.updatecategory= async (req,res)=>{
    try{
       const checkcategory = await Categorymodel.findByIdAndUpdate(req.params.id,req.body,{
        new:true,
        runValidators:true
       });
       if(!checkcategory){
        return res.status(404).json({sucess:false,message:"category doesnot exist"})
       }
       res.status(200).json({sucess:true,message:checkcategory});
    }
    catch(error)
    {
       res.status(400).json({sucess:false,message:error.message});
    }
}

exports.deletecategory =async(req,res)=>{
try{
   const category = await Categorymodel.findByIdAndDelete(req.params.id);
    if(!category){
        res.status(400).json({
            sucess:false,message:"category not found"
        })
    }
    res.status(200).json({sucess:true,message:"CATEGORY DELETED SUCESSFULLY SEE MONGODB"})
}

catch(error){
 res.status(400).json({sucess:false,message:error.message})
}
 
}

exports.getsinglecategory = async (req, res) => {
    try {
        const category = await Categorymodel.findById(req.params.id);
        if (!category) {
            return res.status(404).json({ sucess: false, message: "category not found" });
        }
        res.status(200).json({ sucess: true, data: category });
    }
    catch (error) {
        res.status(500).json({ sucess: false, message: error.message });
    }
}