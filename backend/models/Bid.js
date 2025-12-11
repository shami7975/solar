import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Bid = sequelize.define("Bid", {
  application_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  installer_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  price: DataTypes.FLOAT,
  message: DataTypes.TEXT,
  status: {
    type: DataTypes.ENUM("pending", "accepted", "rejected", "expired"),
    defaultValue: "pending",
  },
  expires_at: DataTypes.DATE,
});

export default Bid;
