var cartModel = require('../Models/cartModel');

var getCartByUser = async (req, res) => {
    try {
        var cartItems = await cartModel.getCartByUserId(req.params.id);
        if (cartItems.length > 0) {
            cartItems = cartItems.map((items) => {
                return {
                    Id: items.Id,
                    ProductId: items.ProductId,
                    Name: items.Name,
                    Cost: items.Cost,
                    Image: (items.Image).toString('base64'),
                    Quantity: items.Quantity
                }
            })
            return res.status(200).json({ message: "Cart Item exists", cartItems });
        }
        else {
            return res.status(200).json({ message: "Cart Item is empty", cartItems });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error in getting Cart Details" });
    }
}

var addToCart = async (req, res) => {
    try {
        var { userId, productId, quantity } = req.body;
        await cartModel.addToCart(userId, productId, quantity);
        return res.status(200).json({ message: "Cart Item has added" });
    } catch (error) {
        return res.status(500).json({ message: "Error in adding Cart , Try again later !" });
    }
}

var removeCart = async (req, res) => {
    try {
        var { id, obj } = req.query;
        await cartModel.removeCart(id, obj);
        return res.status(200).json({ message: "Cart Item Removed !" });
    } catch (error) {
        return res.status(500).json({ message: "Error in removing Cart , Try again Later !" })
    }
}

module.exports.getCartByUser = getCartByUser;
module.exports.addToCart = addToCart;
module.exports.removeCart = removeCart;