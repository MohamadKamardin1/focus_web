import { Client, Databases } from "appwrite";

const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1") 
  .setProject("68e8ffca0023cce59dfd"); 

const databases = new Databases(client);

export { client, databases };
