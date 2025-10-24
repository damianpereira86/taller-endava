import { ServiceBase } from "../../base/ServiceBase.js";
import { CatWithoutIDModel } from "../requests/CatWithoutIDModel.js";
import { CatPatchModel } from "../requests/CatPatchModel.js";
import { Response } from "../responses/Response.js";

export class CatService extends ServiceBase {
  constructor() {
    super("/api/cats");
  }

  async getAllCats<T>(
    params: URLSearchParams = new URLSearchParams(),
    config = this.defaultConfig,
  ): Promise<Response<T>> {
    config.params = params;
    return await this.get<T>(this.url, config);
  }

  async addCat<T>(cat: CatWithoutIDModel, config = this.defaultConfig): Promise<Response<T>> {
    return await this.post<T>(this.url, cat, config);
  }

  async getCatById<T>(id: unknown, config = this.defaultConfig): Promise<Response<T>> {
    return await this.get<T>(`${this.url}/${id}`, config);
  }

  async updateCat<T>(
    id: unknown,
    cat: CatWithoutIDModel,
    config = this.defaultConfig,
  ): Promise<Response<T>> {
    return await this.put<T>(`${this.url}/${id}`, cat, config);
  }

  async partialUpdateCat<T>(
    id: unknown,
    cat: CatPatchModel,
    config = this.defaultConfig,
  ): Promise<Response<T>> {
    return await this.patch<T>(`${this.url}/${id}`, cat, config);
  }

  async deleteCat<T>(id: unknown, config = this.defaultConfig): Promise<Response<T>> {
    return await this.delete<T>(`${this.url}/${id}`, config);
  }
}
