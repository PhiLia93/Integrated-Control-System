import Koa from 'koa'

const host = "127.0.0.1"
const port = 3000

const app = new Koa()

app.listen(port, host, () => {
    console.log(`集成控制系统服务器已启动！`)
})