// Import functions directly
const database = require("../config/database");

const setupDatabase = async () => {
  try {
    console.log("Starting database setup...");

    // Test connection first
    await database.testConnection();

    // Sync database (create tables)
    await database.syncDatabase();

    console.log("Database setup completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Database setup failed:", error);
    process.exit(1);
  }
};

const resetDb = async () => {
  try {
    console.log("Resetting database...");
    await database.resetDatabase();
    console.log("Database reset completed!");
    process.exit(0);
  } catch (error) {
    console.error("Database reset failed:", error);
    process.exit(1);
  }
};

// Run based on command line argument
const command = process.argv[2];

if (command === "reset") {
  resetDb();
} else {
  setupDatabase();
}
