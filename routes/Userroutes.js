const express = require('express');
const routes = express.Router();
const {register,loginuser} = require('../controllers/usercontroller')

routes.post('/register',register)
routes.post('/login',loginuser)
module.exports=routes;