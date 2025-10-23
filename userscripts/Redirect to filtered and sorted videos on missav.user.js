// ==UserScript==
// @name         Redirect to filtered and sorted videos on missav
// @namespace    https://missav.ai/*
// @version      0.1
// @description  Redirect to filtered and sorted videos on missav
// @match        https://missav.ai/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Get the current URL
    var currentURL = window.location.href;

    // Check if the current URL already has filters or sort parameters
    if (currentURL.includes("?")||currentURL.includes("filters") || currentURL.includes("sort")||(/\d{3}/.test(currentURL) && !/dm\d{3}/.test(currentURL))) {
        // If yes, do nothing
        return;
    } else {
        // If not, append the desired parameters to the current URL
        var newURL = currentURL + "?filters=chinese-subtitle&sort=saved";

        // Replace the current URL with the new URL
        window.location.replace(newURL);
    }
})();
