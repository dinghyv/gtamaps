import express from 'express';
import cors from 'cors';
import path from 'path';
import { get_gun_van_coord, create_gun_van_message } from './modules/gun_van';
import { get_street_dealers_coord, create_street_dealers_message } from './modules/street_dealers';
import { get_ls_tag_coord, create_ls_tag_message, get_hidden_cache_coord, create_hidden_cache_message, get_shipwrecked_coord, create_shipwrecked_message, get_dead_drop_coord, create_dead_drop_message } from './modules/collectables';
import { get_weekday, get_hour_and_minute, get_weather_detail, predict_next_rain } from './modules/clock';

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // 静态文件服务
app.use('/src/data', express.static('src/data')); // src/data目录静态文件服务

// API路由
app.get('/api/items/gun-van', (req, res) => {
  try {
    const coord = get_gun_van_coord();
    const message = create_gun_van_message();
    
    res.json({
      success: true,
      data: {
        coordinate: coord,
        message: message,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '获取武器厢型车信息失败'
    });
  }
});

app.get('/api/items/street-dealers', (req, res) => {
  try {
    const coord = get_street_dealers_coord();
    const message = create_street_dealers_message();
    
    res.json({
      success: true,
      data: {
        coordinate: coord,
        message: message,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '获取街头毒贩信息失败'
    });
  }
});

app.get('/api/items/ls-tags', (req, res) => {
  try {
    const coord = get_ls_tag_coord();
    const message = create_ls_tag_message();
    
    res.json({
      success: true,
      data: {
        coordinate: coord,
        message: message,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '获取LS涂鸦信息失败'
    });
  }
});

app.get('/api/items/hidden-caches', (req, res) => {
  try {
    const coord = get_hidden_cache_coord();
    const message = create_hidden_cache_message();
    
    res.json({
      success: true,
      data: {
        coordinate: coord,
        message: message,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '获取隐藏包裹信息失败'
    });
  }
});

app.get('/api/items/shipwrecked', (req, res) => {
  try {
    const coord = get_shipwrecked_coord();
    const message = create_shipwrecked_message();
    
    res.json({
      success: true,
      data: {
        coordinate: coord,
        message: message,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '获取沉船信息失败'
    });
  }
});

app.get('/api/items/dead-drop', (req, res) => {
  try {
    const coord = get_dead_drop_coord();
    const message = create_dead_drop_message();
    
    res.json({
      success: true,
      data: {
        coordinate: coord,
        message: message,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '获取杰拉德包裹信息失败'
    });
  }
});

// 静态页面路由
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../map-with-items.html'));
});



// 综合游戏时钟信息API
app.get('/api/game/time-weather', (req, res) => {
  try {
    const weekday = get_weekday();
    const time = get_hour_and_minute();
    const weatherDetail = get_weather_detail();
    const nextRain = predict_next_rain();
    
    res.json({
      success: true,
      data: {
        weekday: weekday,
        time: time,
        weatherDetail: weatherDetail,
        nextRain: nextRain,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '获取游戏时间和天气信息失败'
    });
  }
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
  console.log(`🗺️  地图页面: http://localhost:${PORT}/`);
  console.log(`🔧 API端点:`);
  console.log(`   - GET /api/items/gun-van - 武器厢型车信息`);
  console.log(`   - GET /api/items/street-dealers - 街头毒贩信息`);
  console.log(`   - GET /api/items/ls-tags - LS涂鸦信息`);
  console.log(`   - GET /api/items/hidden-caches - 隐藏包裹信息`);
  console.log(`   - GET /api/items/shipwrecked - 沉船信息`);
  console.log(`   - GET /api/items/dead-drop - 杰拉德包裹信息`);
  console.log(`   - GET /api/game/time-weather - 综合游戏时间和天气信息`);
});

export default app;