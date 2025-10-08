const userModel = require('../models/user.model');


//this is creating a user based on userModel that we have created
module.exports.createUser = async({
    firstname,lastname,email,password
})=>{
    if(!firstname || !email || !password)
    {
        throw new Error('All fields are required')
    }
    const user = userModel.create({
        fullname:{
            firstname,
            lastname
        },
        email,
        password
    })
    return user;
}