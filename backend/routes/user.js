const express = require("express");
const router = express.Router();
const User = require("../db.js");
const jwt = require("jsonwebtoken");
const JWT_SECRET = require("../config.js");
const { SignupSchema, SigninSchema,updateBody } = require("../valdation.js");
const {authMiddleware} = require('../middleware.js')


router.post("/signup", async (req, res) => {
  const body = req.body;
  const { success } = SignupSchema.safeParse(body);
  if (!success) {
    return res.status(411).json({
      message: "Incorrect Inputs",
    });
  }

  const user = User.findOne({
    username: body.username,
  });

  if (user._id) {
    return res.status(411).json({
      message: "User already there",
    });
  }

  const dbUser = await User.create(body);
  const token = jwt.sign(
    {
      userId: dbUser._id,
    },
    JWT_SECRET,
  );

  res.json({
    message: "User created successfully",
    token: token,
  });
});

router.post("/signin", async (req, res) => {
  const body = req.body;
  const { success } = SigninSchema.safeParse(body);

  if (!success) {
    return res.json({
      message: "Invalid inputs",
    });
  }

  const user = await User.findOne({
    username: body.username,
    password: body.password,
  });
  if (!user._id) {
    return res.json({
      message: "Error whie logging in",
    });
  }
  const token = jwt.sign(
    {
      userId: user._id,
    },
    JWT_SECRET,
  );

  res.status(200).json({
    token: token,
  });
});

router.put("/",authMiddleware, async (req,res)=>{
  const {success} = updateBody.safeParse(req.body)
  if(!success){
    res.status(411).json({
      message:"Error while updating information"
    })
  }
  await User.updateOne({
    id:req.userId
  },req.body)
  res.json({
    message:'Updated successfully'
  })

})

router.get("/bulk",async(req,res)=>{
  const filter = req.query.filter || "";

  const users = User.find({
    $or:[{
        firstName:{
          "$regex":filter
        }
    },{
      lastName:{
        "$regex":filter
      }
    }]
  })

  res.json({
    user:users.map(user => ({
      username:user.username,
      firstName:user.firstName,
      lastName:user.lastName,
      _id:user._id
    })
    ) 
  })
})
module.exports = router;
