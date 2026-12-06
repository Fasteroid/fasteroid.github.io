import config from "../../vite.config"
import * as fs from 'fs'

const base = config.base
fs.writeFileSync("./src/globalstyle/vars/base.scss", `$base: '${base}'`)
console.log(`  scssbase.ts: wrote base path to vars/base.scss`)