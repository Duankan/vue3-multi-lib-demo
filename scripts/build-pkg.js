import fs from 'fs'
import path from 'path'

// 读取根目录package.json，统一取version
const rootPkgPath = path.resolve('package.json')
const rootPkg = JSON.parse(fs.readFileSync(rootPkgPath, 'utf8'))
const VERSION = rootPkg.version

// 各产物配置中心，统一管理包名、输出目录、特殊导出、依赖
const PKG_MAP = {
  ui: {
    name: '@demo/ui',
    outDir: 'dist-ui',
    needStyle: true, // 需要导出 ./style
    peerDependencies: { vue: '^3.3.0' }
  },
  hooks: {
    name: '@demo/hooks',
    outDir: 'dist-hooks',
    needStyle: false,
    peerDependencies: { vue: '^3.3.0' }
  },
  utils: {
    name: '@demo/utils',
    outDir: 'dist-utils',
    needStyle: false,
    peerDependencies: {}
  }
}

// 接收命令行参数 TARGET=ui
const target = process.env.TARGET
if (!PKG_MAP[target]) {
  console.error('请指定 TARGET=ui / hooks / utils')
  process.exit(1)
}
const cfg = PKG_MAP[target]

// 组装exports字段
const exportsMain = {
  '.': {
    import: './index.js',
    require: './index.umd.cjs',
    types: './index.d.ts'
  }
}
if (cfg.needStyle) {
  exportsMain['./style'] = './style.css'
}

// 生成dist内package.json完整内容
const distPkg = {
  name: cfg.name,
  version: VERSION,
  type: 'module',
  main: './index.umd.cjs',
  module: './index.js',
  types: './index.d.ts',
  exports: exportsMain,
  files: ['*'],
  peerDependencies: cfg.peerDependencies
}

// 写入文件
const distPkgPath = path.resolve(cfg.outDir, 'package.json')
fs.writeFileSync(distPkgPath, JSON.stringify(distPkg, null, 2), 'utf8')
console.log(`✅ 自动生成 ${distPkgPath}`)