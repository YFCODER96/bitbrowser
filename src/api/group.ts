/**
 * 浏览器分组管理API
 */

import type {
  ApiResponse,
  ListGroupOptions,
  ListGroupResult,
  AddGroupOptions,
  EditGroupOptions,
  BrowserGroup,
} from "../types/index.js";
import { BaseAPI } from "./base.js";

export class GroupAPI extends BaseAPI {
  /**
   * 查询分组列表
   * POST /group/list
   */
  async list(options: ListGroupOptions): Promise<ApiResponse<ListGroupResult>> {
    return this.client
      .post<ApiResponse<ListGroupResult>>("/group/list", options)
      .then((res) => res.data);
  }

  /**
   * 添加分组
   * POST /group/add
   */
  async add(options: AddGroupOptions): Promise<ApiResponse<BrowserGroup>> {
    return this.client
      .post<ApiResponse<BrowserGroup>>("/group/add", options)
      .then((res) => res.data);
  }

  /**
   * 修改分组
   * POST /group/edit
   */
  async edit(options: EditGroupOptions): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/group/edit", options)
      .then((res) => res.data);
  }

  /**
   * 删除分组
   * POST /group/delete
   * @param id 分组ID
   */
  async delete(id: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/group/delete", { id })
      .then((res) => res.data);
  }

  /**
   * 获取分组详情
   * POST /group/detail
   * @param id 分组ID
   */
  async detail(id: string): Promise<ApiResponse<BrowserGroup>> {
    return this.client
      .post<ApiResponse<BrowserGroup>>("/group/detail", { id })
      .then((res) => res.data);
  }
}
