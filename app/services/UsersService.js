import UserModel from "../model/UsersModel.js";

export const registerService = async (req, res) => {
    try {
        let reqBody = req.body;
        let data = await UserModel.creat(reqBody);
        return {status: true, data};
    } catch (error) {
        return {status: false, error: error.toString()};
    }
};
