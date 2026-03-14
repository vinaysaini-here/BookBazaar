import { MongoClient } from "mongodb";
import { env } from "@/lib/env";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const options = {};

function getClientPromise() {
  const uri = env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      const client = new MongoClient(uri, options);
      global._mongoClientPromise = client.connect();
    }

    return global._mongoClientPromise;
  }

  const client = new MongoClient(uri, options);
  return client.connect();
}

const clientPromise = {
  then: (...args: Parameters<Promise<MongoClient>["then"]>) => getClientPromise().then(...args),
  catch: (...args: Parameters<Promise<MongoClient>["catch"]>) => getClientPromise().catch(...args),
  finally: (...args: Parameters<Promise<MongoClient>["finally"]>) => getClientPromise().finally(...args),
  [Symbol.toStringTag]: "Promise"
} as Promise<MongoClient>;

export default clientPromise;
