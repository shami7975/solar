import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Invoice = sequelize.define(
  "Invoice",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    payment_id: { type: DataTypes.INTEGER, allowNull: false },
    amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
    pdf_url: { type: DataTypes.STRING, allowNull: true },
  },
  {
    tableName: "invoices",
    timestamps: false,
  }
);

export default Invoice;
