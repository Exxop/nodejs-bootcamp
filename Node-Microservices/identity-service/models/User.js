const mongoose = require('mongoose');
const argon2 = require('argon2');


// CREATE USER MODEL
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
},{ timestamps:  true});


// Hash the Password
userSchema.pre('save', async function(next){
    if(this.isModified('password')) {
        try{
            this.password = await argon2.hash(this.password)
        } catch(error){
            return next(error)
        }
    }
});

// Compare the Passwords
userSchema.methods.comparePassword = async function(candidatePassowrd){
    try{
        return await argon2.verify(this.password, candidatePassowrd)
    } catch(error){
        throw error
    }
};

// Indexings 
userSchema.index({ username : 'text'});

// Save the User Model
const User = mongoose.model('User', userSchema);

module.exports = User
