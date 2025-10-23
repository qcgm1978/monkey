const fs = require('fs');
const path = require('path');

// 用户脚本目录
const USERSCRIPTS_DIR = path.join(__dirname, '../userscripts');
const OUTPUT_DIR = path.join(__dirname, '../dist');

/**
 * 构建所有用户脚本
 */
function buildUserScripts() {
  try {
    // 检查用户脚本目录是否存在
    if (!fs.existsSync(USERSCRIPTS_DIR)) {
      console.log('用户脚本目录不存在，正在创建...');
      fs.mkdirSync(USERSCRIPTS_DIR, { recursive: true });
      console.log('用户脚本目录已创建');
      return;
    }
    
    // 创建输出目录
    if (!fs.existsSync(OUTPUT_DIR)) {
      fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }
    
    // 读取目录中的所有.js文件
    const files = fs.readdirSync(USERSCRIPTS_DIR)
      .filter(file => path.extname(file) === '.js');
    
    if (files.length === 0) {
      console.log('没有找到用户脚本，请在userscripts目录下添加脚本文件');
      return;
    }
    
    console.log(`开始构建 ${files.length} 个用户脚本...`);
    
    // 复制脚本到输出目录（这里简化为直接复制，实际项目中可以添加压缩、合并等功能）
    files.forEach(file => {
      const sourcePath = path.join(USERSCRIPTS_DIR, file);
      const destPath = path.join(OUTPUT_DIR, file);
      
      // 读取源文件
      const content = fs.readFileSync(sourcePath, 'utf8');
      
      // 这里可以添加构建逻辑，例如：
      // 1. 替换版本号
      // 2. 合并多个文件
      // 3. 压缩代码
      // 4. 注入公共模块
      
      // 写入目标文件
      fs.writeFileSync(destPath, content, 'utf8');
      
      console.log(`✓ ${file} 已构建到 ${path.relative(__dirname, destPath)}`);
    });
    
    console.log('\n构建完成！');
    console.log(`输出目录: ${path.relative(__dirname, OUTPUT_DIR)}`);
    
  } catch (error) {
    console.error('构建用户脚本时出错:', error.message);
  }
}

// 执行构建功能
buildUserScripts();