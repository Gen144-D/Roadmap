// PostgreSQL Service - User Progress & Authentication
import { Pool, QueryResult } from 'pg';
import type { UserProgress, CompletedTopic, User } from '@/types/comprehensive';

class PostgreSQLService {
  private pool: Pool | null = null;

  async connect(): Promise<void> {
    if (this.pool) return;

    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });

    // Test connection
    const client = await this.pool.connect();
    try {
      await client.query('SELECT NOW()');
      console.log('✅ PostgreSQL connected');
    } finally {
      client.release();
    }
  }

  private getPool(): Pool {
    if (!this.pool) {
      throw new Error('Database not connected. Call connect() first.');
    }
    return this.pool;
  }

  // ═══════════════════════════════════════════════════════════════
  // USER OPERATIONS
  // ═══════════════════════════════════════════════════════════════

  async getOrCreateUser(email: string, name?: string): Promise<User> {
    const pool = this.getPool();
    
    const result = await pool.query(
      `INSERT INTO users (email, name) 
       VALUES ($1, $2)
       ON CONFLICT (email) DO UPDATE SET updated_at = NOW()
       RETURNING id, email, name, created_at, updated_at`,
      [email, name]
    );

    return result.rows[0] as User;
  }

  async getUser(userId: string): Promise<User | null> {
    const pool = this.getPool();
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);
    return result.rows[0] as User | null;
  }

  // ═══════════════════════════════════════════════════════════════
  // PROGRESS OPERATIONS
  // ═══════════════════════════════════════════════════════════════

  async getUserProgress(
    userId: string,
    roadmapId: string
  ): Promise<UserProgress | null> {
    const pool = this.getPool();
    const result = await pool.query(
      `SELECT * FROM user_progress 
       WHERE user_id = $1 AND roadmap_id = $2`,
      [userId, roadmapId]
    );

    return result.rows[0] as UserProgress | null;
  }

  async saveProgress(
    userId: string,
    roadmapId: string,
    topicId: string,
    timeSpent: number
  ): Promise<UserProgress> {
    const pool = this.getPool();

    // Get existing progress or create new
    let progress = await this.getUserProgress(userId, roadmapId);

    if (!progress) {
      const result = await pool.query(
        `INSERT INTO user_progress (user_id, roadmap_id, completed_topics, progress_percentage)
         VALUES ($1, $2, $3, 0)
         RETURNING *`,
        [userId, roadmapId, JSON.stringify([])]
      );
      progress = result.rows[0] as UserProgress;
    }

    // Add completed topic
    const completedTopics: CompletedTopic[] = [
      ...progress.completedTopics,
      {
        topicId,
        completedAt: new Date(),
        timeSpent,
        resourcesUsed: [],
      },
    ];

    // Calculate new progress percentage
    const progressPercentage = (completedTopics.length / 35) * 100; // Assuming 35 total modules

    const result = await pool.query(
      `UPDATE user_progress
       SET completed_topics = $1, 
           progress_percentage = $2,
           total_time_spent = total_time_spent + $3,
           last_accessed = NOW(),
           updated_at = NOW()
       WHERE user_id = $4 AND roadmap_id = $5
       RETURNING *`,
      [
        JSON.stringify(completedTopics),
        progressPercentage,
        timeSpent,
        userId,
        roadmapId,
      ]
    );

    return result.rows[0] as UserProgress;
  }

  async getUserStats(userId: string) {
    const pool = this.getPool();
    const result = await pool.query(
      `SELECT 
        COUNT(DISTINCT roadmap_id) as total_roadmaps,
        SUM(progress_percentage) / COUNT(DISTINCT roadmap_id) as avg_progress,
        SUM(total_time_spent) as total_time_spent,
        MAX(last_accessed) as last_activity
       FROM user_progress 
       WHERE user_id = $1`,
      [userId]
    );

    return result.rows[0];
  }

  // ═══════════════════════════════════════════════════════════════
  // BOOKMARK OPERATIONS
  // ═══════════════════════════════════════════════════════════════

  async bookmarkTopic(
    userId: string,
    roadmapId: string,
    topicId: string
  ): Promise<void> {
    const pool = this.getPool();
    await pool.query(
      `INSERT INTO bookmarks (user_id, roadmap_id, topic_id)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, roadmap_id, topic_id) DO NOTHING`,
      [userId, roadmapId, topicId]
    );
  }

  async removeBookmark(
    userId: string,
    roadmapId: string,
    topicId: string
  ): Promise<void> {
    const pool = this.getPool();
    await pool.query(
      `DELETE FROM bookmarks 
       WHERE user_id = $1 AND roadmap_id = $2 AND topic_id = $3`,
      [userId, roadmapId, topicId]
    );
  }

  async getUserBookmarks(userId: string) {
    const pool = this.getPool();
    const result = await pool.query(
      `SELECT * FROM bookmarks WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId]
    );
    return result.rows;
  }

  // ═══════════════════════════════════════════════════════════════
  // BATCH OPERATIONS
  // ═══════════════════════════════════════════════════════════════

  async deleteUserData(userId: string): Promise<void> {
    const pool = this.getPool();
    const client = await pool.connect();

    try {
      await client.query('BEGIN');
      await client.query('DELETE FROM bookmarks WHERE user_id = $1', [userId]);
      await client.query('DELETE FROM user_progress WHERE user_id = $1', [userId]);
      await client.query('DELETE FROM users WHERE id = $1', [userId]);
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}

export const postgresService = new PostgreSQLService();
