import { createClient } from "redis";
import { REDIS_URL } from "../../config/config.service.js";
import chalk from "chalk";

export const redisClient = createClient({
    url:REDIS_URL,
});


export const redisConnection = async ()=>{
    try {

       await  redisClient.connect();
       console.log(chalk.bgGreen("redis Connected successfuly"));
       
    
    } catch (error) {
        console.error("redis connection error",error);
        // token revocation and the auth middleware depend on Redis
        throw error;
    }
}