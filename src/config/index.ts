import dotenv, { config } from "dotenv"
dotenv.config() ;

// server will be running on PORT only , right  ?
type ServerConfiguration = {

    PORT : number
}


type dbConfiguration = {

    HOST : string,
    USERNAME:string,
    PASSWORD:string,
    NAME : string
}


// it will make sure two things
// It shud be string
// If it is not string , it will throw Error 
function getEnv(key: string): string {
    const value = process.env[key];

    if (!value) {
        throw new Error("Error");
    }
    console.log("DB Running " , key) ;
    return value;
}




export const serverConfig : ServerConfiguration = {
    PORT : Number(getEnv("PORT"))
}



export const dbConfig: dbConfiguration = {
  USERNAME: getEnv("DB_USERNAME"),
  PASSWORD: getEnv("DB_PASSWORD"),
  HOST: getEnv("DB_HOST"),
  NAME : getEnv("DB_NAME")
};
