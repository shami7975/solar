import sequelize from "../config/db.js";
import User from "./User.js";
import Application from "./Application.js";
import Package from "./Package.js";
import Bid from "./Bid.js";
import Order from "./Order.js";
import User from "../models/User.js";  

// 🟢 Associations — unique aliases only!

User.hasMany(Application, { foreignKey: "user_id", as: "applications" });
Application.belongsTo(User, { foreignKey: "user_id", as: "applicant" });

User.hasMany(Package, { foreignKey: "installer_id", as: "packages" });
Package.belongsTo(User, { foreignKey: "installer_id", as: "installer" });

User.hasMany(Bid, { foreignKey: "installer_id", as: "bids" });
Bid.belongsTo(User, { foreignKey: "installer_id", as: "installer_user" });

Application.hasMany(Bid, { foreignKey: "application_id", as: "bids" });
Bid.belongsTo(Application, { foreignKey: "application_id", as: "related_application" });

Application.hasOne(Order, { foreignKey: "application_id", as: "order" });
Order.belongsTo(Application, { foreignKey: "application_id", as: "application_ref" });

User.hasMany(Order, { foreignKey: "installer_id", as: "installer_orders" });
Order.belongsTo(User, { foreignKey: "installer_id", as: "installer_user_ref" });

const db = { sequelize, User, Application, Package, Bid, Order };

export default db;
export { sequelize, User, Application, Package, Bid, Order };
