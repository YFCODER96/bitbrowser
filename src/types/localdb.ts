/**
 * 本地库数据（操作日志）相关类型定义（zod schema）
 */

import { z } from "zod";

/** 本地库日志记录 */
export const extraLogSchema = z.object({
  /** 记录 ID */
  id: z.number(),
  log_username: z.string().optional(),
  log_userid: z.string().optional(),
  created_time: z.string().optional(),
  /** 自定义 name */
  log_name: z.string(),
  /** 自定义 key */
  log_key: z.string(),
  /** 自定义 type */
  log_type: z.string(),
  /** 自定义 value */
  log_value: z.string(),
  /** 自定义 desc */
  log_desc: z.string().optional(),
  /** 自定义 remark */
  log_remark: z.string().optional(),
  /** 自定义 info 内容，可存储序列化后的结构型数据 */
  log_extra_info: z.string().optional(),
});

export type ExtraLog = z.infer<typeof extraLogSchema>;

/** 分页查询本地库日志参数 */
export const listExtraLogOptionsSchema = z.object({
  /** 页码，从 0 开始 */
  page: z.number(),
  /** 分页条数，默认 10 */
  page_size: z.number().optional(),
  /** 查询字段，具体字段参考添加日志接口 */
  search_key: z.string().optional(),
  /** 查询字段值，模糊查询 */
  search_value: z.string().optional(),
  /** 排序参数，默认根据 id 排序 */
  order_by: z.enum(["desc", "asc"]).optional(),
});

export type ListExtraLogOptions = z.infer<typeof listExtraLogOptionsSchema>;

/** 分页查询本地库日志结果 */
export const listExtraLogResultSchema = z.object({
  list: z.array(extraLogSchema),
  total: z.number(),
});

export type ListExtraLogResult = z.infer<typeof listExtraLogResultSchema>;

/** 添加本地库日志参数 */
export const addExtraLogOptionsSchema = z.object({
  log_name: z.string(),
  log_key: z.string(),
  log_type: z.string(),
  log_value: z.string(),
  log_desc: z.string().optional(),
  log_remark: z.string().optional(),
  /** 自定义 info 内容，可存储序列化后的结构型数据 */
  log_extra_info: z.string().optional(),
});

export type AddExtraLogOptions = z.infer<typeof addExtraLogOptionsSchema>;

/** 更新本地库日志参数 */
export const updateExtraLogOptionsSchema = addExtraLogOptionsSchema
  .partial()
  .extend({
    /** 记录 ID */
    id: z.number(),
  });

export type UpdateExtraLogOptions = z.infer<
  typeof updateExtraLogOptionsSchema
>;
