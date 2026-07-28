var profileModel = require('../Models/profileModel');

var getProfile = async (req, res) => {
    try {
        var profileDetails = await profileModel.getprofileById(req.params.userId);
        if (profileDetails) {
            return res.status(200).json(profileDetails);
        }
        else {
            return res.status(200).json({ message: "User has not exists, Please register" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error in getting profile Details , Try again Later !" });
    }

}

var updateProfile = async (req, res) => {
    try {
        var { userId, phone, email, address, name } = req.body
        await profileModel.updateProfile(userId, phone, email, address, name);
        return res.status(200).json({ message: "Profile details have updated successfully !" });
    } catch (error) {
        return res.status(500).json({ message: "Error in updating profiles , Try again Later !" });
    }
}

module.exports.getProfile = getProfile;
module.exports.updateProfile = updateProfile;