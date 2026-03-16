const User =  require("../model/users")
const bcrypt = require("bcrypt")
const signup =  async(req , res)=>
{
      try
      {
          const {email,password,name,mobile,password2} = req.body;
          if(!email || !password || !name || !mobile || !password2)
          {
            return res.status(400).json({message:"Please provide all the details..."})
          }
          if(password!=password2)
          {
            return res.status(400).json({message:"Passwords not matched..."});
          }
          const user =  await User.findOne({email:email})
          {
            if(user)
            {
                 return res.status(400).json({message:"Email already exits... Please login or try another email."})
            }
            else
            {
                  const passwordhash =  await bcrypt.hash(password,10);
                  const name1 =  name.trim();
                  const email1 =  email.trim();
                  const mobile1 = mobile;
                  const user =  new User({name:name1,email:email1,mobile:mobile1,password:passwordhash})
                  await user.save();
                  return res.status(200).json({message:"User Created Sucessfully..."})
            }
          }

      }
      catch(err)
      {
           return  res.status(500).json({message:"Internal Server Error.."})
      }

}
module.exports =  signup;