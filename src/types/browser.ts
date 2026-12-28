/**
 * 浏览器相关类型定义（zod schema）
 */

import { z } from "zod";
import { browserFingerPrintSchema } from "./fingerprint.js";

/** 创建/更新浏览器窗口参数 */
export const createBrowserOptionsSchema = z.object({
  /** 窗口名称 */
  name: z.string().optional(),
  /** 分组ID */
  groupId: z.string().optional(),
  /** 账号平台URL */
  platform: z.string().optional(),
  /** 额外打开的url，多个用逗号分隔 */
  url: z.string().optional(),
  /** 备注信息 */
  remark: z.string().optional(),
  /** 平台账号用户名 */
  userName: z.string().optional(),
  /** 平台账号密码 */
  password: z.string().optional(),
  /** 多开设置，1 允许，0 禁止 */
  isSynOpen: z.union([z.literal(0), z.literal(1)]).optional(),
  /** 2FA密钥 */
  faSecretKey: z.string().optional(),
  /** cookie字符串 */
  cookie: z.string().optional(),
  /** 代理方式，2自定义，3提取IP */
  proxyMethod: z.union([z.literal(2), z.literal(3)]).optional(),
  /** 代理类型 */
  proxyType: z
    .enum(["noproxy", "http", "https", "socks5", "ssh"])
    .optional(),
  /** 代理主机 */
  host: z.string().optional(),
  /** 代理端口 */
  port: z.number().optional(),
  /** IP信息查询库 */
  ipCheckService: z.enum(["ip-api", "ip123in", "luminati"]).optional(),
  /** 是否是IPv6 */
  isIpv6: z.boolean().optional(),
  /** 代理账号 */
  proxyUserName: z.string().optional(),
  /** 代理密码 */
  proxyPassword: z.string().optional(),
  /** 代理刷新URL */
  refreshProxyUrl: z.string().optional(),
  /** 是否开启UDP协议 */
  enableSocks5Udp: z.boolean().optional(),
  /** 国家地区code */
  country: z.string().optional(),
  /** 州/省code */
  province: z.string().optional(),
  /** 城市code */
  city: z.string().optional(),
  /** 浏览器工作台页面 */
  workbench: z.enum(["localserver", "disable"]).optional(),
  /** 禁止加载图片 */
  abortImage: z.boolean().optional(),
  /** 禁止加载固定大小以上的图片 */
  abortImageMaxSize: z.number().optional(),
  /** 禁止视频自动播放 */
  abortMedia: z.boolean().optional(),
  /** 浏览器静音 */
  muteAudio: z.boolean().optional(),
  /** 网络不通停止打开 */
  stopWhileNetError: z.boolean().optional(),
  /** IP发生变化停止打开 */
  stopWhileIpChange: z.boolean().optional(),
  /** IP对应国家发生变化停止打开 */
  stopWhileCountryChange: z.boolean().optional(),
  /** 提取IP链接 */
  dynamicIpUrl: z.string().optional(),
  /** 提取链接服务商 */
  dynamicIpChannel: z
    .enum(["rola", "doveip", "cloudam", "ipidea", "common"])
    .optional(),
  /** 提取IP，每次打开都提取新IP */
  isDynamicIpChangeIp: z.boolean().optional(),
  /** 提取IP校验重复 */
  duplicateCheck: z.union([z.literal(0), z.literal(1)]).optional(),
  /** 是否使用全局的动态代理信息 */
  isGlobalProxyInfo: z.boolean().optional(),
  /** 是否同步浏览器tabs */
  syncTabs: z.boolean().optional(),
  /** 同步Cookie */
  syncCookies: z.boolean().optional(),
  /** 同步IndexedDB */
  syncIndexedDb: z.boolean().optional(),
  /** 同步Local Storage */
  syncLocalStorage: z.boolean().optional(),
  /** 同步书签 */
  syncBookmarks: z.boolean().optional(),
  /** 同步已保存的密码 */
  syncAuthorization: z.boolean().optional(),
  /** 禁止保存密码弹窗 */
  credentialsEnableService: z.boolean().optional(),
  /** 同步历史记录 */
  syncHistory: z.boolean().optional(),
  /** 同步扩展应用数据 */
  syncExtensions: z.boolean().optional(),
  /** 根据平台用户名密码校验重复 */
  isValidUsername: z.boolean().optional(),
  /** 允许google账号登录浏览器 */
  allowedSignin: z.boolean().optional(),
  /** 启动前清理缓存文件 */
  clearCacheFilesBeforeLaunch: z.boolean().optional(),
  /** 启动前清理缓存文件(保留扩展数据) */
  clearCacheWithoutExtensions: z.boolean().optional(),
  /** 启动前清理cookie */
  clearCookiesBeforeLaunch: z.boolean().optional(),
  /** 启动前清理历史记录 */
  clearHistoriesBeforeLaunch: z.boolean().optional(),
  /** 每次启动均随机指纹 */
  randomFingerprint: z.boolean().optional(),
  /** 是否关闭GPU硬件加速 */
  disableGpu: z.boolean().optional(),
  /** 禁止浏览器弹出谷歌翻译 */
  disableTranslatePopup: z.boolean().optional(),
  /** 禁止弹出消息通知弹窗 */
  disableNotifications: z.boolean().optional(),
  /** 禁止网站读取剪贴板内容 */
  disableClipboard: z.boolean().optional(),
  /** 省内存模式 */
  memorySaver: z.boolean().optional(),
  /** 指纹对象（必传） */
  browserFingerPrint: browserFingerPrintSchema,
});

