import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Application = sequelize.define(
  "Application",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    user_id: { type: DataTypes.INTEGER, allowNull: false },

    full_name: DataTypes.STRING,
    nic: DataTypes.STRING,
    phone: DataTypes.STRING,
    email: DataTypes.STRING,
    address: DataTypes.TEXT,

    property_type: DataTypes.STRING,
    roof_type: DataTypes.STRING,
    roof_area: DataTypes.INTEGER,
    roof_orientation: DataTypes.STRING,
    shading: DataTypes.STRING,
    ownership: DataTypes.STRING,

    ceb_account: DataTypes.STRING,
    monthly_consumption: DataTypes.INTEGER,
    monthly_bill: DataTypes.INTEGER,
    system_capacity: DataTypes.STRING,
    connection_type: DataTypes.STRING,
    existing_solar: DataTypes.STRING,

    nic_file: DataTypes.STRING,
    bank_doc: DataTypes.STRING,
    bill_file: DataTypes.STRING,
    property_doc: DataTypes.STRING,

    status: { type: DataTypes.STRING, defaultValue: "submitted" },
    notes: DataTypes.TEXT,
  },
  {
    tableName: "Applications",
    timestamps: false,
  }
);

Application.belongsTo(User, { foreignKey: "user_id" });

export default Application;
