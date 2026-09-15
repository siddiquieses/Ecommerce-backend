const   dotenv= require('dotenv')
const express = require('express')
const connectDb= require('./config/db')
const cors = require('cors')


dotenv.config()
connectDb()

const apps = express()
apps.use(express.json());
apps.use(cors())

apps.use('/api/users',require('./routes/Userroutes'))
apps.use('/api/category',require('./routes/categoryroute'))
apps.use('/api/images',require('./routes/imageroute'))
apps.get('/',(request,response)=>{
   response.send('Api is running')
})

apps.listen(5000)