export type CreateBrowserOptions = z.infer<typeof createBrowserOptionsSchema>;

/** 批量修改窗口代理信息参数 */
export const updateProxyOptionsSchema = z.object({
  /** IP 查询渠道，默认 DB-IP，可选 ip2location、MaxMind、ip-api、ip138 等 */
  ipCheckService: z.string().optional(),
  /** 代理方式，2 自定义代理，3 提取 IP，默认 2 */
  proxyMethod: z.number(),
  /** 代理类型，可选 http、https、socks5、ssh，默认 noproxy */
  proxyType: z.string(),
  /** 代理主机 */
  host: z.string(),
  /** 代理端口 */
  port: z.number(),
  /** 代理用户名 */
  proxyUserName: z.string().optional(),
  /** 代理密码 */
  proxyPassword: z.string().optional(),
  /** 代理刷新 URL */
  refreshProxyUrl: z.string().optional(),
  /** 提取 IP URL */
  dynamicIpUrl: z.string().optional(),
  /** 提取 IP 服务商 rola、ipidea、doveip、cloudam、common */
  dynamicIpChannel: z.string().optional(),
  /** true 每次打开窗口都提取新 IP；false 上次的 IP 失效时才提取新 IP */
  isDynamicIpChangeIp: z.boolean().optional(),
  /** 是否是 IPv6，默认 false */
  isIpv6: z.boolean().optional(),
});

export type UpdateProxyOptions = z.infer<typeof updateProxyOptionsSchema>;

