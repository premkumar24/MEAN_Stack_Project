var db = require('./db');

var getOrder = (id) => {
    var query = "select a.Name as ProductName , b.ProductCost as ProductCost, b.Quantity as Quantity, c.createdAt as OrderedAt from ecommerce.product a join ecommerce.orderItems b join ecommerce.orders c where a.Id = b.ProductId and b.OrderId = c.Id and c.UserId = ?";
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

var addOrders = (userId, TotalCost) => {

    var query = "insert into ecommerce.orders (UserId , TotalCost, Is_delivered) values (?,?,?)";
    return new Promise((resolve, reject) => {
        db.query(query, [userId, TotalCost,false], (err, result) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(result);
            }
        })
    })
}

var addOrderItems = (orderId, orderItems) => {
    orderItems = orderItems.map((items) => {
        return [orderId, items.Cost, items.Quantity, items.ProductId]
    })
    var query = "insert into ecommerce.orderItems (OrderId , ProductCost, Quantity, ProductId) values ?";
    return new Promise((resolve, reject) => {
        db.query(query, [orderItems], (err, result) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(result);
            }
        })
    })
}

module.exports.getOrder = getOrder;
module.exports.addOrders = addOrders;
module.exports.addOrderItems = addOrderItems;