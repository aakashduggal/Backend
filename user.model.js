import mongoose, { Schema } from 'mongoose'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

const userSchema = new Schema({
  
   username: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    index: true,
    lowercase: true
   },

   email: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    lowercase: true
   },

   fullname: {
    type: String,
    required: true,
    trim: true,
    index: true
   },

   avatar: {
    type: String,
    requird: true
   },

   coverImage:{
    type: String
   },

   watchHistory:[
    {
        type: Schema.Types.ObjectId,
        ref: "Video"
    }
   ],

   password:{
    type: String,
    requird: [true, "password is requird"]
   },

   refreshToken:{
    type: String
   }

},{timestamps: true})

userSchema.pre("save", async function(next){
    if(!this.ismodified ("password")) return next()
    this.password = await bcrypt.hash(this.password, 10)
    next()
} )

userSchema.methods.ispasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password)
} 

userSchema.methods.generateAccessToken = function () {
    return jwt.sign({
        _id : this.id,
        username : this.username,
        email : this.email,
        fullname : this.fullname
    },

        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
)
}

userSchema.methods.generateRefreshToken = function () {
    return jwt.sign({
        _id : this.id,
  
    },

        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
)

}


export const User = mongoose.model("User", userSchema)