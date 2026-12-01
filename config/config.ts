import proxy from './proxy';

/**
 * 应用级配置。
 *
 * Farm 构建配置从这里读取，保持与官方 Ant Design Pro 的 config 约定一致。
 */
const appConfig = {
  title: 'Ant Design Pro',
  publicPath: './',
  devServer: {
    port: 9000,
    proxy: proxy.dev,
  },
};

export default appConfig;
