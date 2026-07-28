var db = require('./db');

var getProductById = (id) => {
    var query = "select * from ecommerce.product where Id =" + id+";";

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

var getAllProduct = () =>{
    var query = "select * from ecommerce.product;";
    
    return new Promise((resolve,reject)=>{
        db.query(query,(err,result)=>{
            if(err){
                reject(err);
            }
            else{
                resolve(result);
            }
        })
    })
    
}

var addProduct = (name,cost,image) =>{
    var query = "insert into ecommerce.product (Name,Cost,Image) values (?,?,?)";
    return new Promise((resolve,reject)=>{
        db.query(query,[name,cost,image],(err,result)=>{
            if(err){
                reject(err);
            }
            else{
                resolve(result);
            }
        })
    })   
}

var deleteProduct = (id) =>{
    var query = "delete from ecommerce.product where Id = ?";
    return new Promise((resolve,reject)=>{
        db.query(query,[id],(err,result)=>{
            if(err){
                reject(err);
            }
            else{
                resolve(result);
            }
        })
    })
}

var updateProduct = (id,name,cost,image) =>{
    var query = "update ecommerce.product set Name = ? , Cost = ? , Image = ? where Id = ?";
    return new Promise((resolve,reject)=>{
        db.query(query,[name,cost,image,id],(err,result)=>{
            if(err){
                reject(err);
            }
            else{
                resolve(result);
            }
        })
    })
}

module.exports.getProductById = getProductById;
module.exports.getAllProduct = getAllProduct;
module.exports.addProduct = addProduct;
module.exports.deleteProduct = deleteProduct;
module.exports.updateProduct = updateProduct;
