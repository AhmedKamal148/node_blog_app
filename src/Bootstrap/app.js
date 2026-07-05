import {UserRouter} from "../Modules/index.js";
import dotenv from "dotenv";
import {connectToDatabase, syncDatabase} from "../Config/database.js"

dotenv.config();

export const bootstrap = (app, express) => {
    connectToDatabase();
    syncDatabase();

    app.use(express.json());

    // app.use("", AuthRouter);
    app.use("/users", UserRouter);

};


