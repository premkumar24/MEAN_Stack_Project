var jwt = require('jsonwebtoken');

var authMiddleware = (req, res, next) => {
    var token = req.header("Authorization");
    if(!token){
        return res.status(401).json({ message: "Access Denied, Please Login !" });
    }
    try {
        token = token.split(' ')[1];
        var decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.user = decoded;
        next();    
    } catch (err) {
        return res.status(400).json({ message: "Invalid Token !" });
    }
    

}

module.exports.authMiddleware = authMiddleware;