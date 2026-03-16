const user =  require('../model/users')
const bcrypt =  require("bcrypt")
const jwt =  require("jsonwebtoken")
const dotenv =  require("dotenv")
dotenv.config()
const encrypt_key = process.env.encrypt_key;
const loginuser =  async(req,res)=>
{
      try
      {
        const {email,password} = req.body;
        if(!email  || !password)
        {
           return  res.status(400).json({message:"Please provide email and password.."})
        }

        const user1 = await user.findOne({email:email})
        if(user1)
        {
            const pass = await  bcrypt.compare(password,user1.password)
            if(pass)
            {
                  const token = jwt.sign({user:{id:user1._id,email:user1.email}},encrypt_key,{expiresIn:'7d'});
                  res.cookie("token",token,{httpOnly:true,secure:true,sameSite:"strict",maxAge:7*24*60*60*1000});
                  return  res.status(200).json({message:"User logged in sucessfully.."})

            }
            else
            {
                return   res.status(400).json({message:"Invalid credentials.."})
            }
        }
        else
        {
            return res.status(400).json({message:"User not found.."})
        }

      }
      catch(err)
      {
            return res.status(500).json({message:"Internal Server Error"})
      }
}
module.exports =  loginuser;