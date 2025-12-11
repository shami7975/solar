import Bid from "./Bid.js";
import Application from "./Application.js";
import Installer from "./Installer.js";
import User from "./User.js";

// Relations
Application.hasMany(Bid, { foreignKey: "application_id", as: "bids" });
Bid.belongsTo(Application, { foreignKey: "application_id", as: "application" });

Installer.hasMany(Bid, { foreignKey: "installer_id", as: "bids" });
Bid.belongsTo(Installer, { foreignKey: "installer_id", as: "installer" });

Installer.belongsTo(User, { foreignKey: "user_id", as: "user" });
