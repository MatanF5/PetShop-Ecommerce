const router = require("express").Router();
const User = require("../models/User");
const CryptoJS = require("crypto-js");
const jwt = require("jsonwebtoken");

//REGISTER
router.post("/register", async (req, res) => {
  const newUser = new User({
    username: req.body.username,
    email: req.body.email,
    password: CryptoJS.AES.encrypt(
      req.body.password,
      process.env.PASS_SEC
    ).toString(),
  });

  try {
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json(err);
  }
});

//LOGIN

router.post('/login', async (req, res) => {
    try{
        // Corrected field name to match UserSchema and used req.body.username
        const user = await User.findOne({ username: req.body.username }); 

        if (!user) {
            // Generic message for security: avoid revealing if username or password is wrong
            return res.status(401).json("Wrong username or password"); 
        }

        // Decrypt the stored password
        const bytes  = CryptoJS.AES.decrypt(user.password, process.env.PASS_SEC);
        const originalPassword = bytes.toString(CryptoJS.enc.Utf8);

        // Compare the decrypted password with the provided password
        if(originalPassword !== req.body.password) {
            // Generic message for security
            return res.status(401).json("Wrong username or password"); 
        }

        // If passwords match, generate an access token
        const accessToken = jwt.sign(
        {
            id: user._id,
            isAdmin: user.isAdmin,
        },
        process.env.JWT_SEC,
            {expiresIn:"300d"}
        );
  
        // Exclude password from the response
        const { password, ...others } = user._doc;  
        res.status(200).json({...others, accessToken});

    }catch(err){
        console.error("Login error:", err); // Log the actual error for debugging
        // Return a generic server error message
        res.status(500).json("Internal server error during login");
    }

});

module.exports = router;
