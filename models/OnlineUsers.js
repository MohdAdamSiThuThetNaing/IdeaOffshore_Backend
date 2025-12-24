const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const OnlineUsers = sequelize.define(
    "OnlineUsers",
    {
      id: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      online_user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      socket_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      login_user_type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "online_users",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return OnlineUsers;
};
