import BaseController from '../../../../App/Http/Controllers/BaseController.js';

/**
 * User Controller
 */
class UserController extends BaseController {

    async update(req, res) {
        const {id} = req.params;
        console.log(id)
    }
}

// Create a single instance to be used across the app
const userController = new UserController();
export default userController;



