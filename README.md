# Tampermonkey Scripts Manager

一个用于管理和组织Chrome扩展Tampermonkey用户脚本的项目。

## 项目结构

- `userscripts/`: 存放所有Tampermonkey用户脚本
- `scripts/`: 管理脚本的工具
- `package.json`: 项目配置和依赖管理

## 功能

- 组织和管理多个Tampermonkey脚本
- 提供脚本构建和列出功能
- 统一管理脚本元数据

## 安装依赖

```bash
npm install
```

## 使用方法

### 列出所有脚本

```bash
npm run list
```

### 构建脚本（如果需要）

```bash
npm run build
```

## 添加新脚本

1. 在 `userscripts/` 目录下创建新的JavaScript文件
2. 确保文件包含Tampermonkey脚本的元数据头部
3. 编写脚本功能代码

## Tampermonkey脚本元数据示例

```javascript
// ==UserScript==
// @name         脚本名称
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  脚本描述
// @author       Your Name
// @match        https://example.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    
    // 脚本功能代码
    console.log('Hello from Tampermonkey script!');
})();
```

## 配置ESLint和Prettier

项目使用ESLint和Prettier来保证代码质量和风格一致性。可以根据需要修改相关配置。