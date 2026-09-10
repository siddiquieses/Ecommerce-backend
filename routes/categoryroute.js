const express = require('express');
const router = express.Router();
const {
    createcategory,
    getcategory,
    updatecategory,
    deletecategory,
    getsinglecategory
} = require('../controllers/categorycontroller');

router.post('/create', createcategory);
router.get('/getcategory', getcategory);
router.get('/getcategory/:id', getsinglecategory);   // ⚠️ ye specific route upar rakhein
router.put('/:id', updatecategory);
router.delete('/:id', deletecategory);

module.exports = router;