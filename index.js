import express  from "express";
import dotenv from "dotenv";
dotenv.config({path: "./.env"});
import  {bootstrap} from "./src/Bootstrap/app.js";

const app = express();
const port = process.env.APP_PORT;


bootstrap(app , express);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})



