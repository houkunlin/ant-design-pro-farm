import { Link } from "@tanstack/react-router";
import { Button, Result } from 'antd';
import React from 'react';
import useStyles from './style.style';

const RegisterResult: React.FC<Record<string, unknown>> = () => {
  const { styles } = useStyles();
  // hash 路由下从地址栏解析 account 参数（/user/register-result?account=xxx）
  const params = new URLSearchParams(window.location.hash.split('?')[1] ?? '');
  const email = params?.get('account') || 'AntDesign@example.com';

  const actions = (
    <div className={styles.actions}>
      <Button size="large" type="primary">
        <span>查看邮箱</span>
      </Button>
      <Link to="/">
        <Button size="large">返回首页</Button>
      </Link>
    </div>
  );

  return (
    <Result
      className={styles.registerResult}
      status="success"
      title={
        <div className={styles.title}>
          <span>你的账户：{email} 注册成功</span>
        </div>
      }
      subTitle="激活邮件已发送到你的邮箱中，邮件有效期为24小时。请及时登录邮箱，点击邮件中的链接激活帐户。"
      extra={actions}
    />
  );
};
export default RegisterResult;
