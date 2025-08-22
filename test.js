const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://joyalug23it:Usubs58GCoOXcmmC@cluster0.f5l6egs.mongodb.net/admin?retryWrites=true&w=majority&appName=Cluster0";

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }); // 5 sec timeout

async function run() {
  try {
    console.log("⏳ Connecting to Atlas...");
    await client.connect();
    console.log("✅ Connected to Atlas successfully!");
  } catch (err) {
    console.error("❌ Connection failed:", err.message);
  } finally {
    await client.close();
    console.log("🔌 Disconnected.");
  }
}

run();
