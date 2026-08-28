const mongose = require('mongoose')


const connectdb = async () => {
    try {
        await mongose.connect(process.env.MONGO_URL)
        console.log("mongodb connected sucessfully")
    }
    catch (error) {
        console.error("mongdb  connection failed".error.message)
       process.exit(1)
    }
}

module.exports=connectdb;