const Product = require('../models/product')
const path = require('path')
const fs = require('fs')

const updateProduct = async(req,res,next)=>{

const productId = req.query.productId
const {name,price,stock,detail} = req.body
try {

    const findedProduct = await Product.findById(productId)
    if(!findedProduct){
        const error  = new Error('invalid product id')
        error.statusCode = 400
        throw error
    }

    if(req.file){
        fs.unlink(path.join(process.cwd()+'/'+findedProduct.image),(error)=>{
            console.log(error)
        })
    }

    findedProduct.name = name
    findedProduct.price = price
    findedProduct.stock = stock
    findedProduct.detail = detail
    findedProduct.image = req.file ? req.file.path : findedProduct.image

    const savedProduct = await findedProduct.save()

    res.status(200).json({message:'product updated successfully' , status:true})
    
} catch (error) {
    next(error)
}

}
module.exports = updateProduct