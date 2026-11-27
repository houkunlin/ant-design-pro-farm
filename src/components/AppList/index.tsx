import type { AppListProps } from "@ant-design/pro-components";
import type React from "react";
import { SimpleContent } from "@ant-design/pro-components/es/layout/components/AppsLogoComponents/SimpleContent.js";
import { DefaultContent } from "@ant-design/pro-components/es/layout/components/AppsLogoComponents/DefaultContent.js";
import { useAppListStyles } from "./styles.ts";

/**
 * 提取 AppsLogoComponents 的内容
 * @param props props
 * @constructor constructor
 */
function AppList(props: { appList: AppListProps }) {
  const { appList } = props;

  const baseClassName = `ant-pro-layout-apps`;
  const { wrapSSR, hashId } = useAppListStyles(baseClassName);
  const isSimple = appList?.some((app: { desc?: React.ReactNode }) => {
    return !app?.desc;
  });

  if (isSimple) {
    return wrapSSR(
      <SimpleContent
        hashId={hashId}
        appList={appList}
        baseClassName={`${baseClassName}-simple`}
      />
    );
  }
  return wrapSSR(
    <DefaultContent
      hashId={hashId}
      appList={appList}
      baseClassName={`${baseClassName}-default`}
    />
  );
}

export default AppList;
