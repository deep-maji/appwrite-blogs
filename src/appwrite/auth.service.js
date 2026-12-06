import { Client, Account, ID } from "appwrite";
import config from "../config/config"

export class AuthService {
  client = new Client();
  account

  constructor() {
    this.client
      .setEndpoint(config.appwriteUrl)
      .setProject(config.appwriteProjectId)

    this.account = new Account(this.client);
  }

  async createUser({ email, password, name }) {
    try {
      const useraccount = await this.account.create({ userId: ID.unique(), email, password, name });
      if (useraccount) {
        return await this.login({ email, password });
      }
      else {
        return useraccount;
      }
    } catch (error) {
      console.log("APPWRITE Service :: createUser :: error", error);
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      const result = await this.account.createEmailPasswordSession({ email, password });
      return result;
    } catch (error) {
      console.log("APPWRITE Service :: login :: error", error);
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      console.log("APPWRITE Service :: getCurrentUser :: error", error);
    }

    return null;
  }

  async logout() {
    try {
      return await this.account.deleteSessions(); // DELETE ALL SESSIONS FROM OTHER DEVICES AND TABS TOO.
    } catch (error) {
      console.log("APPWRITE Service :: logout :: error", error);
      throw error;
    }
  }

}

const authService = new AuthService();

export default authService;