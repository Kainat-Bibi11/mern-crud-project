const serverUrl = (req,res,next)=>{

    // console.log(req.protocol)
    const protocol = req.protocol
    const host = req.get('host')
    const domain = protocol+'://'+host+ '/'
    // console.log(domain)
    req.domain = domain
    next()
}
module.exports = serverUrl