/** 窗口返回数据中的指纹对象 */
export const browserFingerPrintDetailSchema = z.object({
  id: z.string(),
  seq: z.number(),
  coreVersion: z.string(),
  browserId: z.string(),
  ostype: z.string(),
  os: z.string(),
  architecture: z.string(),
  osVersion: z.string(),
  platformVersion: z.string(),
  version: z.string(),
  userAgent: z.string(),
  isIpCreateTimeZone: z.boolean(),
  timeZone: z.string(),
  timeZoneOffset: z.number(),
  ignoreHttpsErrors: z.boolean(),
  webRTC: z.string(),
  position: z.string(),
  isIpCreatePosition: z.boolean(),
  isIpCreateDisplayLanguage: z.boolean(),
  displayLanguages: z.string(),
  isIpCreateLanguage: z.boolean(),
  resolutionType: z.string(),
  resolution: z.string(),
  openWidth: z.number(),
  openHeight: z.number(),
  fontType: z.string(),
  font: z.string(),
  canvas: z.string(),
  canvasValue: z.string(),
  webGL: z.string(),
  webGLValue: z.string(),
  webGLMeta: z.string(),
  webGLManufacturer: z.string(),
  webGLRender: z.string(),
  audioContext: z.string(),
  audioContextValue: z.string(),
  mediaDevice: z.string(),
  speechVoices: z.string(),
  speechVoicesValue: z.string(),
  hardwareConcurrency: z.string(),
  deviceMemory: z.string(),
  deviceInfoEnabled: z.boolean(),
  computerName: z.string(),
  macAddr: z.string(),
  clientRectNoiseEnabled: z.boolean(),
  clientRectNoiseValue: z.number(),
  doNotTrack: z.string(),
  flash: z.string(),
  portScanProtect: z.string(),
  portWhiteList: z.string(),
  isDelete: z.number(),
  colorDepth: z.number(),
  totalDiskSpace: z.string(),
  devicePixelRatio: z.number(),
  disableSslCipherSuitesFlag: z.boolean(),
  disableSslCipherSuites: z.null(),
  plugins: z.string(),
  enablePlugins: z.boolean(),
  windowSizeLimit: z.boolean(),
  webglparameterscode: z.string(),
  createdBy: z.string(),
  createdTime: z.string(),
  isValidUsername: z.boolean(),
  abortImage: z.boolean(),
  abortImageMaxSize: z.null(),
  abortMedia: z.boolean(),
  stopWhileNetError: z.boolean(),
  stopWhileCountryChange: z.boolean(),
  syncTabs: z.boolean(),
  syncCookies: z.boolean(),
  syncIndexedDb: z.boolean(),
  syncBookmarks: z.boolean(),
  syncAuthorization: z.boolean(),
  syncHistory: z.boolean(),
  syncGoogleAccount: z.boolean(),
  allowedSignin: z.boolean(),
  syncSessions: z.boolean(),
  workbench: z.string(),
  clearCacheFilesBeforeLaunch: z.boolean(),
  clearCookiesBeforeLaunch: z.boolean(),
  clearHistoriesBeforeLaunch: z.boolean(),
  randomFingerprint: z.boolean(),
  muteAudio: z.boolean(),
  disableGpu: z.boolean(),
  enableBackgroundMode: z.boolean(),
  syncExtensions: z.boolean(),
  syncUserExtensions: z.boolean(),
  syncLocalStorage: z.boolean(),
  credentialsEnableService: z.boolean(),
  disableTranslatePopup: z.boolean(),
  stopWhileIpChange: z.boolean(),
  disableClipboard: z.boolean(),
  disableNotifications: z.boolean(),
  memorySaver: z.boolean(),
  coreProduct: z.string(),
  webgpu: z.object({
    driver: z.null(),
    vendor: z.string(),
    description: z.null(),
    device: z.null(),
    architecture: z.string(),
  }),
  batchRandom: z.literal(false),
  batchUpdateFingerPrint: z.boolean(),
  firefoxVersionMap: z.record(z.string(), z.string()),
  launchArgs: z.string().nullable(),
  uamodel: z.string(),
  hostIP: z.string(),
  extendOptions: z.unknown(),
  randomPlatformVersion: z.number(),
  defaultAccuracy: z.null(),
  navigatorVendor: z.string(),
  browserTagRelVo: z.null(),
});

/** 创建浏览器窗口返回数据（实际客户端仅返回以下字段，其余字段保留在 catchall 中） */
export const createBrowserResultSchema = z
  .object({
    id: z.string(),
    seq: z.number(),
    groupId: z.string(),
    name: z.string(),
  })
  .catchall(z.any());

