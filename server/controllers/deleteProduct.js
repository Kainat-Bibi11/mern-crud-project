const Product = require('../models/product')
const fs = require('fs')
const path = require('path')

const deleteProduct = async (req, res, next) => {
    const productId = req.query.productId
    try {
        const findedProduct = await Product.findById(productId)
        if (!findedProduct) {
            const error = new Error('invalid product id')
            error.statusCode = 400
            throw error
        }

        fs.unlink(path.join(process.cwd() + '/' + findedProduct.image), (error) => {
            console.log(error)
        })

        await Product.findByIdAndDelete(productId)

        res.status(200).json({message:'product deleted successfully',status:true})
    } catch (error) {
        next(error)
    }
}

module.exports = deleteProduct