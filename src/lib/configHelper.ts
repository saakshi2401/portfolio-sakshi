import clientPromise from "./mongodb";
import { defaultPortfolioConfig, PortfolioConfig } from "@/data/portfolioConfig";

const DB_NAME = "portfolio";
const COLLECTION_NAME = "config";
const CONFIG_DOC_ID = "main_portfolio_config";

export async function getPortfolioConfig(): Promise<PortfolioConfig> {
  try {
    if (!clientPromise) {
      return defaultPortfolioConfig;
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);

    const doc = await collection.findOne({ _id: CONFIG_DOC_ID as any });

    if (!doc) {
      // Seed default config if collection is empty
      const seedData = {
        _id: CONFIG_DOC_ID,
        ...defaultPortfolioConfig,
      };
      await collection.insertOne(seedData as any);
      return defaultPortfolioConfig;
    }

    // Exclude database meta properties and return clean schema
    const { _id, ...cleanConfig } = doc as any;
    
    // Perform deep merge or validation against default structure to prevent runtime undefined fields if some fields are missing
    return {
      hero: { ...defaultPortfolioConfig.hero, ...cleanConfig.hero },
      about: { ...defaultPortfolioConfig.about, ...cleanConfig.about },
      experiences: Array.isArray(cleanConfig.experiences) ? cleanConfig.experiences : defaultPortfolioConfig.experiences,
      skills: Array.isArray(cleanConfig.skills) ? cleanConfig.skills : defaultPortfolioConfig.skills,
      currentlyBuilding: { ...defaultPortfolioConfig.currentlyBuilding, ...cleanConfig.currentlyBuilding },
      playground: { ...defaultPortfolioConfig.playground, ...cleanConfig.playground },
      contact: { ...defaultPortfolioConfig.contact, ...cleanConfig.contact },
    };
  } catch (e) {
    console.error("Failed to retrieve portfolio config from database, falling back to static schema:", e);
    return defaultPortfolioConfig;
  }
}

export async function updatePortfolioConfig(newConfig: PortfolioConfig): Promise<boolean> {
  try {
    if (!clientPromise) {
      throw new Error("MongoDB client is not configured");
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);

    const updateData = {
      _id: CONFIG_DOC_ID,
      ...newConfig,
    };

    await collection.replaceOne(
      { _id: CONFIG_DOC_ID as any },
      updateData as any,
      { upsert: true }
    );
    return true;
  } catch (e) {
    console.error("Failed to update portfolio config inside database:", e);
    throw e;
  }
}
