import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

// 全局启用相对时间插件（fromNow/toNow 等），与官方 Ant Design Pro 对齐
dayjs.extend(relativeTime);

/**
 * 全局副作用入口。
 *
 * 与官方 Ant Design Pro 的 src/global.tsx 对齐，在应用启动时执行。
 */
const isProd = process.env.NODE_ENV === 'production';

if (isProd && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${PUBLIC_PATH}sw.js`).catch((error) => {
      console.error('Service worker registration failed', error);
    });
  });
}
