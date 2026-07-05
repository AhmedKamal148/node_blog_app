import {sequelize} from "../../../../Config/database.js";
import  {DataTypes} from "sequelize";
import {User} from "../../../User/Database/Models/User.js";


export const Blog = sequelize.define('Blog', {
    id:{
        type:DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull:false,

    },
    title:{
        type:DataTypes.STRING(255),
        allowNull:false,
        validate:{
          min:50,
          max:50,
        },
    },
    content:{
        type: DataTypes.TEXT,
        allowNull:false,
    },

},

    {
        timestamps: true,
        freezeTableName: true,
    });

Blog.belongsTo(User,{
    foreignKey: "user_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
})