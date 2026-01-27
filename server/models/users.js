const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    name:{
        type:String
    },
    username:{
        type:String,
        unique:true
    },
    password:{
        type:String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})


userSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Usage
// const isMatch = await user.comparePassword('password123');



const User = mongoose.model('User', userSchema);
module.exports = User;