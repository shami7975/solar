import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Application from "./Application.js";

const Agreement = sequelize.define("Agreement", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  application_id: { type: DataTypes.INTEGER, allowNull: false },
  kwh: { type: DataTypes.FLOAT },
  period: { type: DataTypes.STRING },
  conditions: { type: DataTypes.TEXT },
  file_path: { type: DataTypes.STRING },
});

Application.hasOne(Agreement, { foreignKey: "application_id" });
Agreement.belongsTo(Application, { foreignKey: "application_id" });

export default Agreement;
