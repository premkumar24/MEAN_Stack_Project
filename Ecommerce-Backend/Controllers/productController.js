var productModel = require('../Models/productModel');

var getProductById = async (req, res) => {
    try {
        var productDetails = await productModel.getProductById(req.params.productId);
        if (productDetails) {
            return res.status(200).json(productDetails);
        }
        else {
            return res.status(200).json({ message: "Product has not exists, Please try click by Product Card" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error in getting Product Details , Try again Later !" });
    }

}

var getAllProduct = async (req, res) => {
    try {
        var products = await productModel.getAllProduct();
        if (products.length > 0) {
            products = products.map((items) => {
                return {
                    Id: items.Id,
                    Name: items.Name,
                    Cost: items.Cost,
                    Image: (items.Image).toString('base64')
                }
            })

            return res.status(200).json({ message: "Products are available", products });
        }
        else {
            return res.status(200).json({ message: "No product in our store", products });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error in getting Products , Try again Later !" });
    }
}

var addProduct = async (req, res) => {
    try {
        var { name, cost } = req.body;
        const image = req.file.buffer;
        await productModel.addProduct(name, cost, image);
        return res.status(200).json({ message: "Product added Successfully !" });
    }
    catch {
        return res.status(500).json({ message: "Error in adding Products , Try again later" });
    }

}

var deleteProduct = async (req, res) => {
    try {
        var id = req.params.id;
        await productModel.deleteProduct(parseInt(id));
        return res.status(200).json({ message: "Product deleted Successfully" });
    }
    catch {
        return res.status(500).json({ message: "Error in deleting product , Try again Later" });
    }
}

var updateProduct = async (req, res) => {
    try {
        var { id, name, cost } = req.body;
        const image = req.file.buffer;
        await productModel.updateProduct(id, name, cost, image);
        return res.status(200).json({ message: "Product updated Successfully" });
    }
    catch (err) {
        return res.status(500).json({ message: "Error in updating product , Try again Later" + err });
    }

}


module.exports.getProductById = getProductById;
module.exports.getAllProduct = getAllProduct;
module.exports.addProduct = addProduct;
module.exports.deleteProduct = deleteProduct;
module.exports.updateProduct = updateProduct;