import mongoose from 'mongoose';

export async function connectDB() {
  // Some networks block Atlas "SRV" lookups; set DNS_SERVERS=8.8.8.8,1.1.1.1 in .env to work around it
  if (process.env.DNS_SERVERS) (await import('node:dns')).setServers(process.env.DNS_SERVERS.split(','));
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  console.log(`MongoDB Atlas connected (database: ${mongoose.connection.name})`);
}
