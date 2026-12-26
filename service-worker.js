"use strict";

var CACHE_NAME = "my-bmw-demo-v2";
var APP_FILES = [
    "./",
    "./index.html",
    "./manifest.webmanifest",
    "./assets/my-bmw-logo.webp",
    "./assets/my-bmw-icon-192.png",
    "./assets/my-bmw-icon-512.png",
    "./assets/apple-touch-icon.png",
    "./assets/favicon.png",
    "./assets/x4m-reference.jpg",
    "./assets/m8-competition.webp"
];

self.addEventListener("install", function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function (cache) { return cache.addAll(APP_FILES); })
            .then(function () { return self.skipWaiting(); })
    );
});

self.addEventListener("activate", function (event) {
    event.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(keys.filter(function (key) {
                return key.indexOf("my-bmw-demo-") === 0 && key !== CACHE_NAME;
            }).map(function (key) { return caches.delete(key); }));
        }).then(function () { return self.clients.claim(); })
    );
});

self.addEventListener("fetch", function (event) {
    if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
    event.respondWith(
        caches.match(event.request).then(function (cached) {
            if (cached) return cached;
            return fetch(event.request).then(function (response) {
                if (response.ok) {
                    var copy = response.clone();
                    caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); });
                }
                return response;
            });
        })
    );
});
