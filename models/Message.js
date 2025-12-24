const { DataTypes } = require("sequelize");

module.exports = function (sequelize) {
  const CardOwner = sequelize.define(
    "Message",
    {
      id: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      shopID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      userID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      subject: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      messages: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      flag: {
        type: DataTypes.BOOLEAN,
        default: 0,
      },
    },
    {
      tableName: "message",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return CardOwner;
};
