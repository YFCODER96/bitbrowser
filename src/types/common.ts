/**
 * 通用类型定义（zod schema）
 */

import { z } from "zod";

/** API响应基础结构 */
export const apiResponseSchema = z.object({
  success: z.boolean(),
  data: z.unknown().optional(),
  msg: z.string().optional(),
});

export type ApiResponse<T = any> = Omit<
  z.infer<typeof apiResponseSchema>,
  "data"
> & {
  data?: T;
};

/** Cookie对象 */
export const cookieSchema = z.object({
  name: z.string(),
  value: z.string(),
  domain: z.string(),
  path: z.string().optional(),
  expires: z.number().optional(),
  httpOnly: z.boolean().optional(),
  secure: z.boolean().optional(),
  session: z.boolean().optional(),
  sameSite: z.enum(["Strict", "Lax", "None"]).optional(),
  sameParty: z.boolean().optional(),
});

export type Cookie = z.infer<typeof cookieSchema>;
