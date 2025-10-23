// ==UserScript==
// @name         Show full title on missav
// @namespace    https://missav.ai/*
// @version      0.1
// @description  Show full title, target_blank
// @match        https://missav.ai/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Get all the title elements
    setTimeout(function(){
        var titles = document.querySelectorAll("a");

        // Loop through them and set the title attribute to the full text content
        for (var i = 0; i < titles.length; i++) {
            const content=titles[i].textContent
            if(content.length>10&&!/\d{2}:\d{2}/.test(content)){
                titles[i].setAttribute("title", content);
            }
            if(!titles[i].getAttribute('href').includes('page')){
                titles[i].setAttribute("target", '_blank');
            }
        }
    },5000)
})();
