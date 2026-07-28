var db = require('../Models/db');
var bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');

var register = (req, res) => {
    var { name, email, phone, password, address } = req.body;
    var query = "select * from ecommerce.users where Email = ?";
    db.query(query, [email], async (err, result) => {
        if (err) return res.status(500).json({ message: "Unable to Register right Now , Try again later !" + err });
        else if (result.length > 0) return res.status(200).json({ message: "You have already Registered your account , Try to Login !" });
        else {
            var hashedPassword = await bcrypt.hash(password, 10)
            var query = "insert into ecommerce.users (Name,Email,Phone,Password,Address) values (?,?,?,?,?)";
            db.query(query, [name, email, phone, hashedPassword, address], (err, result) => {
                if (err) return res.status(500).json({ message: "Unable to Register right Now , Try again later !" + err });
                else {
                    return res.status(500).json({ message: "Successfully Registered your Account , Please Login !" });
                }
            })
        }
    })
}

var login = (req, res) => {
    var { email, password } = req.body;
    console.log(req.body);
    console.log("email " + email);
    console.log("password " + password);
    var query = "select * from ecommerce.users where Email = ?";
    db.query(query, [email], async (err, result) => {
        if (err) return res.status(500).json({ message: "Unable to Login right Now , Try again later !" + err });
        else if (result.length == 0) return res.status(200).json({ message: "You haven't Registered your account , Try to Register !" });
        else {
            var user = result[0];
            var hashedPassword = user.Password;
            var isCredentialsPass = await bcrypt.compare(password, hashedPassword);
            if (!isCredentialsPass) return res.status(200).json({ message: "Wrong Password !" });
            else {
                var token = jwt.sign({ id: user.Id, role: user.role ,name :user.Name}, process.env.JWT_SECRET_KEY, { expiresIn: "1h" });
                return res.status(500).json({ message: "Successful Login !", token });
            }
        }
    })
}

module.exports.login = login;
module.exports.register = register;