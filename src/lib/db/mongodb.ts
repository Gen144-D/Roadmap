// MongoDB Service - Roadmap Content Management
import { MongoClient, Db, Collection } from 'mongodb';
import type { Roadmap, Resource } from '@/types/comprehensive';

class MongoDBService {
  private client: MongoClient | null = null;
  private db: Db | null = null;

  async connect(): Promise<void> {
    if (this.client) return;

    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error('MONGODB_URI environment variable is not set');
    }

    this.client = new MongoClient(mongoUri);
    await this.client.connect();
    this.db = this.client.db(process.env.MONGODB_DB || 'trademap');
  }

  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.close();
      this.client = null;
      this.db = null;
    }
  }

  private getDb(): Db {
    if (!this.db) {
      throw new Error('Database not connected. Call connect() first.');
    }
    return this.db;
  }

  // ═══════════════════════════════════════════════════════════════
  // ROADMAP OPERATIONS
  // ═══════════════════════════════════════════════════════════════

  async getRoadmap(roadmapId: string): Promise<Roadmap | null> {
    await this.connect();
    const roadmaps = this.getDb().collection<Roadmap>('roadmaps');
    return await roadmaps.findOne({ _id: roadmapId });
  }

  async getAllRoadmaps(): Promise<Roadmap[]> {
    await this.connect();
    const roadmaps = this.getDb().collection<Roadmap>('roadmaps');
    return await roadmaps
      .find({})
      .project({
        levels: 0, // Exclude detailed content for list view
      })
      .toArray() as Roadmap[];
  }

  async searchRoadmaps(query: string): Promise<Roadmap[]> {
    await this.connect();
    const roadmaps = this.getDb().collection<Roadmap>('roadmaps');
    return await roadmaps
      .find({
        $text: {
          $search: query,
        },
      })
      .toArray();
  }

  // ═══════════════════════════════════════════════════════════════
  // RESOURCE OPERATIONS
  // ═══════════════════════════════════════════════════════════════

  async getResourcesForTopic(
    roadmapId: string,
    topicId: string
  ): Promise<Resource[]> {
    await this.connect();
    const resources = this.getDb().collection<Resource>('resources');
    return await resources
      .find({
        roadmapId,
        topicId,
        approved: true,
      })
      .sort({ upvotes: -1, createdAt: -1 })
      .toArray();
  }

  async submitResource(resource: Omit<Resource, 'id' | 'createdAt'>): Promise<string> {
    await this.connect();
    const resources = this.getDb().collection<Resource>('resources');
    const result = await resources.insertOne({
      ...resource,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
    });
    return result.insertedId.toString();
  }

  async upvoteResource(resourceId: string): Promise<void> {
    await this.connect();
    const resources = this.getDb().collection<Resource>('resources');
    await resources.updateOne({ id: resourceId }, { $inc: { upvotes: 1 } });
  }

  async downvoteResource(resourceId: string): Promise<void> {
    await this.connect();
    const resources = this.getDb().collection<Resource>('resources');
    await resources.updateOne({ id: resourceId }, { $inc: { downvotes: 1 } });
  }

  // ═══════════════════════════════════════════════════════════════
  // ANALYTICS
  // ═══════════════════════════════════════════════════════════════

  async getRoadmapStats(roadmapId: string) {
    await this.connect();
    const collection = this.getDb().collection('roadmap_stats');
    return await collection.findOne({ roadmapId });
  }

  async updateRoadmapStats(roadmapId: string, stats: any): Promise<void> {
    await this.connect();
    const collection = this.getDb().collection('roadmap_stats');
    await collection.updateOne(
      { roadmapId },
      {
        $set: {
          ...stats,
          updatedAt: new Date(),
        },
      },
      { upsert: true }
    );
  }
}

export const mongoService = new MongoDBService();
