import { conf } from "../conf/conf";
import { Client, ID, Storage } from "appwrite";

export class StorageService {
  client = new Client();
  bucket;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.bucket = new Storage(this.client);
  }

  async uploadFile(file) {
    try {
      const result = await this.bucket.createFile({
        bucketId: conf.appwriteBucketId,
        fileId: ID.unique(),
        file,
      });

      return result;
    } catch (error) {
      console.error("Error uploading file", error);
      throw error;
    }
  }

  async deleteFile(fileId) {
    try {
      await this.bucket.deleteFile({
        bucketId: conf.appwriteBucketId,
        fileId,
      });

      return true;
    } catch (error) {
      console.error("Error deleting file", error);
      return false;
    }
  }

  async getFileView(fileId) {
    try {
      const result = this.bucket.getFileView({
        bucketId: conf.appwriteBucketId,
        fileId,
      });

      return result;
    } catch (error) {
      console.error("Error getting file preview", error);
      return false;
    }
  }
}

export const storageService = new StorageService();
