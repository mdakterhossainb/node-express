import {registerService} from "../services/UsersService";

// register controller
export const registerController = async (req, res) => {
    let result = await registerService(req, res);
    return res.json(result);
};
