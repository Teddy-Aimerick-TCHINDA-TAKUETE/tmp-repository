import mongoose from "mongoose";

// Connexion unique a MongoDB, appelee une seule fois au demarrage (app.js).
// Les modeles Mongoose n'ouvrent pas de connexion eux-memes.
export async function connectMongo() {
    const url = process.env.MONGODB_URL ?? "mongodb://localhost:27017/tmp";
    await mongoose.connect(url);
    console.log("Connexion a MongoDB reussie.");
}
