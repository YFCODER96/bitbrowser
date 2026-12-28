/**
 * 代理相关类型定义（zod schema）
 */

import { z } from "zod";

/** 代理检测参数 */
export const checkProxyOptionsSchema = z.object({
  /** 代理主机 */
  host: z.string(),
  /** 代理端口 */
  port: z.number(),
  /** 代理类型 */
  proxyType: z.enum(["http", "https", "socks5", "ssh"]),
  /** 代理用户名 */
  proxyUserName: z.string().optional(),
  /** 代理密码 */
  proxyPassword: z.string().optional(),
  /** IP检测渠道 */
  ipCheckService: z.enum(["ip123in", "ip-api"]).optional(),
  /** 检测IP是否已使用 */
  checkExists: z.union([z.literal(0), z.literal(1)]).optional(),
});

export type CheckProxyOptions = z.infer<typeof checkProxyOptionsSchema>;

/** 代理检测数据 */
export const checkProxyDataSchema = z.object({
  ip: z.string(),
  countryName: z.string(),
  stateProv: z.string(),
  countryCode: z.string(),
  region: z.string(),
  city: z.string(),
  languages: z.string(),
  timeZone: z.string(),
  offset: z.string(),
  longitude: z.string(),
  latitude: z.string(),
  zip: z.string(),
  status: z.number(),
  used: z.boolean(),
  usedTime: z.string().nullable(),
});

/** 代理检测结果 */
export const checkProxyResultSchema = z.object({
  success: z.boolean(),
  data: checkProxyDataSchema,
  message: z.string().optional(),
});

export type CheckProxyResult = z.infer<typeof checkProxyResultSchema>;
