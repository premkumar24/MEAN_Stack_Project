var orderModel = require('../Models/orderModel');

var getOrderById = async (req, res) => {
    try {
        var userId = req.params.id;
        var orders = await orderModel.getOrder(userId);
        if (orders.length > 0) {
            return res.status(200).json({ message: "Orders Exists", orders });
        }
        else {
            return res.status(200).json({ message: "No orders yet !", orders });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error in fetching Orders, Try again later !" });
    }
}

var addOrder = async (req, res) => {
    try {
        var { userId, TotalCost, orderItems } = req.body;
        const orders = await orderModel.addOrders(userId, TotalCost);
        console.log("orders "+orders.insertId)
        await orderModel.addOrderItems(orders.insertId, orderItems);
        return res.status(200).json({ message: "Order Placed Successfully !" })
    } catch (error) {
        return res.status(500).json({ message: "Error in placing Orders , Try again Later "+error })
    }
}

module.exports.getOrderById = getOrderById;
module.exports.addOrder = addOrder;
