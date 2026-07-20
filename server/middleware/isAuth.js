import jwt from "jsonwebtoken"
const isAuth=async (req,res,next)=>{
    try{
        const token=req.cookies.token
          
        // (req.cookies)
        if(!token){
            return res.status(404).json({
                message:"token not found"
            })
        }

        let verify=await jwt.verify(token,process.env.JWT_SECRET_KEY)
       
        if(!verify){
            return res.status(400).json({
                message:"token verification failed"
            })
        }
        req.userId=verify.userId
        next()
    }catch(err){
        return res.status(500).json({
            message:"error occurred while checking authentication"
        })
    }
}
export default isAuth