const {clearCookie}=require('./_auth');module.exports=(req,res)=>{clearCookie(res);res.status(200).json({ok:true})};
