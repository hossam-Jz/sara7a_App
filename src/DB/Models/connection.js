import mongoose from "mongoose";
import { DB_URL } from "../../config/config.service.js";
import  Chalk  from "chalk";
import chalk from "chalk";

export const connectDB = async () => {
  try {
    await mongoose.connect(DB_URL);
    console.log(chalk.green("DB connected successfuly"));
  } catch (error) {
    console.error(chalk.red("DB connection Failed"), error.message);
    // without a database the app cannot serve anything, so fail at startup
    throw error;
  }
};
