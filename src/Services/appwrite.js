import { Client, Databases, Query, ID } from "appwrite";
const databaseId = import.meta.env.VITE_DATABASE_ID;
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const metricId = import.meta.env.VITE_METRICS_ID;
const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT;


const client = new Client()
    .setEndpoint(endpoint)
    .setProject(projectId);

const database = new Databases(client);



export const test = async (searchterm, movie) => {
    try {
        const result = await database.listDocuments(databaseId, metricId, [
        Query.equal("searchterm", searchterm),
         ]);
        
        if (result.documents.length > 0) {
            const doc = result.documents[0];
            await database.updateDocument(databaseId, metricId, doc.$id, {
                count: doc.count + 1
            })
        }
         
        else {
            await database.createDocument(databaseId, metricId, ID.unique(), {
                searchterm,
                count: 1,
                movie_id: movie.id,
                url: `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
            }
        
            );
        }
}
     catch (error) {
        console.error(error)
    }
   

};


export const fetchMyDatabase = async () => {
    try {
        const result = await database.listDocuments(databaseId, metricId, [
            Query.limit(6),
            Query.orderDesc("count")
    ]);
        return result.documents
    } catch (error) {
        console.error(error)
    }
   
    
}