const mongoose = require('mongoose');


mongoose.connect('mongodb+srv://zaidbadgujar:halamadrid@cluster0.utvbocc.mongodb.net/paytm')

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        trim:true,
        minlength:3,
        maxLength:30
    },
    password:{
        type:String,
        required:true,
        minlength:6
    },
    firstName:{
        type:String,
        required:true,
        trim:true
    },
    lastName:{
        type:String,
        required:true,
        trim:true
    }
});

const accountSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    balance:{
         type:Number,
        required:true
    }
})

const Account = mongoose.model('Account',accountSchema)
 const User = mongoose.model('User',userSchema);

 module.exports = {
    User,
    Account
 }