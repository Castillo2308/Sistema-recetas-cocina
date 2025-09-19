const { MongoClient, ServerApiVersion } = require('mongodb');
const mongoose = require('mongoose');

const uri = "mongodb+srv://Castle2308:Castle2308@cluster0.ssz9flg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const connectDB = async () => {
  try {
    // Usar Mongoose para la conexión principal
    const conn = await mongoose.connect(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      }
    });

    console.log(`✅ MongoDB conectado: ${conn.connection.host}`);
    
    // Ping para confirmar conexión
    await conn.connection.db.admin().ping();
    console.log("📡 Ping exitoso - Conexión MongoDB confirmada!");

  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error);
    process.exit(1);
  }
};

module.exports = connectDB;