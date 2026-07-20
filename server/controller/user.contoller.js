import User from "../models/user.model.js"

export const getUser=async(req,res)=>{
    try{
      const userId=req.userId
      const user=await User.findById(userId)
      if(!user){
        return res.status(404).json({
            message:"user not found"
        })
      }
      return res.status(200).json(user)        
     
    }catch(err){
        return res.status(500).json({ 
            message:"error occurred while fetching user"
        })
    }
}