import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_DATABASE_URL?.replace('postgresql://', 'https://').split('@')[1]?.split(':')[0] || '';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';

// Create direct database connection using Drizzle
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

const databaseUrl = process.env.SUPABASE_DATABASE_URL || process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('Database URL not found');
}

const sql = postgres(databaseUrl, { max: 1 });
const db = drizzle(sql);
import { 
  chatConversations, 
  chatMessages, 
  userChatPreferences,
  users,
  ChatConversation,
  ChatMessage,
  UserChatPreferences
} from '../../shared/schema';
import { eq, desc, and, or, ne } from 'drizzle-orm';

export class ChatService {
  // Create or get existing conversation between admin and user
  async createOrGetConversation(
    userId: string, 
    adminId: string, 
    platform: 'whatsapp' | 'wechat',
    userPlatformId?: string,
    adminPlatformId?: string
  ): Promise<ChatConversation> {
    try {
      // Try to find existing conversation
      const existing = await db
        .select()
        .from(chatConversations)
        .where(
          and(
            eq(chatConversations.userId, userId),
            eq(chatConversations.adminId, adminId),
            eq(chatConversations.platform, platform)
          )
        )
        .limit(1);

      if (existing.length > 0) {
        return existing[0];
      }

      // Create new conversation
      const [newConversation] = await db
        .insert(chatConversations)
        .values({
          userId,
          adminId,
          platform,
          userPlatformId: userPlatformId || null,
          adminPlatformId: adminPlatformId || null,
          title: `Travel Support - ${platform.toUpperCase()}`,
          status: 'active',
        })
        .returning();

      return newConversation;
    } catch (error) {
      console.error('Error creating/getting conversation:', error);
      throw error;
    }
  }

