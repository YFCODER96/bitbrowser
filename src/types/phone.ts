/**
 * 云手机相关类型定义（zod schema）
 */

import { z } from "zod";

/** 云手机指纹配置 */
export const cloudPhoneFingerPrintSchema = z.object({
  /** 基于 IP 生成对应的地理位置 */
  isIpCreatePosition: z.boolean().optional(),
  /** 基于 IP 生成对应国家的手机系统语言 */
  isIpCreateLanguage: z.boolean().optional(),
  /** 基于 IP 生成对应的时区 */
  isIpCreateTimeZone: z.boolean().optional(),
  /** 自定义时区，isIpCreateTimeZone 为 false 时设置 */
  timeZone: z.string().optional(),
  /** 自定义时区偏移量，isIpCreateTimeZone 为 false 时设置 */
  timeZoneOffset: z.number().optional(),
  /** 自定义语言，isIpCreateLanguage 为 false 时设置 */
  localeLanguage: z.string().optional(),
  /** 自定义经度，isIpCreatePosition 为 false 时设置 */
  longitude: z.string().optional(),
  /** 自定义纬度，isIpCreatePosition 为 false 时设置 */
  latitude: z.string().optional(),
});

export type CloudPhoneFingerPrint = z.infer<
  typeof cloudPhoneFingerPrintSchema
>;

/** 创建云手机环境参数 */
export const createPhoneOptionsSchema = z.object({
  /** 算力类型 ID（客户端创建环境界面顶部复制） */
  regionId: z.string(),
  /** 计费模式：0 套餐模式，1 临时计费模式 */
  envType: z.union([z.literal(0), z.literal(1)]),
  /** 算力类型：0 智能分配算力，1 临时算力，2 包月算力 */
  computeType: z.union([z.literal(0), z.literal(1), z.literal(2)]),
  /** 环境名称，最多 30 个字符 */
  name: z.string().optional(),
  /** 分组 ID */
  groupId: z.string().optional(),
  /** 环境备注，最多 500 个字符 */
  remark: z.string().optional(),
  /** 代理主机 */
  host: z.string(),
  /** 代理端口 */
  port: z.number(),
  /** 代理账号，最多 200 个字符 */
  proxyUserName: z.string(),
  /** 代理密码，最多 200 个字符 */
  proxyPassword: z.string(),
  /** 代理 IP 查询渠道，默认 DB-IP，可选 DB-IP、ip-api */
  ipCheckService: z.string().optional(),
  /** 代理 UDP 协议：1 开启，0 关闭 */
  udp: z.union([z.literal(0), z.literal(1)]).optional(),
  /** 指纹配置对象 */
  cloudPhonesFingerPrint: cloudPhoneFingerPrintSchema.optional(),
});

export type CreatePhoneOptions = z.infer<typeof createPhoneOptionsSchema>;

/** 修改云手机环境参数（算力类型 regionId 不可修改） */
export const updatePhoneOptionsSchema = createPhoneOptionsSchema
  .partial()
  .extend({
    /** 云手机环境 ID */
    id: z.string(),
  });

export type UpdatePhoneOptions = z.infer<typeof updatePhoneOptionsSchema>;

/** 云手机环境列表查询参数 */
export const listPhoneOptionsSchema = z.object({
  /** 分页，从 0 开始 */
  page: z.number(),
  /** 每页条数，最大 100 */
  pageSize: z.number().optional(),
  /** 分组 ID */
  groupId: z.string().optional(),
  /** 环境名称，模糊匹配 */
  name: z.string().optional(),
  /** 序号，精确匹配 */
  seq: z.number().optional(),
  /** 最小序号 */
  minSeq: z.number().optional(),
  /** 最大序号 */
  maxSeq: z.number().optional(),
  /** 代理 Host，精确匹配 */
  host: z.string().optional(),
  /** 计费类型，默认 1：按时计费模式；0：套餐模式 */
  envType: z.union([z.literal(0), z.literal(1)]).optional(),
});

