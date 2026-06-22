import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Store = sequelize.define(
  'Store',
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING(400),
      allowNull: false,
    },
    ownerId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      field: 'owner_id',
    },
  },
  {
    tableName: 'stores',
  }
);

export default Store;
