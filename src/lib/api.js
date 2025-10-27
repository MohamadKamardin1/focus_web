import { databases } from "./appwrite";
import { Query } from "appwrite";

const DB_ID = process.env.NEXT_PUBLIC_DATABASE_ID || "68e8fff20028b356d3ca";
const COLLECTION_ID = process.env.NEXT_PUBLIC_COLLECTION_ID || "tours";

// ✅ Fetch all tours
export async function getAllTours() {
  try {
    const res = await databases.listDocuments(DB_ID, COLLECTION_ID);
    return res.documents;
  } catch (err) {
    console.error("Error fetching tours:", err);
    return [];
  }
}

// ✅ Fetch tour by slug
export async function getTourBySlug(slug) {
  try {
    if (!slug) throw new Error("Slug is missing");

    const res = await databases.listDocuments(DB_ID, COLLECTION_ID, [
      Query.equal("slug", slug),
    ]);

    if (!res.documents || res.documents.length === 0) {
      console.warn("No tour found for slug:", slug);
      return null;
    }

    return res.documents[0];
  } catch (err) {
    console.error("Error fetching tour:", err);
    return null;
  }
}
