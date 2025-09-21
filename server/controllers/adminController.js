import jwt from 'jsonwebtoken'


//Login Admin : /api/admin/login
export const adminLogin = async (req, res) => {
    try {
        const {email, password} = req.body;
    if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
        const token = jwt.sign({email}, process.env.JWT_SECRET, {expiresIn: "7d"});
    res.cookie('adminToken', token, {
            httpOnly:true ,  //prevent javascript to access cookie
            secure: process.env.NODE_ENV === 'production', //use secure cookie over https
            sameSite:process.env.NODE_ENV === 'production' ? 'none' : 'strict', //CSRF protection
            maxAge: 7*24*60*60*1000 //=7 days after cookie will be expired
        });
        return res.json({success:true, message:"Logged In"})
    }else{
        return res.json({success:false, message:"Invalid Credentials"})
    }
    } catch (error) {
        console.log(error.message)
        res.json({success:false, message:   error.message})
    }
}

//Seller Auth : /api/admin/is-auth

export const isAdminAuth = async (req, res) => {
    try {
        return res.json({success:true})
    } catch (error) {
         console.log(error.message)
        res.json({success:false, message:   error.message})
    }
}

//Logout Seller : /api/admin/logout

export const adminLogout = async (req, res) => {
   try {
    res.clearCookie('adminToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict'
    });
    return res.json({success:true, message:"Logged out"})
   } catch (error) {
     console.log(error.message)
        res.json({success:false, message: error.message})
   }
}
