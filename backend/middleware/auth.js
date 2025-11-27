const jwt = require('jsonwebtoken');
const User = require('../models/User');
module.exports = async (req,res,next)=>{
const token = req.header('Authorization')?.replace('Bearer ','');
if(!token) return res.status(401).json({msg:'No token'});
try{
const dec = jwt.verify(token, process.env.JWT_SECRET);
req.user = await User.findById(dec.id).select('-password');
next();
}catch(err){
res.status(401).json({msg:'Token invalid'})
}
}