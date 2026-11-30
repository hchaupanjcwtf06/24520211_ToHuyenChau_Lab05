import { defineConfig } from '@playwright/test';
export default defineConfig({testDir:'./tests/browser',testMatch:'**/*.spec.js',workers:1,timeout:90_000,use:{baseURL:'http://127.0.0.1:5178',channel:'chrome',headless:true},webServer:{command:'node tests/browser/server.js',url:'http://127.0.0.1:5178',reuseExistingServer:false,timeout:60_000}});
