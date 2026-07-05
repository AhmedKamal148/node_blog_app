import BaseController from '../../../../App/Http/Controllers/BaseController.js';
import {User} from "../../../User/Database/Models/User.js";
import {sequelize} from "../../../../Config/database.js";
import {Op} from "sequelize";

/**
 * Blog Controller
 */
class AuthController extends BaseController {

    async register(req, res) {
        const t = await sequelize.transaction();

        try {
            const {first_name, last_name, email, password, phone} = req.body;

            const userCreated = await User.create({
                first_name,
                last_name,
                phone,
                email,
                password,
            }, {transaction: t})


            await t.commit();
            res.json({message: 'User registered successfully', user: userCreated, post: post});

        } catch (err) {
            await t.rollback();

            res.json({error: err});

        }


    }


    async login(req, res) {
        const {email, password} = req.body;


        const loggedInUser = await User.findOne({
            where: {
                [Op.or]: [
                    {email},
                    {password}
                ],

            },
        })

        return res.json({message: 'User logged in successfully', user: loggedInUser});
    }


}

// Create a single instance to be used across the app
const authController = new AuthController();
export default authController;



