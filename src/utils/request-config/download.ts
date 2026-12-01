/**
 * 把 Blob 数据通过文件形式下载保存
 * @see https://umijs.org/zh-CN/plugins/plugin-request
 * @param blobParts 文件数据
 * @param filename 文件名
 */
export function downloadBlob(blobParts: BlobPart, filename: string) {
  // 将二进制流转为blob
  const blob = new Blob([blobParts], { type: 'application/octet-stream' });
  // @ts-ignore
  if (typeof window.navigator.msSaveBlob !== 'undefined') {
    // 兼容IE，window.navigator.msSaveBlob：以本地方式保存文件
    // @ts-ignore
    window.navigator.msSaveBlob(blob, decodeURI(filename));
  } else {
    // 创建新的URL并指向File对象或者Blob对象的地址
    const blobURL = window.URL.createObjectURL(blob);
    // 创建a标签，用于跳转至下载链接
    const tempLink = document.createElement('a');
    tempLink.style.display = 'none';
    tempLink.href = blobURL;
    tempLink.setAttribute('download', decodeURI(filename));
    // 兼容：某些浏览器不支持HTML5的download属性
    if (typeof tempLink.download === 'undefined') {
      tempLink.setAttribute('target', '_blank');
    }
    // 挂载a标签
    document.body.appendChild(tempLink);
    tempLink.click();
    document.body.removeChild(tempLink);
    // 释放blob URL地址
    window.URL.revokeObjectURL(blobURL);
  }
}

/**
 * 获得文件名称
 * @param contentDisposition HTTP content-disposition 头消息
 */
export function getContentDispositionFileName(contentDisposition: string) {
  const firstIndex = contentDisposition.indexOf('filename');
  const lastIndex = contentDisposition.lastIndexOf('filename');
  if (firstIndex === lastIndex) {
    if (contentDisposition.indexOf('filename*=') > 0) {
      // attachment; filename*=UTF-8''1=我.txt
      return contentDisposition.substring(contentDisposition.indexOf('\'\'', lastIndex + 8) + 2);
    }
    // attachment; filename="1=我.txt"
    return contentDisposition.substring(firstIndex + 8 + 2, contentDisposition.length - 1);
  }
  if (contentDisposition.indexOf('filename=') < contentDisposition.indexOf('filename*=')) {
    // attachment; filename="=?UTF-8?Q?1=3D=E6=88=91.txt?="; filename*=UTF-8''1%3D%E6%88%91.txt
    return contentDisposition.substring(contentDisposition.indexOf('\'\'', lastIndex + 8) + 2);
  }
  return '未知文件';
}
