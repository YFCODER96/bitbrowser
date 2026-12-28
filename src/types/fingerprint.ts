/**
 * 浏览器指纹相关类型定义（zod schema）
 */

import { z } from "zod";

/** 浏览器指纹配置 */
export const browserFingerPrintSchema = z.object({
  /** 内核，chrome | firefox，默认chrome */
  coreProduct: z.enum(["chrome", "firefox"]).optional(),
  /** chrome内核默认130，firefox内核默认128 */
  coreVersion: z.string().optional(),
  /** 操作系统平台 PC | Android | IOS */
  ostype: z.enum(["PC", "Android", "IOS"]).optional(),
  /** navigator.platform值 Windows=>Win32, macOS=>MacIntel, Linux=>Linux x86_64 */
  os: z.enum(["Win32", "MacIntel", "Linux x86_64", "iPhone", "Linux armv81"]).optional(),
  /** 操作系统版本，windows: '11,10', Android: '14,13,12', iOS: '17.0,16.6' */
  osVersion: z.string().optional(),
  /** 浏览器版本，建议与coreVersion保持一致 */
  version: z.string().optional(),
  /** UA，不填则自动生成 */
  userAgent: z.string().optional(),
  /** 基于IP生成对应的时区 */
  isIpCreateTimeZone: z.boolean().optional(),
  /** 时区 */
  timeZone: z.string().optional(),
  /** 时区偏移量 */
  timeZoneOffset: z.number().optional(),
  /** webrtc 0=>替换, 1=>允许, 2=>禁止, 3=>隐私 */
  webRTC: z.enum(["0", "1", "2", "3"]).optional(),
  /** 忽略https证书错误 */
  ignoreHttpsErrors: z.boolean().optional(),
  /** 地理位置 0=>询问, 1=>允许, 2=>禁止 */
  position: z.enum(["0", "1", "2"]).optional(),
  /** 是否基于IP生成对应的地理位置 */
  isIpCreatePosition: z.boolean().optional(),
  /** 纬度 */
  lat: z.string().optional(),
  /** 经度 */
  lng: z.string().optional(),
  /** 精度米 */
  precisionData: z.string().optional(),
  /** 是否基于IP生成对应国家的浏览器语言 */
  isIpCreateLanguage: z.boolean().optional(),
  /** 语言列表 */
  languages: z.string().optional(),
  /** 是否基于IP生成对应国家的浏览器界面语言 */
  isIpCreateDisplayLanguage: z.boolean().optional(),
  /** 浏览器界面语言 */
  displayLanguages: z.string().optional(),
  /** 窗口宽度 */
  openWidth: z.number().optional(),
  /** 窗口高度 */
  openHeight: z.number().optional(),
  /** 分辨率类型 0=>跟随电脑, 1=>自定义 */
  resolutionType: z.enum(["0", "1"]).optional(),
  /** 自定义分辨率 */
  resolution: z.string().optional(),
  /** 约束窗口最大尺寸不超过分辨率 */
  windowSizeLimit: z.boolean().optional(),
  /** 显示缩放比例 */
  devicePixelRatio: z.number().optional(),
  /** 字体生成类型 0=>系统默认 | 2=>随机 */
  fontType: z.enum(["0", "2"]).optional(),
  /** canvas 0随机｜1关闭 */
  canvas: z.enum(["0", "1"]).optional(),
  /** webGL图像，0随机｜1关闭 */
  webGL: z.enum(["0", "1"]).optional(),
  /** webgl元数据 0自定义｜1关闭 */
  webGLMeta: z.enum(["0", "1"]).optional(),
  /** webGL厂商值 */
  webGLManufacturer: z.string().optional(),
  /** webGL渲染值 */
  webGLRender: z.string().optional(),
  /** audioContext值，0随机｜1关闭 */
  audioContext: z.enum(["0", "1"]).optional(),
  /** 媒体设备，0随机 | 1关闭 */
  mediaDevice: z.enum(["0", "1"]).optional(),
  /** Speech Voices，0随机｜1关闭 */
  speechVoices: z.enum(["0", "1"]).optional(),
  /** 硬件并发数 */
  hardwareConcurrency: z.string().optional(),
  /** 设备内存 */
  deviceMemory: z.string().optional(),
  /** doNotTrack 1开启｜0关闭 */
  doNotTrack: z.enum(["0", "1"]).optional(),
  /** ClientRects */
  clientRectNoiseEnabled: z.boolean().optional(),
  /** 端口扫描保护 0开启｜1关闭 */
  portScanProtect: z.enum(["0", "1"]).optional(),
  /** 端口白名单 */
  portWhiteList: z.string().optional(),
  /** 自定义设备信息 */
  deviceInfoEnabled: z.boolean().optional(),
  /** 计算机名 */
  computerName: z.string().optional(),
  /** MAC地址 */
  macAddr: z.string().optional(),
  /** 主机IP */
  hostIP: z.string().optional(),
  /** ssl是否禁用特性 */
  disableSslCipherSuitesFlag: z.boolean().optional(),
  /** ssl禁用特性 */
  disableSslCipherSuites: z.any().optional(),
  /** 是否启用插件指纹 */
  enablePlugins: z.boolean().optional(),
  /** 插件指纹值 */
  plugins: z.string().optional(),
  /** 启动参数 */
  launchArgs: z.string().optional(),
  /** 系统版本号，如 10.0.0 */
  platformVersion: z.string().optional(),
  /** 批量随机指纹（批量修改设备类型时使用） */
  batchRandom: z.boolean().optional(),
  /** 批量更新指纹（批量修改设备类型时使用） */
  batchUpdateFingerPrint: z.boolean().optional(),
});

export type BrowserFingerPrint = z.infer<typeof browserFingerPrintSchema>;
