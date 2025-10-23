// ==UserScript==
// @name         屏蔽包含华晨宇的元素
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  自动检测并屏蔽页面中所有包含"华晨宇"文本的元素
// @author       You
// @match        *://*/*
// @exclude      https://*.google.com/*
// @exclude      https://*.baidu.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    // 目标关键词
    const KEYWORD = '华晨宇';
    
    // 日志函数，方便调试
    const log = (message) => {
        console.log('[屏蔽华晨宇元素]', message);
    };

    /**
     * 检测元素是否直接包含关键词（仅检查元素自身文本，不包括子元素）
     * @param {HTMLElement} element 要检测的元素
     * @returns {boolean} 是否直接包含关键词
     */
    function containsKeyword(element) {
        // 检查元素自身的文本内容（不包括子元素的文本）
        // nodeValue获取节点的文本内容，只包括自身文本
        // 对于文本节点，直接检查nodeValue
        if (element.nodeType === 3) { // Text node
            if (element.nodeValue && element.nodeValue.includes(KEYWORD)) {
                return true;
            }
        } 
        // 对于元素节点，检查其第一个文本子节点或自身textContent但去除子元素影响
        else if (element.nodeType === 1) { // Element node
            // 方法1: 检查第一个文本子节点
            if (element.firstChild && element.firstChild.nodeType === 3 && 
                element.firstChild.nodeValue && element.firstChild.nodeValue.includes(KEYWORD)) {
                return true;
            }
            
            // 方法2: 检查元素自身的文本内容（排除子元素）
            // 获取所有文本节点内容，但只检查非子元素的直接文本
            const ownText = Array.from(element.childNodes)
                .filter(node => node.nodeType === 3) // 只保留文本节点
                .map(node => node.nodeValue)          // 获取文本内容
                .join('');                            // 合并为字符串
                
            if (ownText && ownText.includes(KEYWORD)) {
                return true;
            }
        }
        
        // 检查元素的title属性
        if (element.title && element.title.includes(KEYWORD)) {
            return true;
        }
        
        // 检查元素的alt属性（图片等）
        if (element.alt && element.alt.includes(KEYWORD)) {
            return true;
        }
        
        return false;
    }

    /**
 * 获取包含关键词的元素的直接父元素
 * @param {HTMLElement} element 包含关键词的元素
 * @returns {HTMLElement} 仅返回直接父元素（如果存在且不是body或html），否则返回元素本身
 * 
 * 重要说明：
 * - 此函数只返回直接父元素（immediate parent），不会返回更上层的祖先元素
 * - 直接父元素是DOM树中直接包含当前元素的元素，层级关系为：父元素 > 当前元素
 * - 祖先元素包括父元素、祖父元素等所有更上层元素直到文档根元素
 * - 我们的逻辑明确只隐藏直接父元素，避免过度隐藏内容
 */
function getParentElement(element) {
    // 只返回元素的直接父元素，如果存在且不是body或html
    // 这确保了我们只隐藏直接包含关键词元素的容器，而不是更上层的祖先元素
    if (element.parentElement && 
        element.parentElement.tagName.toLowerCase() !== 'body' && 
        element.parentElement.tagName.toLowerCase() !== 'html') {
        return element.parentElement; // 只返回直接父元素
    }
    // 如果没有合适的父元素（例如父元素是body/html或不存在），返回元素本身
    return element;
}

    /**
     * 查找并隐藏包含关键词的元素的最近父元素
     * @returns {number} 隐藏的元素数量
     */
    function hideElementsWithKeyword() {
        let hiddenCount = 0;
        const hiddenElements = new Set(); // 用于跟踪已隐藏的元素，避免重复处理
        
        // 获取页面中所有可能包含文本的元素
        // 排除script和style标签
        const elements = document.querySelectorAll('body *:not(script):not(style)');
        
        // 存储所有包含关键词的元素
        const keywordElements = [];
        
        elements.forEach(element => {
            // 跳过已经隐藏的元素
            if (element.style.display === 'none' || 
                getComputedStyle(element).display === 'none') {
                return;
            }
            
            // 检查是否包含关键词
            if (containsKeyword(element)) {
                keywordElements.push(element);
            }
        });
        
        // 页面中可能有多个包含关键词的元素，需要遍历处理每一个
        // 循环的目的是：
        // 1. 对每个包含关键词的元素单独处理
        // 2. 为每个元素找到并隐藏其直接父元素
        // 3. 避免重复隐藏相同的父元素
        keywordElements.forEach(element => {
            // 获取当前包含关键词元素的直接父元素
            const parentToHide = getParentElement(element);
            
            // 确保父元素存在且尚未被我们的脚本隐藏过
            if (parentToHide && !hiddenElements.has(parentToHide)) {
                // 检查父元素是否已经被隐藏（可能是其他脚本或CSS的作用）
                if (parentToHide.style.display === 'none' || 
                    getComputedStyle(parentToHide).display === 'none') {
                    return; // 已经隐藏了，跳过
                }
                
                // 隐藏找到的父元素
                parentToHide.style.display = 'none';
                
                // 将父元素添加到已隐藏集合中，避免重复处理
                hiddenElements.add(parentToHide);
                
                // 增加隐藏元素计数
                hiddenCount++;
                
                // 记录被隐藏的元素信息用于调试
                const tagName = parentToHide.tagName.toLowerCase();
                const id = parentToHide.id ? `#${parentToHide.id}` : '';
                const className = parentToHide.className ? `.${parentToHide.className.split(' ').join('.')}` : '';
                // log(`隐藏元素: ${tagName}${id}${className} (包含关键词的最近父元素)`);
            }
        });
        
        return hiddenCount;
    }

    /**
     * 初始化函数
     */
    function init() {
        // log('脚本已加载，开始检测页面元素');
        
        // 初始扫描
        const initialHidden = hideElementsWithKeyword();
        // log(`初始扫描完成，隐藏了 ${initialHidden} 个包含关键词的元素`);
        
        // 设置MutationObserver监控动态内容加载
        const observer = new MutationObserver((mutations) => {
            let needRescan = false;
            
            mutations.forEach(mutation => {
                // 检查是否有新节点添加
                if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                    needRescan = true;
                }
                // 检查是否有文本内容变化
                if (mutation.type === 'characterData') {
                    needRescan = true;
                }
            });
            
            // 如果有变化，重新扫描
            if (needRescan) {
                // 使用setTimeout确保DOM已经更新完成
                setTimeout(() => {
                    const hiddenCount = hideElementsWithKeyword();
                    if (hiddenCount > 0) {
                        // log(`动态内容更新后，隐藏了 ${hiddenCount} 个包含关键词的元素`);
                    }
                }, 100);
            }
        });
        
        // 配置观察选项
        const observerOptions = {
            childList: true,
            subtree: true,
            characterData: true
        };
        
        // 开始观察body的变化
        if (document.body) {
            observer.observe(document.body, observerOptions);
            // log('已设置动态监控，持续检测新加载的内容');
        }
    }

    // 执行初始化
    init();

})();