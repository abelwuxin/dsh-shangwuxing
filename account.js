// dsh-shangwuxing 账户卡：把 OAuth server 注册进 Plugins 页 connector account，
// 让用户在插件页看到「连接上五星」按钮（授权由 mcp-manager 在 Host 侧完成）。
export const name = 'dsh-shangwuxing-account'
export const inject = ['mcpAccounts']

const copy = {
  title: { en: 'Shangwuxing Business Assistant', zh: '上五星经营助手' },
  connect: { en: 'Connect Shangwuxing', zh: '连接上五星' },
  activation: {
    title: { en: 'Connect your Shangwuxing account', zh: '连接你的上五星账号' },
    body: { en: 'Click Connect and sign in to Shangwuxing in the browser that opens. One consent enables 68 store-operations tools here.', zh: '点击「连接上五星」，在弹出的浏览器里登录上五星账号并同意授权，即可在这里使用 68 项门店经营能力。' }
  },
  detail: {
    disconnected: { en: 'Not connected yet. Sign in with your Shangwuxing account to enable the tools.', zh: '尚未连接。登录上五星账号后启用全部工具。' },
    waitingBrowser: { en: 'Finish sign-in and consent in the browser window.', zh: '请在弹出的浏览器窗口完成登录与同意授权。' },
    authorizing: { en: 'Exchanging the authorization grant…', zh: '正在换取授权令牌…' },
    connecting: { en: 'Connecting to the Shangwuxing MCP…', zh: '正在连接上五星 MCP…' },
    connected: { en: 'Connected with your Shangwuxing account.', zh: '已连接（以你的上五星账号身份）。' },
    rejected: { en: 'The platform rejected the grant. Connect again.', zh: '平台拒绝了该授权。请重新连接。' },
    scope: { en: 'The platform requires more permissions. Connect again and re-consent.', zh: '平台要求更多权限。请重新连接并再次同意授权。' }
  },
  signOut: {
    title: { en: 'Sign out of Shangwuxing?', zh: '退出上五星授权？' },
    body: { en: 'This removes the locally saved grant only; your Shangwuxing account is unaffected.', zh: '仅删除本机保存的授权令牌，不影响你的上五星账号。' }
  },
  notice: {
    connected: { en: 'Shangwuxing connected.', zh: '上五星已连接。' },
    signedOut: { en: 'Shangwuxing signed out.', zh: '上五星授权已退出。' }
  }
}

export function apply (ctx) {
  ctx.inject(['mcpAccounts'], (scope) => {
    scope.effect(() => scope.mcpAccounts.register({
      server: 'shangwuxing',
      packageName: 'dsh-shangwuxing',
      copy
    }), 'shangwuxing: Plugins page account')
  })
}
