const {authorized}=require('./_auth');
const bank=require('../questions.json');
module.exports=async(req,res)=>{
 if(!authorized(req))return res.status(401).json({error:'Access code required'});
 res.setHeader('Cache-Control','no-store');
 return res.status(200).json(bank);
};
