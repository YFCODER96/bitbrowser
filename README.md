# BitBrowser SDK

<div align="center">

[![npm version](https://badge.fury.io/js/bitbrowser.svg)](https://www.npmjs.com/package/bitbrowser)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**比特浏览器 SDK** - 用于控制和管理比特浏览器窗口的 TypeScript/JavaScript SDK

[中文文档](#中文文档) | [English Document](#english-document)

</div>

## 中文文档

### 简介

BitBrowser SDK 是一个基于 TypeScript/JavaScript 的比特浏览器自动化控制库。它提供了一套完整的 API 来创建、管理、控制比特浏览器窗口，支持指纹配置、代理管理、Cookie 操作等功能。

### 功能特性

✨ **核心功能**

- 🌐 浏览器窗口的创建、打开、关闭、删除
- 👆 批量操作窗口
- 🔧 指纹配置和随机生成
- 🌍 代理配置和检测
- 🍪 Cookie 管理（获取、设置、清除）
- 📊 窗口布局和排列
- 🗂️ 浏览器分组管理（列表、添加、修改、删除、详情）
- 🧾 本地库数据接口（自定义操作日志的增删改查）
- 📱 云手机环境接口（环境管理、开关机、应用管理、ADB、分组等）
- 💾 缓存管理

### 安装

```bash
npm install bitbrowser
```

或者使用 yarn:

```bash
yarn add bitbrowser
```

或者使用 pnpm:

```bash
pnpm add bitbrowser
```

> 本包为纯 ESM 模块（`"type": "module"`），请使用 `import` 引入，不再支持 CommonJS `require`。

### 快速开始

#### 基础使用

```typescript
import { BitBrowser } from "bitbrowser";

// 创建实例
const bitbrowser = new BitBrowser("http://127.0.0.1:54345");

// 健康检查
const isHealthy = await bitbrowser.health();
console.log("连接状态:", isHealthy ? "正常" : "失败");

// 创建浏览器窗口
const createResult = await bitbrowser.browser.add({
  name: "My Browser",
  proxyMethod: 2,
  proxyType: "socks5",
  host: "1.2.3.4",
  port: 1080,
  browserFingerPrint: {
    coreVersion: "130",
    ostype: "PC",
    os: "Win32",
  },
});

if (createResult.success) {
  const browserId = createResult.data.id;

  // 打开浏览器窗口
  const openResult = await bitbrowser.browser.open({
    id: browserId,
    queue: true,
  });

  console.log("WebSocket:", openResult.data?.ws);
  console.log("HTTP:", openResult.data?.http);
  console.log("PID:", openResult.data?.pid);
}
```

### 主要 API

#### 窗口管理

| 方法                  | 说明                                               |
| --------------------- | -------------------------------------------------- |
| `add(options)`        | 创建浏览器窗口（`/browser/add`）                  |
| `modify(id, options)` | 修改单个窗口与指纹字段（`/browser/modify`）       |
| `open(options)`       | 打开浏览器窗口                                     |
| `close(id)`           | 关闭浏览器窗口                                     |
| `closeV2(id)`         | 直接关闭浏览器窗口（不逐个关闭 tab）               |
| `delete(id)`          | 删除浏览器窗口                                     |
| `deleteMultiple(ids)` | 批量删除窗口                                       |
| `getDetail(id)`       | 获取窗口详情                                       |
| `list(options)`       | 分页获取窗口列表（支持 `ownedByMe`、`opened`）    |

#### 分组管理

| 方法                         | 说明         |
| ---------------------------- | ------------ |
| `group.list(options)`       | 查询分组列表 |
| `group.add(options)`        | 添加分组     |
| `group.edit(options)`       | 修改分组     |
| `group.delete(id)`          | 删除分组     |
| `group.detail(id)`          | 获取分组详情 |

#### 本地库数据管理（操作日志）

| 方法                     | 说明                       |
| ------------------------ | -------------------------- |
| `localDb.list(options)` | 分页查询日志               |
| `localDb.add(options)`  | 添加日志                   |
| `localDb.update(options)` | 更新日志                 |
| `localDb.delete(ids)`   | 删除日志（支持单个 ID 或 ID 数组） |
| `localDb.detail(id)`    | 获取日志详情               |
| `localDb.clear()`       | 清空所有本地日志（不可恢复） |

#### 云手机管理

| 方法                                              | 说明                                  |
| ------------------------------------------------- | ------------------------------------- |
| `phone.addProfile(options)`                      | 创建云手机环境                        |
| `phone.updateProfile(options)`                   | 修改云手机环境                        |
| `phone.recoverProfile(id)`                       | 一键新机（异步）                      |
| `phone.list(options)` / `detail(id)` / `delete(ids)` | 查询列表 / 详情 / 批量删除        |
| `phone.open(id)` / `suspend(id)` / `shutdown(id)` | 打开 / 挂起 / 关机                  |
| `phone.restart(id)` / `running(id)`             | 重启 / 查询是否已开机                 |
| `phone.switchRoot(id, enable)`                   | 开启/关闭 Root 权限                   |
| `phone.uploadFile(path, ids)` / `clearUploadCache(path)` | 上传文件 / 清理上传缓存      |
| `phone.clearAppData(id, packageName)`            | 清空 APP 数据                         |
| `phone.installApp(id, appId)`                    | 安装应用                              |
| `phone.uninstallApp(id, packageName)`            | 卸载应用                              |
| `phone.launchApp(id, packageName)` / `closeApp(id, packageName)` | 打开 / 关闭应用         |
| `phone.getInstalledAppList(id)`                  | 获取已安装应用列表                    |
| `phone.getAdb(id)` / `enableAdb(ids)` / `disableAdb(ids)` | 获取 ADB 信息 / 开启 / 关闭 ADB |
| `phone.listGroups(options)` / `addGroup(options)` / `editGroup(options)` / `deleteGroup(id)` | 云手机分组管理 |
| `phone.batchUpdateRemark(options)` / `batchUpdateGroup(options)` / `batchUpdateProxy(options)` | 批量修改备注 / 分组 / 代理 |

> 云手机接口并发限制为每秒 1 次请求；开机、关机、一键新机等接口为异步接口。

#### 指纹管理

| 方法                           | 说明         |
| ------------------------------ | ------------ |
| `randomFingerprint(browserId)` | 随机生成指纹 |
| `updatePartial(ids, options)`  | 修改指纹字段 |

#### 代理管理

| 方法                       | 说明           |
| -------------------------- | -------------- |
| `updateProxy(ids, config)` | 批量修改代理   |
| `check(options)`           | 检测代理可用性 |

#### Cookie 管理

| 方法                           | 说明                   |
| ------------------------------ | ---------------------- |
| `get(browserId)`               | 获取窗口的实时 Cookies |
| `set(browserId, cookies)`      | 设置 Cookies           |
| `clear(browserId, saveSynced)` | 清除 Cookies           |

#### 窗口布局

| 方法                         | 说明               |
| ---------------------------- | ------------------ |
| `setBounds(options)`         | 排列窗口和调整尺寸 |
| `setFlexableBounds(seqlist)` | 自适应排列窗口     |

#### 其他功能

| 方法               | 说明             |
| ------------------ | ---------------- |
| `getAllDisplays()` | 获取所有显示器   |
| `getPids(ids)`     | 获取窗口 PID     |
| `getAllPids()`     | 获取所有窗口 PID |
| `clear(ids)`       | 清理缓存         |

### 完整示例

#### 单个窗口的完整工作流

```typescript
import { BitBrowser } from "bitbrowser";

async function main() {
  const bitbrowser = new BitBrowser();

  try {
    // 1. 创建窗口
    const createResult = await bitbrowser.browser.add({
      name: "Test Browser",
      proxyMethod: 2,
      proxyType: "socks5",
      host: "1.2.3.4",
      port: 1080,
      proxyUserName: "user",
      proxyPassword: "pass",
      browserFingerPrint: {
        coreVersion: "130",
        ostype: "PC",
        os: "Win32",
        osVersion: "11",
      },
    });

    if (!createResult.success) {
      console.error("创建失败:", createResult.msg);
      return;
    }

    const browserId = createResult.data.id;
    console.log("✓ 窗口创建成功:", browserId);

    // 2. 打开窗口
    const openResult = await bitbrowser.browser.open({
      id: browserId,
      queue: true,
    });

    if (!openResult.success) {
      console.error("打开失败:", openResult.msg);
      return;
    }

    console.log("✓ 窗口已打开");
    console.log("  - PID:", openResult.data?.pid);
    console.log("  - WebSocket:", openResult.data?.ws);

    // 3. 等待一段时间后获取 Cookies
    await new Promise((resolve) => setTimeout(resolve, 5000));

    const cookiesResult = await bitbrowser.cookie.get(browserId);
    console.log("✓ Cookies 数量:", cookiesResult.data?.length || 0);

    // 4. 获取窗口详情
    const detailResult = await bitbrowser.browser.getDetail(browserId);
    console.log("✓ 窗口详情:", {
      id: detailResult.data.id,
      name: detailResult.data.name,
      status: detailResult.data.status,
    });

    // 5. 关闭窗口
    await bitbrowser.browser.close(browserId);
    console.log("✓ 窗口已关闭");

    // 6. 删除窗口
    await new Promise((resolve) => setTimeout(resolve, 3000));
    await bitbrowser.browser.delete(browserId);
    console.log("✓ 窗口已删除");
  } catch (error) {
    console.error("错误:", error);
  }
}

main();
```

#### 批量操作示例

```typescript
import { BitBrowser } from "bitbrowser";

async function batchOperations() {
  const bitbrowser = new BitBrowser();

  // 创建 5 个浏览器窗口
  const browserIds = [];
  for (let i = 0; i < 5; i++) {
    const result = await bitbrowser.browser.add({
      name: `Browser ${i + 1}`,
      proxyMethod: 2,
      proxyType: "noproxy",
      browserFingerPrint: {},
    });

    if (result.success) {
      browserIds.push(result.data.id);
    }
  }

  // 批量打开
  for (const id of browserIds) {
    await bitbrowser.browser.open({ id, queue: true });
  }

  // 批量排列
  await bitbrowser.window.setBounds({
    type: "box",
    width: 1000,
    height: 800,
    col: 2,
    spaceX: 10,
    spaceY: 10,
    ids: browserIds,
  });

  // 批量关闭
  for (const id of browserIds) {
    await bitbrowser.browser.close(id);
  }

  // 批量删除
  await bitbrowser.browser.deleteMultiple(browserIds);
}

batchOperations();
```

#### 分组与本地库数据示例

```typescript
import { BitBrowser } from "bitbrowser";

async function groupAndLocalDbExample() {
  const bitbrowser = new BitBrowser();

  // 添加分组
  const groupResult = await bitbrowser.group.add({
    groupName: "API 分组",
    sortNum: 1,
  });
  const groupId = groupResult.data?.id;

  // 查询分组列表
  const groups = await bitbrowser.group.list({ page: 0, pageSize: 10 });

  // 写入本地库日志
  await bitbrowser.localDb.add({
    log_key: "task-001",
    log_name: "任务执行记录",
    log_type: "Browser",
    log_value: "success",
    log_desc: "窗口创建成功",
  });

  // 分页查询日志
  const logs = await bitbrowser.localDb.list({
    page: 0,
    page_size: 10,
    search_key: "log_key",
    search_value: "task-001",
    order_by: "desc",
  });

  console.log("分组ID:", groupId, "分组数:", groups.data?.totalNum);
  console.log("日志数:", logs.data?.total);
}
```

#### 云手机示例

```typescript
import { BitBrowser } from "bitbrowser";

async function cloudPhoneExample() {
  const bitbrowser = new BitBrowser();

  // 查询云手机环境列表
  const list = await bitbrowser.phone.list({ page: 0, pageSize: 10 });
  const phoneId = list.data?.list[0]?.id;
  if (!phoneId) return;

  // 打开云手机（异步，可用 running 查询开机状态）
  await bitbrowser.phone.open(phoneId);
  const running = await bitbrowser.phone.running(phoneId);
  console.log("是否已开机:", running.data);

  // 获取已安装应用列表
  const apps = await bitbrowser.phone.getInstalledAppList(phoneId);
  console.log("已安装应用:", apps.data);
}
```

#### 代理检测示例

```typescript
import { BitBrowser } from "bitbrowser";

async function checkProxyExample() {
  const bitbrowser = new BitBrowser();

  const result = await bitbrowser.proxy.check({
    host: "1.2.3.4",
    port: 1080,
    proxyType: "socks5",
    proxyUserName: "user",
    proxyPassword: "pass",
    ipCheckService: "ip-api",
  });

  if (result.success && result.data.success) {
    console.log("IP:", result.data?.data.ip);
    console.log("国家:", result.data?.data.countryName);
    console.log("城市:", result.data?.data.city);
    console.log("时区:", result.data?.data.timeZone);
  } else {
    console.error("代理检测失败:", result.data.message);
  }
}

checkProxyExample();
```

### 类型定义

所有类型声明均基于 [zod](https://zod.dev) schema 定义并通过 `z.infer` 推导，同时导出了对应的 schema（如 `createBrowserOptionsSchema`、`browserFingerPrintSchema`），可用于运行时校验：

```typescript
import {
  type ApiResponse,
  type BrowserFingerPrint,
  type CreateBrowserOptions,
  type OpenBrowserOptions,
  type OpenBrowserResult,
  type CheckProxyOptions,
  type CheckProxyResult,
  type Cookie,
  type BrowserGroup,
  type ExtraLog,
  type CreatePhoneOptions,
  type UpdateProxyOptions,
} from "bitbrowser";

// zod schema 同样可以直接导入用于运行时校验
import {
  createBrowserOptionsSchema,
  browserFingerPrintSchema,
  cookieSchema,
} from "bitbrowser";

const options = createBrowserOptionsSchema.parse({
  browserFingerPrint: { ostype: "PC", os: "Win32" },
});
```

### 配置对象详解

#### BrowserFingerPrint (浏览器指纹配置)

- `coreProduct`: 浏览器内核，默认 'chrome'
- `coreVersion`: 内核版本，chrome 默认 130，firefox 默认 128
- `ostype`: 操作系统平台 ('PC' | 'Android' | 'IOS')
- `os`: navigator.platform 值
- `osVersion`: 操作系统版本
- `userAgent`: 自定义 UA
- `timeZone`: 时区
- `webRTC`: WebRTC 设置 ('0'=替换, '1'=允许, '2'=禁止, '3'=隐私)
- `position`: 地理位置 ('0'=询问, '1'=允许, '2'=禁止)
- `languages`: 语言列表
- `devicePixelRatio`: 显示缩放比例
- `canvas`: Canvas 指纹 ('0'=随机, '1'=关闭)
- `webGL`: WebGL 图像 ('0'=随机, '1'=关闭)
- 更多配置项，详见 [官方文档](https://doc2.bitbrowser.cn/jiekou/liu-lan-qi-jie-kou.html)

#### CreateBrowserOptions (创建窗口参数)

- `name`: 窗口名称
- `url`: 额外打开的 URL（逗号分隔）
- `browserFingerPrint`: 指纹配置（必传）
- `proxyType`: 代理类型 ('noproxy' | 'http' | 'https' | 'socks5' | 'ssh')
- `host`: 代理主机
- `port`: 代理端口
- `cookie`: Cookie 字符串
- `syncTabs`: 是否同步标签
- `syncCookies`: 是否同步 Cookies
- 更多选项，详见类型定义

### 常见问题

**Q: 如何连接到比特浏览器 Local Server？**

A: 确保比特浏览器客户端已启动，Local Server 默认地址是 `http://127.0.0.1:54345`。如果 Local Server 使用了不同的端口，可以在创建时指定：

```typescript
const bitbrowser = new BitBrowser("http://127.0.0.1:8888");
```

**Q: 如何设置随机指纹？**

A: 在创建窗口时传入空对象或部分配置，SDK 会自动生成随机值：

```typescript
browserFingerPrint: {} // 完全随机
// 或者
browserFingerPrint: {
  ostype: 'PC', // 指定某些字段
  // 其他字段随机
}
```

**Q: 支持并发打开多个窗口吗？**

A: 支持，建议使用 `queue: true` 参数来防止并发问题：

```typescript
for (const id of browserIds) {
  await bitbrowser.browser.open({ id, queue: true });
}
```

**Q: 如何修改已存在的窗口指纹？**

A: 使用 `updatePartial()` 方法：

```typescript
await bitbrowser.browser.updatePartial([browserId], {
  browserFingerPrint: {
    timeZone: "Asia/Shanghai",
    languages: "zh-CN",
  },
});
```

### API 参考

详细的 API 参考文档，请参考 [官方文档](https://doc2.bitbrowser.cn/jiekou/liu-lan-qi-jie-kou.html)。

### 更新日志

#### 2.0.0 (2026-12-28)

- **破坏性变更**：移除 CommonJS 支持，仅输出 ESM 模块（`dist/index.js`），要求使用 `import` 导入
- 所有类型声明改为使用 zod schema 定义并通过 `z.infer` 推导，同时导出对应 schema 供运行时校验
- 简化 tsdown 配置为单一 ESM 构建，移除 `tsconfig.cjs.json` / `tsconfig.esm.json`
- `package.json` 新增 `"type": "module"`，移除 `exports.require` 条件
- 移除旧版兼容逻辑：删除 `browser.create()`（统一使用 `browser.add()`），创建参数不再包含 `id`
- 移除已弃用的 `utils.readFile()` 接口，`isSynOpen` 收窄为 `0 | 1`
- 根据 BitBrowser Global 7.2.1 实测结果修正：列表结果使用 `totalNum`，`localDb.delete()` 改为传 `ids` 数组，`browser.add()` 返回类型精简为实际字段

#### 1.1.0 (2026-12-28)

- 创建窗口默认改用官方推荐的新接口 `/browser/add`，原 `/browser/update` 已弃用；`create()` 传入 `id` 时兼容调用 `/browser/modify`
- 新增 `browser.add()`、`browser.modify()`、`browser.closeV2()` 方法
- 新增浏览器分组 API：`bitbrowser.group`（`/group/*`）
- 新增本地库数据 API：`bitbrowser.localDb`（`/extralog/*`）
- 新增云手机 API：`bitbrowser.phone`（`/phone/*`，覆盖环境、开关机、应用、ADB、分组、批量修改等全部接口）
- 窗口列表查询参数新增 `ownedByMe`、`opened`
- 补充 `platformVersion`、`batchRandom`、`batchUpdateFingerPrint` 等指纹字段，新增 `UpdateProxyOptions` 等类型导出
- 标注 `utils.readFile()` 接口即将弃用

#### 1.0.0 (2026-01-19)

- 🎉 首个版本发布
- 完整的浏览器窗口管理 API
- 指纹配置和随机生成
- 代理管理和检测
- Cookie 操作
- 窗口布局排列
- 完整的 TypeScript 类型支持

### 贡献

欢迎提交 Issue 和 Pull Request！

### 许可证

MIT License - 详见 [LICENSE](LICENSE)

---

## English Document

### Introduction

BitBrowser SDK is a TypeScript/JavaScript automation control library for BitBrowser. It provides a complete set of APIs to create, manage, and control BitBrowser windows, with support for fingerprint configuration, proxy management, cookie operations, and more.

### Features

✨ **Core Features**

- 🌐 Create, open, close, and delete browser windows
- 👆 Batch window operations
- 🔧 Fingerprint configuration and random generation
- 🌍 Proxy configuration and detection
- 🍪 Cookie management (get, set, clear)
- 📊 Window layout and arrangement
- 🗂️ Browser group management (list, add, edit, delete, detail)
- 🧾 Local database API (custom operation logs CRUD)
- 📱 Cloud phone API (profiles, power control, apps, ADB, groups, batch updates)
- 💾 Cache management

### Installation

```bash
npm install bitbrowser
```

> This package is ESM-only (`"type": "module"`). Use `import` instead of CommonJS `require`.

### Quick Start

```typescript
import { BitBrowser } from "bitbrowser";

const bitbrowser = new BitBrowser("http://127.0.0.1:54345");

// Health check
const isHealthy = await bitbrowser.health();

// Create browser window
const result = await bitbrowser.browser.add({
  name: "My Browser",
  browserFingerPrint: {
    coreVersion: "130",
    ostype: "PC",
    os: "Win32",
  },
});

// Open browser
const openResult = await bitbrowser.browser.open({
  id: result.data.id,
  queue: true,
});
```

### Documentation

For more examples and detailed API documentation, visit [BitBrowser Official Documentation](https://doc2.bitbrowser.cn/jiekou/liu-lan-qi-jie-kou.html).

Type declarations are defined with zod schemas and inferred via `z.infer`; the schemas are also exported for runtime validation.

### License

MIT License - see [LICENSE](LICENSE) for details.
