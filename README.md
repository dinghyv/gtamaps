# GTA地图物品位置显示系统

这是一个整合了地图显示和游戏物品坐标计算功能的Web应用，基于Leaflet地图库构建。

## 功能特性

- 🗺️ 支持多种地图样式（游戏、渲染、印刷）
- 📍 显示游戏原点标记（0,0坐标点）
- 🎯 支持多种游戏物品的位置显示：
  - 藏宝箱 (Treasure Chests)
  - 隐藏包裹 (Hidden Caches) 
  - 沉船 (Shipwrecked)
  - 地下藏匿品 (Buried Stashes)
  - 武器厢型车 (Gun Van)
  - LS涂鸦 (LS Tags)
- 🔍 点击物品标记查看详细信息
- 📱 响应式设计，支持各种屏幕尺寸

## 项目结构

```
gta-map/
├── 1.html                 # 原始地图项目
├── map-with-items.html    # 整合后的主页面
├── src/                   # 游戏坐标计算代码
│   ├── assets/           # 资源文件（图标等）
│   ├── data/             # 游戏数据文件
│   │   └── zones.json    # 物品坐标数据
│   ├── modules/          # 功能模块
│   └── util/             # 工具函数
├── package.json          # 项目配置
└── README.md            # 说明文档
```

## 使用方法

1. **启动开发服务器**:
   ```bash
   npm start
   # 或
   python -m http.server 8000
   ```

2. **打开浏览器**:
   访问 `http://localhost:8000/map-with-items.html`

3. **使用地图**:
   - 使用鼠标滚轮或工具栏缩放地图
   - 在地图右上角选择地图样式
   - 在物品选择器中选择要显示的物品类型
   - 点击物品标记查看详细信息

## 技术实现

### 坐标系统整合
项目成功统一了两个系统的坐标体系：
- 游戏坐标系统：X轴范围 -4140 到 4860，Y轴范围 -5100 到 8400
- 地图像素坐标系统：基于Leaflet的CRS.Simple坐标系
- 使用比例换算算法将游戏坐标转换为地图像素位置

### 物品数据加载
从 `src/data/zones.json` 文件加载物品坐标数据，支持：
- 动态数据加载
- 多种物品类型分类
- 实时位置更新

### 交互功能
- 物品标记悬停效果
- 点击查看详细信息面板
- 地图缩放和平移时自动更新标记位置

## 开发说明

### 主要修改内容

1. **创建整合页面** (`map-with-items.html`):
   - 整合了原始地图项目的Leaflet地图功能
   - 添加了物品标记显示系统
   - 实现了坐标转换算法

2. **坐标转换算法**:
   ```javascript
   // 游戏坐标转地图像素
   const percentX = (item.x - GAME_LEFT) / (GAME_RIGHT - GAME_LEFT);
   const percentY = (GAME_TOP - item.y) / (GAME_TOP - GAME_BOTTOM);
   const itemX = percentX * totalWidth;
   const itemY = percentY * totalHeight;
   ```

3. **物品图标系统**:
   - 使用 `src/assets/` 目录下的图标文件
   - 支持自定义图标和悬停效果

## 注意事项

- 确保 `src/data/zones.json` 文件包含正确的物品坐标数据
- 地图瓦片文件需要放置在相应的样式目录下（gta_map_game/, gta_map_render/, gta_map_print/）
- 物品图标文件需要放置在 `src/assets/` 目录下

## 未来扩展

- [ ] 添加搜索功能
- [ ] 支持自定义物品过滤
- [ ] 添加路线规划功能
- [ ] 支持地图导出和分享
- [ ] 移动端优化

## 许可证

MIT License