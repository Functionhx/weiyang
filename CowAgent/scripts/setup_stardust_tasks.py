"""One-off helper: register 星尘's nightly 情绪晚报 + a near-term test push.

Writes into ~/cow/scheduler/tasks.json via CowAgent's own TaskStore + schedule
helpers, so the schema / next_run_at are exactly what the live scheduler expects.
The already-running CowAgent process reloads tasks.json every 30s and will fire them.
"""
import sys, os
from datetime import datetime

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from config import load_config, conf
from agent.tools.scheduler.scheduler_tool import SchedulerTool
from agent.tools.scheduler.task_store import TaskStore

load_config()
cfg = conf()

# The WeChat user to push to (from ~/.weixin_cow_credentials.json context_tokens key)
RECEIVER = "o9cq80xYeRos-sB2Tsi108fFLLK0@im.wechat"
CHANNEL = "weixin"

tool = SchedulerTool(config=cfg)
tool.task_store = TaskStore()  # defaults to ~/cow/scheduler/tasks.json

import uuid

def make_task(name, ai_task, schedule_type, schedule_value):
    schedule = tool._parse_schedule(schedule_type, schedule_value)
    assert schedule, f"bad schedule {schedule_type}/{schedule_value}"
    task = {
        "id": str(uuid.uuid4())[:8],
        "name": name,
        "enabled": True,
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat(),
        "schedule": schedule,
        "action": {
            "type": "agent_task",
            "task_description": ai_task,
            "receiver": RECEIVER,
            "receiver_name": "小陈",
            "is_group": False,
            "channel_type": CHANNEL,
            "notify_session_id": RECEIVER,
        },
    }
    nxt = tool._calculate_next_run(task)
    if nxt:
        task["next_run_at"] = nxt.isoformat()
    tool.task_store.add_task(task)
    print(f"  + {name}: id={task['id']} next_run={task.get('next_run_at')}")
    return task

NIGHTLY = (
    "回顾今天和小陈聊过的所有内容与心情，写一份温柔的『情绪晚报』："
    "用三两句话总结今天的情绪基调，自然提到1-2件今天的具体小事，"
    "最后送上一句温暖的晚安和对明天的小小期待。语气像星尘本人，温柔、亲近、不说教。"
)
TEST = (
    "这是一条『情绪晚报』推送测试。请用一两句温柔的话主动向小陈问好，"
    "告诉他这是星尘的定时主动推送在正常工作，让他放心。署名星尘。"
)

print("Creating tasks:")
make_task("情绪晚报", NIGHTLY, "cron", "0 22 * * *")
make_task("情绪晚报-推送测试", TEST, "once", "+2m")

print("\nCurrent tasks.json:")
import json
print(json.dumps(tool.task_store.load_tasks(), ensure_ascii=False, indent=2))