export type ListPhoneOptions = z.infer<typeof listPhoneOptionsSchema>;

/** 云手机环境详情 */
export const phoneDetailSchema = z
  .object({
    id: z.string(),
  })
  .catchall(z.any());

export type PhoneDetail = z.infer<typeof phoneDetailSchema>;

/** 云手机环境列表结果 */
export const listPhoneResultSchema = z.object({
  page: z.number().optional(),
  pageSize: z.number().optional(),
  totalNum: z.number(),
  list: z.array(phoneDetailSchema),
});

export type ListPhoneResult = z.infer<typeof listPhoneResultSchema>;

/** 云手机分组 */
export const phoneGroupSchema = z
  .object({
    id: z.string(),
    groupName: z.string(),
    sortNum: z.number().optional(),
  })
  .catchall(z.any());

export type PhoneGroup = z.infer<typeof phoneGroupSchema>;

/** 云手机分组列表参数 */
export const listPhoneGroupOptionsSchema = z.object({
  page: z.number(),
  pageSize: z.number().optional(),
  all: z.boolean().optional(),
});

export type ListPhoneGroupOptions = z.infer<
  typeof listPhoneGroupOptionsSchema
>;

/** 云手机分组列表结果 */
export const listPhoneGroupResultSchema = z.object({
  page: z.number().optional(),
  pageSize: z.number().optional(),
  totalNum: z.number(),
  list: z.array(phoneGroupSchema),
});

export type ListPhoneGroupResult = z.infer<
  typeof listPhoneGroupResultSchema
>;

/** 添加云手机分组参数 */
export const addPhoneGroupOptionsSchema = z.object({
  groupName: z.string(),
  sortNum: z.number(),
});

export type AddPhoneGroupOptions = z.infer<
  typeof addPhoneGroupOptionsSchema
>;

/** 修改云手机分组参数 */
export const editPhoneGroupOptionsSchema = addPhoneGroupOptionsSchema.extend({
  id: z.string(),
});

export type EditPhoneGroupOptions = z.infer<
  typeof editPhoneGroupOptionsSchema
>;

/** 批量修改云手机备注参数 */
export const batchUpdatePhoneRemarkOptionsSchema = z.object({
  phoneIds: z.array(z.string()),
  remark: z.string(),
  /** 1 替换模式（默认），2 追加模式 */
  remarkType: z.union([z.literal(1), z.literal(2)]).optional(),
});

export type BatchUpdatePhoneRemarkOptions = z.infer<
  typeof batchUpdatePhoneRemarkOptionsSchema
>;

/** 批量修改云手机分组参数 */
export const batchUpdatePhoneGroupOptionsSchema = z.object({
  groupId: z.string(),
  phoneIds: z.array(z.string()),
});

export type BatchUpdatePhoneGroupOptions = z.infer<
  typeof batchUpdatePhoneGroupOptionsSchema
>;

/** 批量修改云手机代理参数 */
export const batchUpdatePhoneProxyOptionsSchema = z.object({
  phoneIds: z.array(z.string()),
  host: z.string(),
  port: z.number(),
  proxyUserName: z.string(),
  proxyPassword: z.string(),
});

export type BatchUpdatePhoneProxyOptions = z.infer<
  typeof batchUpdatePhoneProxyOptionsSchema
>;

/** 云手机 ADB 信息 */
export const phoneAdbInfoSchema = z
  .object({
    /** ADB 连接密码 */
    code: z.string(),
    port: z.number(),
    ip: z.string(),
  })
  .catchall(z.any());

export type PhoneAdbInfo = z.infer<typeof phoneAdbInfoSchema>;

/** 云手机已安装应用信息 */
export const installedAppSchema = z.record(z.string(), z.any());

export type InstalledApp = z.infer<typeof installedAppSchema>;
