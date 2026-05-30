const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register the User
const registerUser = asyncHandler(async (req, res) => {
    console.log('Registering user');
    const { username, email, password } = req.body;
    if(!username || !email || !password){
        res.status(400);
        throw new Error("All fields are mandatory!");
    }
    const userAvailable = await User.findOne({ email });
    if(userAvailable){
        res.status(400);
        throw new Error("User already exists!");
    }
    console.log('Creating user');
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Hashed password is : ", hashedPassword);

    // Create the user
    const user = await User.create({
        username,
        email,
        password: hashedPassword
    });
    console.log(`User created ${user}`);
    if(user){
        return res.status(201).json({ _id: user.id, email: user.email });
    } else {
        res.status(400);
        throw new Error("User data is not valid");
    }
});

// Login the User
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if(!email || !password){
        res.status(400);
        throw new Error("Email and password are mandatory!");
    }
    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      const accessToken = jwt.sign(
        {
          user: {
            username: user.username,
            id: user.id,
            email: user.email,
          },
        },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" },
      );
      res.status(200).json({ accessToken });
    } else {
      res.status(401);
      throw new Error("Invalid email or password");
    }
});

// Current User
const currentUser = asyncHandler(async (req, res) => {
    console.log('44');
    res.json(req.user);

});

module.exports = {
    registerUser    ,
    loginUser,
    currentUser
}