export type CreateBrowserResult = z.infer<typeof createBrowserResultSchema>;

/** 打开浏览器窗口参数 */
export const openBrowserOptionsSchema = z.object({
  /** 浏览器窗口ID */
  id: z.string(),
  /** 浏览器启动参数 */
  args: z.array(z.string()).optional(),
  /** 是否以队列方式打开 */
  queue: z.boolean().optional(),
  /** 打开窗口时，忽略已同步的url */
  ignoreDefaultUrls: z.boolean().optional(),
  /** 指定打开的url */
  newPageUrl: z.string().optional(),
});

export type OpenBrowserOptions = z.infer<typeof openBrowserOptionsSchema>;

/** 打开浏览器窗口返回数据 */
export const openBrowserResultSchema = z.object({
  /** WebSocket连接地址 */
  ws: z.string(),
  /** HTTP调试地址 */
  http: z.string(),
  /** 内核版本 */
  coreVersion: z.string(),
  /** ChromeDriver路径 */
  driver: z.string(),
  /** 窗口序号 */
  seq: z.number(),
  /** 窗口名称 */
  name: z.string(),
  /** 备注 */
  remark: z.string(),
  /** 分组ID */
  groupId: z.string(),
  /** 进程ID */
  pid: z.number(),
});

export type OpenBrowserResult = z.infer<typeof openBrowserResultSchema>;

/** 浏览器窗口列表查询参数 */
export const listBrowserOptionsSchema = z.object({
  /** 分页，从0开始 */
  page: z.number(),
  /** 分页数量，最大100 */
  pageSize: z.number().optional(),
  /** 分组ID */
  groupId: z.string().optional(),
  /** 窗口名称，模糊匹配 */
  name: z.string().optional(),
  /** 备注，模糊匹配 */
  remark: z.string().optional(),
  /** 窗口序号，精确查询 */
  seq: z.number().optional(),
  /** 最小序号，范围查询 */
  minSeq: z.number().optional(),
  /** 最大序号，范围查询 */
  maxSeq: z.number().optional(),
  /** 排序参数 desc倒序，asc正序 */
  sort: z.enum(["desc", "asc"]).optional(),
  /** 获取【自建】窗口，仅返回由当前登录账号创建的窗口 */
  ownedByMe: z.boolean().optional(),
  /** 获取已打开的窗口（受网络原因影响，状态并不完全准确） */
  opened: z.boolean().optional(),
});

export type ListBrowserOptions = z.infer<typeof listBrowserOptionsSchema>;

/** 排列窗口参数 */
export const windowBoundsOptionsSchema = z.object({
  /** 排列方式，宫格box，对角线diagonal */
  type: z.enum(["box", "diagonal"]),
  /** 起始X位置 */
  startX: z.number().optional(),
  /** 起始Y位置 */
  startY: z.number().optional(),
  /** 宽度，最小500 */
  width: z.number(),
  /** 高度，最小200 */
  height: z.number(),
  /** 宫格每行列数 */
  col: z.number().optional(),
  /** 宫格横向间距 */
  spaceX: z.number().optional(),
  /** 宫格纵向间距 */
  spaceY: z.number().optional(),
  /** 对角线横向偏移量 */
  offsetX: z.number().optional(),
  /** 对角线纵向偏移量 */
  offsetY: z.number().optional(),
  /** 按序号排列 */
  orderBy: z.enum(["asc", "desc"]).optional(),
  /** 要排列的窗口ID数组 */
  ids: z.array(z.string()).optional(),
  /** 要排列的窗口序号数组 */
  seqlist: z.array(z.number()).optional(),
  /** 显示器屏幕ID */
  screenId: z.number().optional(),
});

export type WindowBoundsOptions = z.infer<typeof windowBoundsOptionsSchema>;

