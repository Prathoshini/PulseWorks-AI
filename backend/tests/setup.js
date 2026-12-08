
import mongoose from "mongoose";

// Connect to test database
export const connectTestDB = async () => {
  await mongoose.connect(
    "mongodb://localhost:27017/sms"
  );

  console.log("Test database connected");
};

// Clear test data
export const clearTestDB = async () => {
  await mongoose.connection.dropDatabase();
};

// Disconnect after testing
export const closeTestDB = async () => {
  await mongoose.disconnect();

  console.log("Test database disconnected");
};
