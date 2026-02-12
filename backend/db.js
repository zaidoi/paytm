const mongoose = require('mongoose')

mongoose.connect()

const userSchema = new Schema({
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


 const User = mongoose.model('User',userSchema);

 module.exports = {
    User
 }