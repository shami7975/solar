import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Organization = sequelize.define('Organization', {
  name: { type: DataTypes.STRING, allowNull: false },
  ceb_verified: { type: DataTypes.BOOLEAN, defaultValue: false }
});

export default Organization;
