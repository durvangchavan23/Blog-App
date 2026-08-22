import { Client, Account, ID } from "appwrite";
import { conf } from "../conf/conf";

export class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.account = new Account(this.client);
  }

  async signUp({ email, password, name }) {
    try {
      const result = await this.account.create({
        userId: ID.unique(),
        email: email.trim(),
        password: password,
        name: name.trim(),
      });

      return this.login({ email, password });
    } catch (error) {
      console.error("Error registering user", error);
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      const result = await this.account.createEmailPasswordSession({
        email,
        password,
      });

      return result;
    } catch (error) {
      console.error("Error loging in", error);
      return null;
    }
  }

  async logout() {
    try {
      await this.account.deleteSession({
        sessionId: "current",
      });
      return true;
    } catch (error) {
      console.error("Error logging out", error);
      return false;
    }
  }

  async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Error fetching current user", error);
        }

        return null;
    }
}

export const auth = new AuthService();
