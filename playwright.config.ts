import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'tests',testMatch:'*.spec.ts',fullyParallel:true,use:{baseURL:'http://127.0.0.1:4173',browserName:'chromium',headless:true,launchOptions:{executablePath:process.env.CHROMIUM_PATH}},webServer:{command:'PORT=4173 node server.mjs',url:'http://127.0.0.1:4173/api/health',reuseExistingServer:false},reporter:'list'});
