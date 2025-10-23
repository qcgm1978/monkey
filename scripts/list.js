const fs = require('fs');
const path = require('path');

// 用户脚本目录
const USERSCRIPTS_DIR = path.join(__dirname, '../userscripts');

/**
 * 解析Tampermonkey脚本元数据
 * @param {string} scriptContent 脚本内容
 * @returns {Object} 元数据对象
 */
function parseMetadata(scriptContent) {
  const metadata = {};
  const metadataMatch = scriptContent.match(/\/\/ ==UserScript==[\s\S]*?\/\/ ==\/UserScript==/);
  
  if (metadataMatch) {
    const metadataBlock = metadataMatch[0];
    const lines = metadataBlock.split('\n');
    
    lines.forEach(line => {
      const match = line.match(/\/\/ @(\w+)\s+(.+)/);
      if (match) {
        const key = match[1];
        const value = match[2].trim();
        metadata[key] = value;
      }
    });
  }
  
  return metadata;
}

/**
 * 列出所有用户脚本
 */
function listUserScripts() {
  try {
    // 检查用户脚本目录是否存在
    if (!fs.existsSync(USERSCRIPTS_DIR)) {
      console.log('用户脚本目录不存在，正在创建...');
      fs.mkdirSync(USERSCRIPTS_DIR, { recursive: true });
      console.log('用户脚本目录已创建');
      return;
    }
    
    // 读取目录中的所有.js文件
    const files = fs.readdirSync(USERSCRIPTS_DIR)
      .filter(file => path.extname(file) === '.js');
    
    if (files.length === 0) {
      console.log('没有找到用户脚本，请在userscripts目录下添加脚本文件');
      return;
    }
    
    console.log('\n找到以下用户脚本：');
    console.log('====================================\n');
    
    // 逐个解析并显示脚本信息
    files.forEach((file, index) => {
      console.log(`${index + 1}. ${file}`);
      
      const filePath = path.join(USERSCRIPTS_DIR, file);
      const content = fs.readFileSync(filePath, 'utf8');
      const metadata = parseMetadata(content);
      
      if (metadata.name) console.log(`   名称: ${metadata.name}`);
      if (metadata.version) console.log(`   版本: ${metadata.version}`);
      if (metadata.description) console.log(`   描述: ${metadata.description}`);
      if (metadata.author) console.log(`   作者: ${metadata.author}`);
      if (metadata.match) console.log(`   匹配: ${metadata.match}`);
      console.log();
    });
    
    console.log('====================================');
    console.log(`总计: ${files.length} 个脚本`);
    
  } catch (error) {
    console.error('列出用户脚本时出错:', error.message);
  }
}

// 执行列出脚本功能
listUserScripts();