import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Package = sequelize.define("Package", {
  installer_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  name: DataTypes.STRING,
  capacity: DataTypes.STRING,
  price: DataTypes.FLOAT,
  panels: DataTypes.INTEGER,
  warranty: DataTypes.STRING,
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
});

export default Package;
