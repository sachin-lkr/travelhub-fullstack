import tokenBlacklistModel from "../models/blacklistModel.js";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js"
//user middleware
async function authUser(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Token not provided.",
    });
  }

  const isTokenBlacklisted = await tokenBlacklistModel.findOne({
    token,
  });

  if (isTokenBlacklisted) {
    return res.status(401).json({
      message: "token is invalid",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await userModel.findById(decoded.id).select("-password");
    if(!req.user){
      return res.status(401).json({message:"not authorized"})
    }

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid token.",
    });
  }
};

//admin middleware
const admin =(req,res,next)=>{
  if(req.user && req.user.role ==="admin"){
    next();
  }else{
    return res.status(403).json({message:"forbidden ,access  for only admin"})
  }
}

export {authUser,admin};
