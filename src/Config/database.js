import mysql2 from "mysql2"
import Sequelize from "sequelize";
import dotenv from "dotenv";
dotenv.config();

export  const sequelize = new Sequelize(process.env.DB_DATABASE , process.env.DB_USERNAME , process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: "mysql",
});


export  async  function  connectToDatabase(){
   try {
         sequelize.authenticate();
    console.log("Connected to Database");
   }catch (err){
        console.log(err.message);
   }

}

export  async  function  syncDatabase(){
    try {
        sequelize.sync();
        console.log("Models Synced Successfully");
    }catch (err){
        console.log(err.message);
    }

}
