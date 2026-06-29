import type { App } from 'vue'
import { MyButton } from './components/MyButton'

// 导出组件供按需引入
export { MyButton }

// 全局安装方法
const install = (app: App) => {
  app.component('MyButton', MyButton)
}
export default { install }