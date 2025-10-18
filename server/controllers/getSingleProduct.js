const Product = require('../models/product')

const getSingleProduct = async(req , res , next)=>{
    const productId = req.query.productId
    try {

        const findedProduct = await Product.findById(productId);
        if(!findedProduct){
            const error = new Error('no product found');
            error.statusCode = 400
            throw error
        }

        const formatedProduct = {...findedProduct._doc , image:req.domain + findedProduct.image}

        res.status(200).json({message:'success', status:true , product:formatedProduct})

        
    } catch (error) {
        next(error)
    }
}
module.exports = getSingleProduct