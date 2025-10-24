import { ServiceBase } from "../../base/ServiceBase.js";
import { Response } from "../responses/Response.js";
import { CreateAdopterModel } from "../requests/CreateAdopterModel.js";

export class AdopterService extends ServiceBase {
  constructor() {
    super("/api/adopters");
  }

  async getAdopterById<T>(
    id: unknown,
    includeCats?: unknown,
    config = this.defaultConfig,
  ): Promise<Response<T>> {
    const queryParams = new URLSearchParams();
    if (includeCats !== undefined) {
      queryParams.append("includeCats", String(includeCats));
    }
    if (queryParams.toString()) {
      config.params = queryParams;
    }
    return await this.get<T>(`${this.url}/${id}`, config);
  }

  async deleteAdopter<T>(id: unknown, config = this.defaultConfig): Promise<Response<T>> {
    return await this.delete<T>(`${this.url}/${id}`, config);
  }

  async getAllAdopters<T>(config = this.defaultConfig): Promise<Response<T>> {
    return await this.get<T>(this.url, config);
  }

  async addAdopter<T>(
    adopter: CreateAdopterModel,
    config = this.defaultConfig,
  ): Promise<Response<T>> {
    return await this.post<T>(this.url, adopter, config);
  }
}
