// ==UserScript==
// @name         示例脚本 - Tampermonkey
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  这是一个示例Tampermonkey脚本，展示基本结构和用法
// @author       You
// @match        https://example.com/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// @require      https://code.jquery.com/jquery-3.6.0.min.js
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    // 日志函数，方便调试
    const log = (message) => {
        console.log('[示例脚本]', message);
    };

    // 脚本初始化
    function init() {
        log('脚本已加载');
        
        // 检查页面是否已经加载完成
        if (document.readyState === 'complete' || document.readyState === 'interactive') {
            handlePageLoad();
        } else {
            document.addEventListener('DOMContentLoaded', handlePageLoad);
        }
    }

    // 页面加载完成后的处理函数
    function handlePageLoad() {
        log('页面加载完成，开始执行操作');
        
        // 示例1: 修改页面标题
        const originalTitle = document.title;
        document.title = '[Tampermonkey示例] ' + originalTitle;
        log('已修改页面标题');
        
        // 示例2: 添加样式
        addCustomStyles();
        
        // 示例3: 添加内容到页面
        addContent();
        
        // 示例4: 如果页面使用jQuery，可以执行jQuery操作
        if (window.jQuery) {
            runWithJQuery();
        }
    }

    // 添加自定义样式
    function addCustomStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .tampermonkey-example {
                background-color: #f0f8ff;
                border: 2px solid #4682b4;
                padding: 15px;
                margin: 20px 0;
                border-radius: 5px;
                box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            }
            .tampermonkey-example h3 {
                color: #4682b4;
                margin-top: 0;
            }
        `;
        document.head.appendChild(style);
        log('已添加自定义样式');
    }

    // 向页面添加内容
    function addContent() {
        const container = document.createElement('div');
        container.className = 'tampermonkey-example';
        container.innerHTML = `
            <h3>Tampermonkey 示例脚本</h3>
            <p>这是一个由 Tampermonkey 脚本添加的内容。</p>
            <p>当前页面 URL: ${window.location.href}</p>
            <p>脚本运行时间: ${new Date().toLocaleString()}</p>
        `;
        
        // 将内容添加到页面的主要区域
        const target = document.querySelector('body');
        if (target) {
            target.prepend(container);
            log('已添加示例内容到页面');
        } else {
            log('未找到合适的目标元素添加内容');
        }
    }

    // 使用jQuery执行操作
    function runWithJQuery() {
        log('使用jQuery执行操作');
        
        // 示例: 为所有链接添加点击事件
        jQuery('a').on('click', function(e) {
            log(`链接被点击: ${this.href}`);
            // 不阻止默认行为，仅记录日志
        });
    }

    // 执行脚本初始化
    init();

})();