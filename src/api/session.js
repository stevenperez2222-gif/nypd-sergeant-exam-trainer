const {authorized}=require('./_auth');module.exports=(req,res)=>res.status(200).json({authorized:authorized(req)});
