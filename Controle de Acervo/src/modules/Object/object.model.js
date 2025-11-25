import { DataTypes } from "sequelize";
import conectDB from "../../database/db.js";

const sequelize = await conectDB();

const ObjectModel = sequelize.define("Objects", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: false },
    type: { type: DataTypes.STRING, allowNull: false },
    value: { type: DataTypes.FLOAT, allowNull: true },
    collectionId: { type: DataTypes.INTEGER, allowNull: false }
});

await ObjectModel.sync();
export default ObjectModel;