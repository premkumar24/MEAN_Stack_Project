var db = require('./db');

var getProfile = (userId) => {
    var query = "select * from ecommerce.user where Id =" + userId+";";

    return new Promise((resolve, reject) => {
        db.query(query, (err, result) => {
            if(err){
                reject(err);
            }
            else{
                resolve(result);
            }
        })
    })
}

var updateProfile = (userId,phone,email,address,name) =>{
    var query = "update eccommerce.user set Phone = ?, Email = ?, Address = ?, Name = ? where userId = ?";
    
    return new Promise((resolve,reject)=>{
        db.query(query,[phone,email,address,name,userId],(err,result)=>{
            if(err){
                reject(err);
            }
            else{
                resolve(result);
            }
        })
    })
    
}

module.exports.getProfile = getProfile;
module.exports.updateProfile = updateProfile;