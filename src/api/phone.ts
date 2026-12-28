/**
 * 云手机API
 * 注意：云手机接口并发限制为每秒 1 次请求；开机、关机、一键新机等接口为异步接口
 */

import type {
  ApiResponse,
  CreatePhoneOptions,
  UpdatePhoneOptions,
  ListPhoneOptions,
  ListPhoneResult,
  PhoneDetail,
  PhoneGroup,
  ListPhoneGroupOptions,
  ListPhoneGroupResult,
  AddPhoneGroupOptions,
  EditPhoneGroupOptions,
  BatchUpdatePhoneRemarkOptions,
  BatchUpdatePhoneGroupOptions,
  BatchUpdatePhoneProxyOptions,
  PhoneAdbInfo,
  InstalledApp,
} from "../types/index.js";
import { BaseAPI } from "./base.js";

export class PhoneAPI extends BaseAPI {
  /**
   * 创建云手机环境
   * POST /phone/profile/add
   */
  async addProfile(options: CreatePhoneOptions): Promise<ApiResponse<PhoneDetail>> {
    return this.client
      .post<ApiResponse<PhoneDetail>>("/phone/profile/add", options)
      .then((res) => res.data);
  }

  /**
   * 修改云手机环境（算力类型 regionId 不可修改）
   * POST /phone/profile/update
   */
  async updateProfile(options: UpdatePhoneOptions): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/profile/update", options)
      .then((res) => res.data);
  }

  /**
   * 一键新机（异步，每个环境每月最多 60 次，大概需要 5 分钟）
   * POST /phone/profile/recover
   */
  async recoverProfile(id: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/profile/recover", { id })
      .then((res) => res.data);
  }

  /**
   * 获取云手机环境列表
   * POST /phone/list
   */
  async list(options: ListPhoneOptions): Promise<ApiResponse<ListPhoneResult>> {
    return this.client
      .post<ApiResponse<ListPhoneResult>>("/phone/list", options)
      .then((res) => res.data);
  }

  /**
   * 获取云手机配置详情
   * POST /phone/detail
   */
  async detail(id: string): Promise<ApiResponse<PhoneDetail>> {
    return this.client
      .post<ApiResponse<PhoneDetail>>("/phone/detail", { id })
      .then((res) => res.data);
  }

  /**
   * 删除云手机环境（支持批量，未关闭/打开中/关闭中均不可删除）
   * POST /phone/delete
   */
  async delete(ids: string[]): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/delete", { ids })
      .then((res) => res.data);
  }

  /**
   * 打开云手机（异步，可用 running 查询是否已开机）
   * POST /phone/openphone
   */
  async open(id: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/openphone", { id })
      .then((res) => res.data);
  }

  /**
   * 挂起云手机（窗口关闭，但云端继续运行并计费）
   * POST /phone/suspend
   */
  async suspend(id: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/suspend", { id })
      .then((res) => res.data);
  }

  /**
   * 关机云手机（窗口关闭并关机，停止计费）
   * POST /phone/shutdown
   */
  async shutdown(id: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/shutdown", { id })
      .then((res) => res.data);
  }

  /**
   * 重启云手机
   * POST /phone/restart
   */
  async restart(id: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/restart", { id })
      .then((res) => res.data);
  }

  /**
   * 获取云手机开机状态
   * POST /phone/running
   * @returns data 为 true 表示已开机，false 表示未开机
   */
  async running(id: string): Promise<ApiResponse<boolean>> {
    return this.client
      .post<ApiResponse<boolean>>("/phone/running", { id })
      .then((res) => res.data);
  }

  /**
   * 开启/关闭云手机 Root 权限（异步，需云手机开机状态下操作）
   * POST /phone/root/switch
   */
  async switchRoot(id: string, enable: boolean): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/root/switch", { id, enable })
      .then((res) => res.data);
  }

  /**
   * 上传文件到云手机（必须等待上一次上传完成后再调用）
   * POST /phone/uploadFile
   * @param path 本地文件绝对路径
   * @param ids 云手机环境ID集合
   */
  async uploadFile(path: string, ids: string[]): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/uploadFile", { path, ids })
      .then((res) => res.data);
  }

  /**
   * 删除云手机正在上传的文件及缓存
   * POST /phone/clearUploadCache
   * @param path 本地文件绝对路径
   */
  async clearUploadCache(path: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/clearUploadCache", { path })
      .then((res) => res.data);
  }

  /**
   * 清空 APP 数据（会清理登录状态）
   * POST /phone/clearAppData
   */
  async clearAppData(id: string, packageName: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/clearAppData", { id, packageName })
      .then((res) => res.data);
  }

  /**
   * 安装应用市场中的 APP
   * POST /phone/installApp
   */
  async installApp(id: string, appId: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/installApp", { id, appId })
      .then((res) => res.data);
  }

  /**
   * 卸载应用
   * POST /phone/unInstallApp
   */
  async uninstallApp(id: string, packageName: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/unInstallApp", { id, packageName })
      .then((res) => res.data);
  }

  /**
   * 打开应用
   * POST /phone/launchApp
   */
  async launchApp(id: string, packageName: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/launchApp", { id, packageName })
      .then((res) => res.data);
  }

  /**
   * 关闭应用（APP 将在后台继续运行）
   * POST /phone/closeApp
   */
  async closeApp(id: string, packageName: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/closeApp", { id, packageName })
      .then((res) => res.data);
  }

  /**
   * 获取云手机上已安装的 APP 列表
   * POST /phone/getInstalledAppList
   */
  async getInstalledAppList(id: string): Promise<ApiResponse<InstalledApp[]>> {
    return this.client
      .post<ApiResponse<InstalledApp[]>>("/phone/getInstalledAppList", { id })
      .then((res) => res.data);
  }

  /**
   * 获取 ADB 连接信息（云手机必须处于开机状态）
   * POST /phone/adb/get
   */
  async getAdb(id: string): Promise<ApiResponse<PhoneAdbInfo>> {
    return this.client
      .post<ApiResponse<PhoneAdbInfo>>("/phone/adb/get", { id })
      .then((res) => res.data);
  }

  /**
   * 开启云手机 ADB（云手机必须处于开机状态）
   * POST /phone/adb/enable
   */
  async enableAdb(ids: string[]): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/adb/enable", { ids })
      .then((res) => res.data);
  }

  /**
   * 关闭云手机 ADB（云手机必须处于开机状态）
   * POST /phone/adb/disable
   */
  async disableAdb(ids: string[]): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/adb/disable", { ids })
      .then((res) => res.data);
  }

  /**
   * 获取云手机分组列表
   * POST /phone/group/list
   */
  async listGroups(
    options: ListPhoneGroupOptions,
  ): Promise<ApiResponse<ListPhoneGroupResult>> {
    return this.client
      .post<ApiResponse<ListPhoneGroupResult>>("/phone/group/list", options)
      .then((res) => res.data);
  }

  /**
   * 添加云手机分组
   * POST /phone/group/add
   */
  async addGroup(options: AddPhoneGroupOptions): Promise<ApiResponse<PhoneGroup>> {
    return this.client
      .post<ApiResponse<PhoneGroup>>("/phone/group/add", options)
      .then((res) => res.data);
  }

  /**
   * 修改云手机分组
   * POST /phone/group/edit
   */
  async editGroup(options: EditPhoneGroupOptions): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/group/edit", options)
      .then((res) => res.data);
  }

  /**
   * 删除云手机分组
   * POST /phone/group/delete
   */
  async deleteGroup(id: string): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/group/delete", { id })
      .then((res) => res.data);
  }

  /**
   * 批量修改云手机备注
   * POST /phone/batchUpdate/remark
   */
  async batchUpdateRemark(
    options: BatchUpdatePhoneRemarkOptions,
  ): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/batchUpdate/remark", options)
      .then((res) => res.data);
  }

  /**
   * 批量修改云手机分组
   * POST /phone/batchUpdate/group
   */
  async batchUpdateGroup(
    options: BatchUpdatePhoneGroupOptions,
  ): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/batchUpdate/group", options)
      .then((res) => res.data);
  }

  /**
   * 批量修改云手机代理
   * POST /phone/batchUpdate/proxy
   */
  async batchUpdateProxy(
    options: BatchUpdatePhoneProxyOptions,
  ): Promise<ApiResponse> {
    return this.client
      .post<ApiResponse>("/phone/batchUpdate/proxy", options)
      .then((res) => res.data);
  }
}
