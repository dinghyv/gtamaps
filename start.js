#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 启动 GTA 地图应用...');
console.log('📦 正在构建 TypeScript 项目...');

// 构建项目
const buildProcess = spawn('npm', ['run', 'build'], {
    cwd: __dirname,
    stdio: 'inherit',
    shell: true
});

buildProcess.on('close', (code) => {
    if (code === 0) {
        console.log('✅ 构建成功');
        console.log('🌐 启动开发服务器...');
        
        // 启动开发服务器
        const serverProcess = spawn('npm', ['run', 'dev'], {
            cwd: __dirname,
            stdio: 'inherit',
            shell: true
        });
        
        serverProcess.on('close', (code) => {
            if (code !== 0) {
                console.error(`❌ 服务器启动失败，退出码: ${code}`);
            }
        });
        
        // 处理退出信号
        process.on('SIGINT', () => {
            console.log('\n🛑 正在关闭服务器...');
            serverProcess.kill('SIGINT');
            process.exit(0);
        });
        
        process.on('SIGTERM', () => {
            console.log('\n🛑 正在关闭服务器...');
            serverProcess.kill('SIGTERM');
            process.exit(0);
        });
        
    } else {
        console.error(`❌ 构建失败，退出码: ${code}`);
        process.exit(code);
    }
});

// 处理构建过程中的错误
buildProcess.on('error', (error) => {
    console.error('❌ 构建过程中发生错误:', error.message);
    process.exit(1);
});