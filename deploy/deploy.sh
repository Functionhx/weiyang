#!/usr/bin/env bash
# 未央 · Ubuntu 一键部署
# 用法: cp deploy/weiyang.env.example deploy/weiyang.env && 填好 && bash deploy/deploy.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENV_FILE="$ROOT/deploy/weiyang.env"
COW="$ROOT/CowAgent"

[ -f "$ENV_FILE" ] || { echo "❌ 缺少 deploy/weiyang.env（从 weiyang.env.example 复制并填好）"; exit 1; }
set -a; . "$ENV_FILE"; set +a

echo "==> 1/5 安装系统依赖 + Python（需 3.10–3.12，CowAgent 不兼容 3.13+）"
sudo apt-get update -y
sudo apt-get install -y python3-venv python3-dev build-essential ffmpeg
PY=python3
ver=$($PY -c 'import sys;print("%d.%d"%sys.version_info[:2])' 2>/dev/null || echo "0")
case "$ver" in 3.10|3.11|3.12) : ;; *)
  sudo apt-get install -y python3.12 python3.12-venv python3.12-dev
  PY=$(command -v python3.12 || command -v python3) ;;
esac
echo "   using $($PY -V)"

echo "==> 2/5 建虚拟环境 + 装依赖"
cd "$COW"
[ -d .venv ] || "$PY" -m venv .venv
./.venv/bin/pip install -q --upgrade pip
./.venv/bin/pip install -q -r requirements.txt

echo "==> 3/5 生成 config.json（密钥来自 weiyang.env，不入库）"
./.venv/bin/python - <<PYEOF
import json, os
cfg = {
  "cow_lang": "zh", "channel_type": "wechatcom_app", "model": "glm-4.7",
  "zhipu_ai_api_key": os.environ["ZHIPU_AI_API_KEY"],
  "zhipu_ai_api_base": "https://open.bigmodel.cn/api/paas/v4",
  "embedding_provider": "zhipu",
  "wechatcom_corp_id": os.environ["WECHATCOM_CORP_ID"],
  "wechatcomapp_agent_id": os.environ["WECHATCOMAPP_AGENT_ID"],
  "wechatcomapp_secret": os.environ["WECHATCOMAPP_SECRET"],
  "wechatcomapp_token": os.environ["WECHATCOMAPP_TOKEN"],
  "wechatcomapp_aes_key": os.environ["WECHATCOMAPP_AES_KEY"],
  "wechatcomapp_port": 9898,
  "voice_to_text": "zhipuai", "text_to_voice": "zhipuai", "tts_voice_id": "tongtong",
  "voice_reply_voice": True, "speech_recognition": True,
  "agent": True, "agent_workspace": "~/cow",
  "enable_thinking": False, "reasoning_effort": "high",
  "knowledge": True, "self_evolution_enabled": True,
}
json.dump(cfg, open("config.json","w"), ensure_ascii=False, indent=2)
print("  config.json 已生成")
PYEOF

echo "==> 4/5 写 systemd 服务（开机自启 + 崩溃重启）"
SVC=/etc/systemd/system/weiyang.service
sudo tee "$SVC" >/dev/null <<UNIT
[Unit]
Description=Weiyang AI companion (CowAgent)
After=network-online.target
[Service]
WorkingDirectory=$COW
ExecStart=$COW/.venv/bin/python app.py
Restart=always
RestartSec=5
User=$USER
[Install]
WantedBy=multi-user.target
UNIT
sudo systemctl daemon-reload
sudo systemctl enable --now weiyang

echo "==> 5/5 完成 ✅"
echo "   日志:  journalctl -u weiyang -f"
echo "   监听:  http://0.0.0.0:9898/wxcomapp/"
echo
echo "👉 还需在企业微信后台做两件事（见 deploy/README.md）："
echo "   1) 应用→接收消息→URL 改为 http://<本机公网IP>:9898/wxcomapp/"
echo "   2) 企业可信IP 加入 <本机公网IP>（固定，不再漂移）"
