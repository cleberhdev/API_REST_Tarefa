import { DataTypes } from "sequelize";
import conectDB from "../../database/db.js";

const sequelize = await conectDB();

const Loan = sequelize.define("Loans", {
   id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
   personId: { type: DataTypes.INTEGER, allowNull: false },
   objetoId: { type: DataTypes.INTEGER, allowNull: false }, // Mantive "objetoId" conforme o original
   loanDate: { type: DataTypes.DATEONLY, allowNull: false },
   repaymentDate: { type: DataTypes.DATEONLY, allowNull: false },
   itIsBack: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
});

await Loan.sync();
export default Loan;