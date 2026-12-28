/**
 * 本地库数据API
 * 独立于客户端的本地日志记录系统，可在“操作日志>本地库数据”页面查看记录
 */

import type {
  ApiResponse,
  ListExtraLogOptions,
  ListExtraLogResult,
  AddExtraLogOptions,
  UpdateExtraLogOptions,
  ExtraLog,
} from "../types/index.js";
import { BaseAPI } from "./base.js";

export class LocalDbAPI extends BaseAPI {
  /**
   * 分页查询日志列表
   * POST /extralog/list
   */
  async list(
    options: ListExtraLogOptions,
  ): Promise<ApiResponse<ListExtraLogResult>> {
    return this.client
      .post<ApiResponse<ListExtraLogResult>>("/extralog/list", options)
      .then((res) => res.data);
  }

  /**
   * 添加日志
   * POST /extralog/add
   */
  async add(options: AddExtraLogOptions): Promise<ApiResponse<ExtraLog>> {
    return this.client
      .post<ApiResponse<ExtraLog>>("/extralog/add", options)
      .then((res) => res.data);
  }

  /**
   * 更新日志
   * POST /extralog/update
   */
  async update(options: UpdateExtraLogOptions): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/extralog/update", options)
      .then((res) => res.data);
  }

  /**
   * 删除日志（实际接口需要传 ids 数组）
   * POST /extralog/delete
   * @param ids 记录ID或记录ID数组
   */
  async delete(ids: number | number[]): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/extralog/delete", {
        ids: Array.isArray(ids) ? ids : [ids],
      })
      .then((res) => res.data);
  }

  /**
   * 获取日志详情
   * POST /extralog/detail
   * @param id 记录ID
   */
  async detail(id: number): Promise<ApiResponse<ExtraLog>> {
    return this.client
      .post<ApiResponse<ExtraLog>>("/extralog/detail", { id })
      .then((res) => res.data);
  }

  /**
   * 清空日志记录（不可恢复）
   * POST /extralog/clear
   */
  async clear(): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/extralog/clear")
      .then((res) => res.data);
  }
}