  // Send a message in a conversation
  async sendMessage(
    conversationId: number,
    senderId: string,
    message: string,
    platform: 'whatsapp' | 'wechat',
    isFromAdmin: boolean = false,
    messageType: string = 'text',
    attachmentUrl?: string,
    attachmentType?: string,
    platformMessageId?: string
  ): Promise<ChatMessage> {
    try {
      const [newMessage] = await db
        .insert(chatMessages)
        .values({
          conversationId,
          senderId,
          message,
          messageType,
          platform,
          platformMessageId,
          isFromAdmin,
          attachmentUrl,
          attachmentType,
          isRead: false,
        })
        .returning();

      // Update conversation last message time
      await db
        .update(chatConversations)
        .set({ lastMessageAt: new Date() })
        .where(eq(chatConversations.id, conversationId));

      return newMessage;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }

  // Get all conversations for an admin
  async getAdminConversations(adminId: string): Promise<(ChatConversation & { userEmail: string; unreadCount: number })[]> {
    try {
      const conversations = await db
        .select({
          id: chatConversations.id,
          userId: chatConversations.userId,
          adminId: chatConversations.adminId,
          platform: chatConversations.platform,
          userPlatformId: chatConversations.userPlatformId,
          adminPlatformId: chatConversations.adminPlatformId,
          title: chatConversations.title,
          status: chatConversations.status,
          lastMessageAt: chatConversations.lastMessageAt,
          createdAt: chatConversations.createdAt,
          userEmail: users.email,
        })
        .from(chatConversations)
        .leftJoin(users, eq(chatConversations.userId, users.id))
        .where(eq(chatConversations.adminId, adminId))
        .orderBy(desc(chatConversations.lastMessageAt));

      // Get unread message counts for each conversation
      const conversationsWithUnread = await Promise.all(
        conversations.map(async (conv) => {
          const unreadMessages = await db
            .select({ count: chatMessages.id })
            .from(chatMessages)
            .where(
              and(
                eq(chatMessages.conversationId, conv.id),
                eq(chatMessages.isRead, false),
                eq(chatMessages.isFromAdmin, false)
              )
            );

          return {
            ...conv,
            userEmail: conv.userEmail || 'Unknown User',
            unreadCount: unreadMessages.length,
          };
        })
      );

      return conversationsWithUnread;
    } catch (error) {
      console.error('Error getting admin conversations:', error);
      throw error;
    }
  }

  // Get all conversations for a user
  async getUserConversations(userId: string): Promise<(ChatConversation & { adminEmail: string; unreadCount: number })[]> {
    try {
      const conversations = await db
        .select({
          id: chatConversations.id,
          userId: chatConversations.userId,
          adminId: chatConversations.adminId,
          platform: chatConversations.platform,
          userPlatformId: chatConversations.userPlatformId,
          adminPlatformId: chatConversations.adminPlatformId,
          title: chatConversations.title,
          status: chatConversations.status,
          lastMessageAt: chatConversations.lastMessageAt,
          createdAt: chatConversations.createdAt,
          adminEmail: users.email,
        })
        .from(chatConversations)
        .leftJoin(users, eq(chatConversations.adminId, users.id))
        .where(eq(chatConversations.userId, userId))
        .orderBy(desc(chatConversations.lastMessageAt));

      // Get unread message counts for each conversation
      const conversationsWithUnread = await Promise.all(
        conversations.map(async (conv) => {
          const unreadMessages = await db
            .select({ count: chatMessages.id })
            .from(chatMessages)
            .where(
              and(
                eq(chatMessages.conversationId, conv.id),
                eq(chatMessages.isRead, false),
                eq(chatMessages.isFromAdmin, true)
              )
            );

          return {
            ...conv,
            adminEmail: conv.adminEmail || 'Support Admin',
            unreadCount: unreadMessages.length,
          };
        })
      );

      return conversationsWithUnread;
    } catch (error) {
      console.error('Error getting user conversations:', error);
      throw error;
    }
  }

  // Get messages for a conversation
  async getConversationMessages(conversationId: number, limit: number = 50, offset: number = 0): Promise<(ChatMessage & { senderEmail: string })[]> {
    try {
      const messages = await db
        .select({
          id: chatMessages.id,
          conversationId: chatMessages.conversationId,
          senderId: chatMessages.senderId,
          message: chatMessages.message,
          messageType: chatMessages.messageType,
          platform: chatMessages.platform,
          platformMessageId: chatMessages.platformMessageId,
          isFromAdmin: chatMessages.isFromAdmin,
          isRead: chatMessages.isRead,
          readAt: chatMessages.readAt,
          attachmentUrl: chatMessages.attachmentUrl,
          attachmentType: chatMessages.attachmentType,
          metadata: chatMessages.metadata,
          createdAt: chatMessages.createdAt,
          senderEmail: users.email,
        })
        .from(chatMessages)
        .leftJoin(users, eq(chatMessages.senderId, users.id))
        .where(eq(chatMessages.conversationId, conversationId))
        .orderBy(desc(chatMessages.createdAt))
        .limit(limit)
        .offset(offset);

      return messages.map(msg => ({
        ...msg,
        senderEmail: msg.senderEmail || 'Unknown User'
      })).reverse(); // Reverse to show oldest first
    } catch (error) {
      console.error('Error getting conversation messages:', error);
      throw error;
    }
  }

  // Mark messages as read
  async markMessagesAsRead(conversationId: number, userId: string): Promise<void> {
    try {
      await db
        .update(chatMessages)
        .set({ 
          isRead: true, 
          readAt: new Date() 
        })
        .where(
          and(
            eq(chatMessages.conversationId, conversationId),
            eq(chatMessages.isRead, false),
            // Mark as read only messages NOT sent by the current user
            ne(chatMessages.senderId, userId)
          )
        );
    } catch (error) {
      console.error('Error marking messages as read:', error);
      throw error;
    }
  }

  // Update user chat preferences
  async updateUserChatPreferences(
    userId: string,
    preferences: Partial<UserChatPreferences>
  ): Promise<UserChatPreferences> {
    try {
      // Try to update existing preferences
      const existing = await db
        .select()
        .from(userChatPreferences)
        .where(eq(userChatPreferences.userId, userId))
        .limit(1);

      if (existing.length > 0) {
        const [updated] = await db
          .update(userChatPreferences)
          .set({ 
            ...preferences, 
            updatedAt: new Date(),
            lastActiveAt: new Date()
          })
          .where(eq(userChatPreferences.userId, userId))
          .returning();
        
        return updated;
      } else {
        // Create new preferences
        const [newPrefs] = await db
          .insert(userChatPreferences)
          .values({
            userId,
            ...preferences,
          })
          .returning();
        
        return newPrefs;
      }
    } catch (error) {
      console.error('Error updating user chat preferences:', error);
      throw error;
    }
  }

  // Get user chat preferences
  async getUserChatPreferences(userId: string): Promise<UserChatPreferences | null> {
    try {
      const preferences = await db
        .select()
        .from(userChatPreferences)
        .where(eq(userChatPreferences.userId, userId))
        .limit(1);

      return preferences.length > 0 ? preferences[0] : null;
    } catch (error) {
      console.error('Error getting user chat preferences:', error);
      return null;
    }
  }

  // Get active admins for chat support
  async getActiveAdmins(): Promise<{ id: string; email: string; whatsappNumber?: string; wechatId?: string }[]> {
    try {
      const admins = await db
        .select({
          id: users.id,
          email: users.email,
          whatsappNumber: userChatPreferences.whatsappNumber,
          wechatId: userChatPreferences.wechatId,
        })
        .from(users)
        .leftJoin(userChatPreferences, eq(users.id, userChatPreferences.userId))
        .where(eq(users.isAdmin, true));

      return admins.map(admin => ({
        id: admin.id,
        email: admin.email || 'Unknown Admin',
        whatsappNumber: admin.whatsappNumber || undefined,
        wechatId: admin.wechatId || undefined,
      }));
    } catch (error) {
      console.error('Error getting active admins:', error);
      return [];
    }
  }

  // Close a conversation
  async closeConversation(conversationId: number): Promise<void> {
    try {
      await db
        .update(chatConversations)
        .set({ status: 'closed' })
        .where(eq(chatConversations.id, conversationId));
    } catch (error) {
      console.error('Error closing conversation:', error);
      throw error;
    }
  }

  // Reopen a conversation
  async reopenConversation(conversationId: number): Promise<void> {
    try {
      await db
        .update(chatConversations)
        .set({ status: 'active' })
        .where(eq(chatConversations.id, conversationId));
    } catch (error) {
      console.error('Error reopening conversation:', error);
      throw error;
    }
  }
}

export const chatService = new ChatService();