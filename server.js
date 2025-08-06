const express = require('express');
const mockData = require('./mock.js');

const app = express();
const port = 8080;

// 允许跨域
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// 返回所有数据
app.get('/api/data', (req, res) => {
    res.json(mockData());
});

// 返回特定数据
app.get('/api/:dataType', (req, res) => {
    const data = mockData();
    const dataType = req.params.dataType;
    if (data[dataType]) {
        res.json(data[dataType]);
    } else {
        res.status(404).json({ error: 'Data not found' });
    }
});

app.listen(port, () => {
    console.log(`Mock server running at http://localhost:${port}`);
    console.log(`Available endpoints:`);
    console.log(`- GET http://localhost:${port}/api/data (all data)`);
    console.log(`- GET http://localhost:${port}/api/fly_end`);
    console.log(`- GET http://localhost:${port}/api/fly_path`);
    console.log(`- GET http://localhost:${port}/api/Wuhan_bridge`);
    console.log(`- GET http://localhost:${port}/api/Wuhan_Building`);
    console.log(`- GET http://localhost:${port}/api/Wuhan_events`);
    console.log(`- GET http://localhost:${port}/api/Wuhan_road`);
});