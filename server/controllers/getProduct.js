const Product = require('../models/product');

const getProduct = async(req,res,next)=>{
    try {

        const list = await Product.find()

        const formatedList = list.map((item)=>{
         return{ ...item._doc , image:req.domain + item.image}
        })
        res.status(200).json({message:'success' , status:true , list:formatedList})
        
    } catch (error) {
        next(error)
    }
}

module.exports = getProduct;