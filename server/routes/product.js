const express = require('express')
const addProduct = require('../controllers/addProduct')
const fileUpload = require('../middleware/uploadFile')
const getProduct = require('../controllers/getProduct')
const serverUrl = require('../middleware/serverUrl')
const updateProduct = require('../controllers/updateProduct')
const deleteProduct = require('../controllers/deleteProduct')
const getSingleProduct = require('../controllers/getSingleProduct')

const router = express.Router()
router.post('/add' ,fileUpload(), addProduct)
router.get('/get' ,serverUrl, getProduct)
router.put('/update', fileUpload(), updateProduct)
router.delete('/delete', deleteProduct)
router.get('/single' , serverUrl , getSingleProduct)

module.exports = router