const mockjs = require('mockjs');
const fly_end = require('./src/data/fly_end.json');
const fly_path = require('./src/data/fly_path.json');
const Scenic_Spot = require('./src/data/Scenic_Spot.json');


module.exports = ()=> {
    return mockjs.mock({
        fly_end,
        fly_path,
        Scenic_Spot,
    })
}
