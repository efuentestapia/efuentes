import { MongoClient } from 'mongodb';
import sqlite3 from 'sqlite3';

export class DatabaseService {
  private mongoClient: MongoClient;
  private sqliteDb: sqlite3.Database;

  constructor() {
    this.mongoClient = new MongoClient(process.env.MONGO_URI);
    this.sqliteDb = new sqlite3.Database('./local.db');
  }

  async connectMongo() {
    await this.mongoClient.connect();
    console.log('Connected to MongoDB');
  }

  async closeMongo() {
    await this.mongoClient.close();
    console.log('Disconnected from MongoDB');
  }

  querySqlite(sql: string, params: any[] = []): Promise<any> {
    return new Promise((resolve, reject) => {
      this.sqliteDb.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  // Métodos adicionales para operaciones específicas en cada base de datos
}

