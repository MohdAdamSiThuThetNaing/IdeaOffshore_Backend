const { DataTypes } = require("sequelize");

module.exports = function (sequelize) {
  const Owner = sequelize.define(
    "Owner",
    {
      id: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      ownercode: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      max_limit: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      no_of_card: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      confirmation_code: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      tele_bot_token: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      chatId: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      max_net: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "owner",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return Owner;
};
