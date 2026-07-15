/*const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new mongoose.Schema(
    {
      username: {
        type: String,
        required: true,
      },
      email: {
        type: String,
        required: true,
        unique: true,
      },
      password: {
        type: String,
        required: true,
      },
    },
    { timestamps: true } 
);
const UserModel = mongoose.model('users',UserSchema);
module.exports = UserModel;*/

/*const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    coins: {
      type: Number, 
      default: 0 // Ensure valid numbers only
    }
  },
  { timestamps: true }
);

const User = mongoose.model('users', UserSchema);
module.exports = User;*/
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new mongoose.Schema(
    {
      username: {
        type: String,
        required: true,
      },
      email: {
        type: String,
        required: true,
        unique: true,
      },
      password: {
        type: String,
        required: true,
      },
      totalCoins: { 
        type: Number, 
        default: 0 
      },
      coinsBreakdown: {
        easy: { type: Number, default: 0 },
        medium: { type: Number, default: 0 },
        hard: { type: Number, default: 0 }
      },
      resetPasswordToken: String,
      resetPasswordExpires: Date,
    },
    { timestamps: true } 
);
const UserModel = mongoose.model('users',UserSchema);
module.exports = UserModel;