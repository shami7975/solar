import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Order = sequelize.define("Order", {
  application_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  installer_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  amount: DataTypes.FLOAT,
  status: {
    type: DataTypes.ENUM("pending", "active", "completed", "cancelled"),
    defaultValue: "pending",
  },
});

export default Order;
