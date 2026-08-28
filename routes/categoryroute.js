const route = require('express').Router();
// const route = express.Router()
const {createcategory,getcategory,updatecategory,deletecategory} = require('../controllers/categorycontroller');

route.post('/create',createcategory)
route.get('/getcategory',getcategory)
route.put('/:id',updatecategory)
route.delete('/:id',deletecategory)
module.exports = route;