const mineflayer = require('mineflayer');

const SERVER_HOST = 'play.imu.nm.cn'; // 服务器 IP
const SERVER_PORT = 25565;       // 服务器端口
const PLAYER_COUNT = 50000;         // 模拟玩家数量
const DELAY_BETWEEN_BOTS = 100;  // 每个玩家启动间隔（毫秒）
const VERSION = '1.21.8';        // Minecraft 版本

function createBot(index) {
    const bot = mineflayer.createBot({
        host: SERVER_HOST,
        port: SERVER_PORT,
        username: `TestPlayer_${index}`, // 随机用户名
        version: VERSION,
    });

    bot.on('login', () => console.log(`${bot.username} 登录成功`));
    bot.on('error', (err) => console.log(`${bot.username} 连接错误:`, err.message));
    bot.on('end', () => console.log(`${bot.username} 断开连接`));
}

for (let i = 0; i < PLAYER_COUNT; i++) {
    setTimeout(() => createBot(i), i * DELAY_BETWEEN_BOTS);
}
