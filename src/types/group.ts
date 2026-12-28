/**
 * 分组相关类型定义（zod schema）
 */

import { z } from "zod";

/** 浏览器窗口分组 */
export const browserGroupSchema = z
  .object({
    /** 分组 ID */
    id: z.string(),
    /** 分组名称 */
    groupName: z.string(),
    /** 排序数字 */
    sortNum: z.number().optional(),
    userId: z.string().optional(),
    mainUserId: z.string().optional(),
    createdBy: z.string().optional(),
    createdTime: z.string().optional(),
    updateTime: z.string().optional(),
    isDelete: z.number().optional(),
  })
  .catchall(z.any());

export type BrowserGroup = z.infer<typeof browserGroupSchema>;

/** 查询分组列表参数 */
export const listGroupOptionsSchema = z.object({
  /** 分页，从 0 开始 */
  page: z.number(),
  /** 每页条数，最大 100 */
  pageSize: z.number().optional(),
  /** 是否获取权限范围内的所有分组 */
  all: z.boolean().optional(),
});

export type ListGroupOptions = z.infer<typeof listGroupOptionsSchema>;

/** 查询分组列表结果 */
export const listGroupResultSchema = z.object({
  page: z.number().optional(),
  pageSize: z.number().optional(),
  totalNum: z.number(),
  list: z.array(browserGroupSchema),
});

export type ListGroupResult = z.infer<typeof listGroupResultSchema>;

/** 添加分组参数 */
export const addGroupOptionsSchema = z.object({
  /** 分组名称 */
  groupName: z.string(),
  /** 排序数字 */
  sortNum: z.number(),
});

export type AddGroupOptions = z.infer<typeof addGroupOptionsSchema>;

/** 修改分组参数 */
export const editGroupOptionsSchema = addGroupOptionsSchema.extend({
  /** 分组 ID */
  id: z.string(),
});

export type EditGroupOptions = z.infer<typeof editGroupOptionsSchema>;
