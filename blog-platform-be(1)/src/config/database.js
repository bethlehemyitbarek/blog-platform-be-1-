const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "postgres",
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected.");
    return true;
  } catch (error) {
    console.error("Connection failed:", error);
    throw error;
  }
};

const syncDatabase = async () => {
  try {
    const {
      User,
      Blog,
      BlogRating,
      Comment,
      Like,
      Follow,
    } = require("../models");
    await sequelize.sync({ force: false, alter: true });
    console.log("Database synced.");
    return true;
  } catch (error) {
    console.error("Sync failed:", error);
    throw error;
  }
};

const resetDatabase = async () => {
  try {
    const {
      User,
      Blog,
      BlogRating,
      Comment,
      Like,
      Follow,
    } = require("../models");
    await sequelize.sync({ force: true });
    console.log("Database reset.");
    return true;
  } catch (error) {
    console.error("Reset failed:", error);
    throw error;
  }
};

module.exports = { sequelize, testConnection, syncDatabase, resetDatabase };
