// ==UserScript==
// @name         zfbiao
// @namespace    http://tampermonkey.net/
// @version      2024-02-08
// @description  try to take over the world!
// @author       You
// @match        http://zfbiao.com/vodplay/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=zfbiao.com
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    setTimeout(_=>{
        const videoElement = document.querySelector('video');
        alert(videoElement)
        // 监听键盘事件
        document.addEventListener('keydown', (event) => {
            // 判断按键
            switch (event.key) {
                case 'ArrowLeft':
                    // 左箭头，跳转到 10 秒前
                    videoElement.currentTime -= 10;
                    break;
                case 'ArrowRight':
                    // 右箭头，跳转到 10 秒后
                    videoElement.currentTime += 10;
                    break;
            }
        });
    },10000)


    // Your code here...
})();