import express from 'express'
import {serverConfig} from "./config/index"
import { sequelize } from "./config/db";


const app = express() ;

console.log(serverConfig.PORT) ;


// Try connecting to database .. 
async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log("✅ Connection successful!");
  } catch (error) {
    console.error("❌ Connection failed:", error);
  }
}
// so if Db fails , server will not start

testConnection() ;


app.listen(serverConfig.PORT) ;