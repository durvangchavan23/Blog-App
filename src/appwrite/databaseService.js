import { conf } from "../conf/conf";
import { Client, ID, Query, TablesDB } from "appwrite";

export class Service {
  client = new Client();
  databases;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.databases = new TablesDB(this.client);
  }

  async createPost({ title, content, featuredImage, status, userId }) {
    try {
      const result = await this.databases.createRow({
        databaseId: conf.appwriteDatabaseId,
        tableId: conf.appwriteCollectionId,
        rowId: ID.unique(),
        data: {
          title: title.trim(),
          content: content.trim(),
          featuredImage,
          status,
          userId,
        },
      });

      return result;
    } catch (error) {
      console.log("Error uploading post", error);
      throw error;
    }
  }

  async getPost(rowId) {
    try {
      const result = await this.databases.getRow({
        databaseId: conf.appwriteDatabaseId,
        tableId: conf.appwriteCollectionId,
        rowId: rowId,
      });

      return result;
    } catch (error) {
      console.error("Error getting post", error);
      return false;
    }
  }

  async updatePost(rowId, { title, content, status, featuredImage }) {
    try {
      const result = await this.databases.updateRow({
        databaseId: conf.appwriteDatabaseId,
        tableId: conf.appwriteCollectionId,
        rowId: rowId,
        data: {
          title: title.trim(),
          content: content.trim(),
          status,
          featuredImage,
        },
      });

      return result;
    } catch (error) {
      console.error("Error updating post", error);
      throw error;
    }
  }

  async deletePost(rowId) {
    try {
      await this.databases.deleteRow({
        databaseId: conf.appwriteDatabaseId,
        tableId: conf.appwriteCollectionId,
        rowId: rowId,
      });

      return true;
    } catch (error) {
      console.error("Error deleting post", error);
      return false;
    }
  }

  async getPosts(queries = [Query.equal("status", "active")]) {
    try {
      const result = await this.databases.listRows({
        databaseId: conf.appwriteDatabaseId,
        tableId: conf.appwriteCollectionId,
        queries,
      });

      return result;
    } catch (error) {
      console.error("Error fetching posts", error);
      throw error;
    }
  }
}

export const service = new Service();
