# Mountain High 滑雪后勤

公开移动看板覆盖 Residence Inn by Marriott Ontario Airport 往返 Mountain High West Resort 的主干公路。去程走 I‑10 东行、I‑15 北行、CA‑138 西行和 CA‑2 西行，经 Wrightwood 至 West Resort 入口。回程按反向主干公路核对。监控还包含 I‑10 东行转 I‑15 北行的去程连接匝道，以及 I‑15 南行转 I‑10 西行的回程连接匝道。路线卡按监控区间与方向筛选公告。加州交通部门的公路通报链接覆盖整条公路。酒店、雪场山脚和山顶各有独立预报。

## 发布到 GitHub Pages

将本目录文件放入 Mountain High 的独立公开仓库。在仓库的 **Settings → Pages** 选择 **Deploy from a branch**，使用 **main** 和 **/(root)**。网站资源支持项目子路径。启用本仓库的 CHP 快照工作流，使其在本仓库的 `chp-data` 分支发布对应路线的快照。浏览器偏好和快照使用本看板独立的存储键。

## 刷新和数据范围

- 打开看板会核对去程和回程路况。点击「刷新」同时核对道路、天气和沿途降雪。离线或来源失败时保留仍有依据的快照，并显示来源和采集时间。
- 两个方向各自显示未来 24 小时的连接匝道计划全封闭。计划时段开始后，通报仍待现场状态核对，已确认的实时关闭显示在当前关键通报。
- 早晨驾驶展望统一使用加州当地 05:00–09:00 和前一夜 19:00–05:00，涵盖未来 16 次出发。Open-Meteo 为主要逐小时来源，服务异常时按可用覆盖显示 Visual Crossing 或 NWS，并保留有来源时间的已保存数据。NWS 原生六小时降雪另列，逐小时或逾期数据缺失会标明。
- 沿途城镇表按当地 07:00–19:00 显示 16 天的天气和最高、最低气温。度量单位和显示语言可分别切换。
- [Caltrans QuickMap](https://quickmap.dot.ca.gov/) 提供道路、链条管制和路侧摄像头入口。[CHP 实时通报](https://cad.chp.ca.gov/) 快照超过 20 分钟后退出地图关键路况着色。[CA‑138 官方通报](https://roads.dot.ca.gov/roadscell.php?roadnumber=138) · [CA‑2 官方通报](https://roads.dot.ca.gov/roadscell.php?roadnumber=2)。
- Mountain High 官方页面提供[雪况报告](https://www.mthigh.com/site/trails-and-conditions/conditions/snow-and-weather-report)、[缆车与雪道](https://www.mthigh.com/site/trails-and-conditions/conditions/alpine-grooming/@@alpine-grooming)、[摄像头](https://www.mthigh.com/site/mountain/mountain-info/livecams)和[营业时间](https://www.mthigh.com/site/mountain/mountain-info/hours)。

[Open-Meteo 天气数据](https://open-meteo.com/en/docs)按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 提供，本站做了分组和单位换算。其他天气数据来自 [NWS](https://www.weather.gov/documentation/services-web-api) 与 [Visual Crossing Weather](https://www.visualcrossing.com/)。底图由 [USGS National Map](https://www.usgs.gov/programs/national-geospatial-program/national-map) 提供。
