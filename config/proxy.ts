/**
 * 开发环境代理配置。
 *
 * 实际后端地址通过 API_URL 环境变量覆盖，默认指向本地 8080。
 */
const proxy = {
  dev: {
    '/api': {
      target: process.env.API_URL || 'http://localhost:8080',
      changeOrigin: true,
    },
  },
  prod: {},
};

export default proxy;
