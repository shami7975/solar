import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const EnergyReport = sequelize.define("EnergyReport", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  kwh_generated: { type: DataTypes.FLOAT, allowNull: false },
  co2_prevented: { type: DataTypes.FLOAT, allowNull: false },
  month: { type: DataTypes.STRING },
});

User.hasMany(EnergyReport, { foreignKey: "user_id" });
EnergyReport.belongsTo(User, { foreignKey: "user_id" });

export default EnergyReport;
