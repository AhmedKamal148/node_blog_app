import {sequelize} from "../../../../Config/database.js";
import  {DataTypes} from "sequelize";


export   const User = sequelize.define('User', {
    id:{
        type:DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull:false,

    },
    first_name:{
        type:DataTypes.STRING(100),
        allowNull:false,
        required:true,
    },
    last_name:{
        type: DataTypes.STRING(100),
        allowNull:false,
        required:true,

    },
    full_name:{
        type:DataTypes.VIRTUAL,
        get(){
            return this.getDataValue('first_name') + this.getDataValue('last_name');
        }
    },
    phone: {
        type:DataTypes.STRING,
        allowNull:false,

    },
    email:{
        type:DataTypes.STRING(),
        allowNull:false,
        unique:true,
        notEmpty:true,
    },
    password: {
        type:DataTypes.STRING(100),
        allowNull:false,
        password:true,
    }

},
    {
        timestamps: true,
        freezeTableName: true,
    });