import winston from 'winston'
import fs from 'fs'

const LOG_LEVELS = {
  error: 0,
  warn: 1,
  info: 2,
}

const LOG_COLORS = {
  error: 'red',
  warn: 'yellow',
  info: 'green',
}

// 日志文件路径
const LOG_PATH = './logger/bot.log'

// 启动时清空日志文件
if (fs.existsSync(LOG_PATH)) {
  fs.truncateSync(LOG_PATH, 0)
}

export const logger = winston.createLogger({
  levels: LOG_LEVELS,
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(info => `${info.timestamp} [${info.level}]: ${info.message}`)
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize({ all: true }),
        winston.format.simple()
      )
    }),
    new winston.transports.File({
      filename: LOG_PATH
    })
  ]
})