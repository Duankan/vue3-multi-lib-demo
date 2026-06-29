import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { resolve } from 'path'

// 读取环境变量区分打包目标
const buildTarget: any = process.env.TARGET

// 多入口映射配置
const entryConfig: Record<
  string,
  { entry: string; outDir: string; libName: string; include: string[] }
> = {
  ui: {
    entry: resolve(__dirname, 'src/index-ui.ts'),
    outDir: 'dist-ui',
    libName: 'MyUI',
    // 仅生成该入口可达的类型声明，避免把整个 src 打进产物
    include: ['src/index-ui.ts', 'src/components/**/*']
  },
  hooks: {
    entry: resolve(__dirname, 'src/index-hooks.ts'),
    outDir: 'dist-hooks',
    libName: 'MyHooks',
    include: ['src/index-hooks.ts', 'src/hooks/**/*']
  },
  utils: {
    entry: resolve(__dirname, 'src/index-utils.ts'),
    outDir: 'dist-utils',
    libName: 'MyUtils',
    include: ['src/index-utils.ts', 'src/utils/**/*']
  }
}

const curConfig = entryConfig[buildTarget]
if (!curConfig) throw new Error('打包必须指定 TARGET=ui / hooks / utils')

export default defineConfig({
  plugins: [
    vue(),
    // 生成ts类型声明，输出到对应dist文件夹
    dts({
      outDir: curConfig.outDir,
      // 仅包含当前入口可达的文件，避免类型声明覆盖整个 src
      include: curConfig.include,
      // 以 src 为根计算输出路径，避免产物里出现多余的 src/ 层级
      entryRoot: 'src',
      insertTypesEntry: true
    })
  ],
  build: {
    outDir: curConfig.outDir,
    lib: {
      entry: curConfig.entry,
      name: curConfig.libName,
      formats: ['es', 'umd'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.umd.cjs')
    },
    rollupOptions: {
      // vue不打包进库，外部依赖
      external: ['vue'],
      output: {
        globals: {
          vue: 'Vue'
        }
      }
    }
  }
})