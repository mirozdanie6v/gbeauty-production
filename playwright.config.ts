import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir:"./tests/e2e", timeout:30000, expect:{timeout:5000}, use:{baseURL:"http://127.0.0.1:4173",trace:"retain-on-failure",screenshot:"only-on-failure"},
  webServer:{command:"npx serve out -l 4173 --no-clipboard",url:"http://127.0.0.1:4173",reuseExistingServer:true,timeout:30000},
  projects:[
    {name:"chromium",use:{...devices["Desktop Chrome"]}},
    {name:"firefox",use:{...devices["Desktop Firefox"]}},
    {name:"webkit",use:{...devices["Desktop Safari"]}},
    {name:"iphone",use:{...devices["iPhone 15"]}},
    {name:"android",use:{...devices["Pixel 7"]}}
  ]
});
