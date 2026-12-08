import {defineConfig} from '@playwright/test';
export default defineConfig({
  testDir:'./tests/e2e',timeout:180000,expect:{timeout:90000},
  workers:1,retries:0,reporter:[['list'],['html',{open:'never'}]],
  use:{baseURL:'http://127.0.0.1:4173',viewport:{width:1280,height:720},trace:'retain-on-failure',screenshot:'only-on-failure',launchOptions:{args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}},
  webServer:{command:'npm run dev -- --port 4173 --strictPort',url:'http://127.0.0.1:4173',timeout:60000,reuseExistingServer:!process.env.CI}
});