/** 窗口标签 */
export const browserTagSchema = z.object({
  id: z.string(),
  tagName: z.string(),
  tagColor: z.string(),
  mainUserId: z.string(),
  createdBy: z.string(),
});

export type BrowserTag = z.infer<typeof browserTagSchema>;

/** 列表窗口详情 */
export const browserDetailSchema = z.object({
  id: z.string(),
  seq: z.number(),
  code: z.string(),
  groupId: z.string(),
  platform: z.string(),
  platformIcon: z.string(),
  url: z.string(),
  name: z.string(),
  userName: z.string(),
  password: z.string(),
  cookie: z.string(),
  otherCookie: z.string(),
  isGlobalProxyInfo: z.boolean(),
  isIpv6: z.boolean(),
  proxyMethod: z.number(),
  proxyType: z.string(),
  agentId: z.string(),
  ipCheckService: z.string(),
  host: z.string(),
  proxyUserName: z.string(),
  proxyPassword: z.string(),
  enableSocks5Udp: z.boolean(),
  lastIp: z.string(),
  lastCountry: z.string(),
  isIpNoChange: z.boolean(),
  ip: z.string(),
  country: z.string(),
  province: z.string(),
  city: z.string(),
  dynamicIpChannel: z.string(),
  dynamicIpUrl: z.string(),
  isDynamicIpChangeIp: z.boolean(),
  remark: z.string(),
  status: z.number(),
  operUserName: z.string(),
  isDelete: z.number(),
  delReason: z.string(),
  isMostCommon: z.number(),
  isRemove: z.number(),
  tempStr: z.string().nullable(),
  createdBy: z.string(),
  userId: z.string(),
  createdTime: z.string(),
  recycleBinRemark: z.string(),
  mainUserId: z.string(),
  syncSessions: z.boolean(),
  groupName: z.string(),
  createdName: z.string(),
  belongUserName: z.string().nullable(),
  updateName: z.string().nullable(),
  agentIpCount: z.number().nullable(),
  belongToMe: z.boolean(),
  seqExport: z.number().nullable(),
  groupIDs: z.string().nullable(),
  browserShareID: z.string().nullable(),
  share: z.string().nullable(),
  shareUserName: z.string().nullable(),
  isShare: z.number(),
  isValidUsername: z.boolean(),
  createNum: z.number(),
  isRandomFinger: z.boolean(),
  remarkType: z.number(),
  refreshProxyUrl: z.string().nullable(),
  duplicateCheck: z.number(),
  ossExtend: z.string().nullable(),
  randomKey: z.string().nullable(),
  randomKeyUser: z.string().nullable(),
  syncBrowserAccount: z.string().nullable(),
  cookieBak: z.string(),
  passwordBak: z.string().nullable(),
  manual: z.number(),
  proxyPasswordBak: z.string().nullable(),
  proxyAgreementType: z.string().nullable(),
  extendIds: z.array(z.unknown()),
  isSynOpen: z.number(),
  faSecretKey: z.string().nullable(),
  coreProduct: z.string(),
  ostype: z.string(),
  os: z.string(),
  coreVersion: z.string(),
  sort: z.number(),
  checkPassword: z.string().nullable(),
  authenticationType: z.string().nullable(),
  pinnedExtensions: z.array(z.unknown()),
  removedPinnedExtensions: z.array(z.unknown()),
  browserTags: z.array(browserTagSchema),
  browserTagRelVo: z.string().nullable(),
  voRemark: z.string().nullable(),
  browserFingerPrint: browserFingerPrintDetailSchema.optional(),
});

export type BrowserDetail = z.infer<typeof browserDetailSchema>;

/** 窗口列表返回数据 */
export const listBrowserResultSchema = z.object({
  page: z.number().optional(),
  pageSize: z.number().optional(),
  totalNum: z.number(),
  list: z.array(browserDetailSchema),
});

export type ListBrowserResult = z.infer<typeof listBrowserResultSchema>;
