var db = require('./db');

var getCartByUserId = (userId) => {
    var query = "select b.Id,a.ID as ProductId, a.Name,a.Cost,a.Image,b.Quantity from ecommerce.product a join ecommerce.cart b where b.ProductId = a.Id and UserID = ?";
    return new Promise((resolve, reject) => {
        db.query(query, [userId], (err, result) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(result)
            }
        })
    })
}

var addToCart = (userId, productId, quantity) => {
    var query = "insert into ecommerce.cart (UserId,ProductId,Quantity) values (?,?,?)"
    return new Promise((resolve, reject) => {
        db.query(query, [userId, productId, quantity], (err, result) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(result)
            }
        })
    })
}

var removeCart = (id, obj) => {
    var query = `delete from ecommerce.cart where ${obj} = ?`;
    return new Promise((resolve, reject) => {
        db.query(query, [id], (err, result) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(result);
            }
        })
    })

}

module.exports.addToCart = addToCart;
module.exports.getCartByUserId = getCartByUserId;
module.exports.removeCart = removeCart;