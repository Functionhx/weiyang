# 未央 · 云端部署

把未央部署到有**公网固定 IP** 的服务器，企业微信"可信IP"填那一个固定 IP，**永不再漂移**，回调也能直连、不用内网穿透。

## 步骤

```bash
# 1) 服务器上拉代码
git clone https://github.com/<你>/weiyang.git && cd weiyang

# 2) 填密钥
cp deploy/weiyang.env.example deploy/weiyang.env
vim deploy/weiyang.env

# 3) 一键部署（装依赖 + 生成 config + 起 systemd 服务）
bash deploy/deploy.sh

# 4) 看日志
journalctl -u weiyang -f
```

## 企业微信后台（关键两步）

设服务器公网 IP 为 `SERVER_IP`：

1. **接收消息 URL** → 应用 → 接收消息 → API 接收 → URL 填
   `http://SERVER_IP:9898/wxcomapp/`（Token / EncodingAESKey 与 `weiyang.env` 一致）。
   - 若企微不接受 http+端口，在前面挂一层 nginx 转到 80/443 再填。
2. **企业可信IP** → 应用 → 企业可信IP → 加入 `SERVER_IP`。**这一步就根治了 IP 漂移。**

> 安全组/防火墙记得放行 9898（或 nginx 的 80/443）入站。

## 迁移记忆（可选）

把本地 `~/cow/`（人格、记忆、定时任务）拷到服务器同名目录，未央就"记得"之前的一切：

```bash
rsync -avz ~/cow/ ubuntu@SERVER_IP:~/cow/
```

## 前端手帐（可选）

```bash
cd stardust-web && npm install && npm run build && npm run start   # 默认 3000 端口
# COW_WORKSPACE 指向服务器的 ~/cow，DASHBOARD_PASSWORD 见 .env.local
```
