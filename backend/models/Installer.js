import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Installer = sequelize.define("Installer", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  company_name: { type: DataTypes.STRING, allowNull: false },
  ceb_verified: { type: DataTypes.BOOLEAN, defaultValue: false },
  address: { type: DataTypes.STRING },
  contact_number: { type: DataTypes.STRING },
});

User.hasOne(Installer, { foreignKey: "user_id" });
Installer.belongsTo(User, { foreignKey: "user_id" });

export default Installer;
