#!/bin/bash

# 数据库检查脚本
# 用于验证 Phase 2 数据库是否正确初始化

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  🗄️  Phase 2 数据库检查工具"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 检测操作系统并设置数据库路径
if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    DB_PATH="$HOME/.config/Electron/database/app.db"
elif [[ "$OSTYPE" == "darwin"* ]]; then
    DB_PATH="$HOME/Library/Application Support/Electron/database/app.db"
elif [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    DB_PATH="$APPDATA/Electron/database/app.db"
else
    echo "❌ 不支持的操作系统: $OSTYPE"
    exit 1
fi

echo "📂 数据库路径: $DB_PATH"
echo ""

# 检查数据库文件是否存在
if [ ! -f "$DB_PATH" ]; then
    echo "❌ 数据库文件不存在！"
    echo ""
    echo "💡 请先运行应用以初始化数据库："
    echo "   pnpm run dev"
    echo ""
    exit 1
fi

echo "✅ 数据库文件存在"
echo ""

# 检查 sqlite3 是否安装
if ! command -v sqlite3 &> /dev/null; then
    echo "❌ 未安装 sqlite3 命令行工具"
    echo ""
    echo "💡 安装方法："
    echo "   Ubuntu/Debian: sudo apt install sqlite3"
    echo "   macOS: brew install sqlite3"
    echo "   Windows: 从 https://www.sqlite.org/download.html 下载"
    echo ""
    exit 1
fi

echo "✅ sqlite3 工具已安装"
echo ""

# 执行数据库检查
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  📋 数据库表列表"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
sqlite3 "$DB_PATH" "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;" | while read table; do
    echo "  ✓ $table"
done
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  📊 数据统计"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# 用户数量
USER_COUNT=$(sqlite3 "$DB_PATH" "SELECT COUNT(*) FROM users;")
echo "  👥 用户数量: $USER_COUNT"

# 游戏数量
GAME_COUNT=$(sqlite3 "$DB_PATH" "SELECT COUNT(*) FROM games;")
echo "  🎮 游戏数量: $GAME_COUNT"

# 游戏版本数量
VERSION_COUNT=$(sqlite3 "$DB_PATH" "SELECT COUNT(*) FROM game_versions;")
echo "  📦 游戏版本: $VERSION_COUNT"

# 会话数量
SESSION_COUNT=$(sqlite3 "$DB_PATH" "SELECT COUNT(*) FROM sessions;")
echo "  💬 会话数量: $SESSION_COUNT"

# 消息数量
MESSAGE_COUNT=$(sqlite3 "$DB_PATH" "SELECT COUNT(*) FROM messages;")
echo "  📝 消息数量: $MESSAGE_COUNT"

# 素材数量
ASSET_COUNT=$(sqlite3 "$DB_PATH" "SELECT COUNT(*) FROM assets;")
echo "  🎨 素材数量: $ASSET_COUNT"

echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  👤 默认用户信息"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
sqlite3 "$DB_PATH" "SELECT id, username, created_at FROM users LIMIT 1;" | while IFS='|' read id username created_at; do
    echo "  ID: $id"
    echo "  用户名: $username"
    echo "  创建时间: $(date -d @$((created_at/1000)) 2>/dev/null || date -r $((created_at/1000)) 2>/dev/null || echo $created_at)"
done
echo ""

if [ "$GAME_COUNT" -gt 0 ]; then
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  🎮 游戏列表 (最近 5 个)"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    sqlite3 "$DB_PATH" "SELECT id, title, current_version, play_count FROM games ORDER BY created_at DESC LIMIT 5;" | while IFS='|' read id title version play_count; do
        echo "  ────────────────────────────────"
        echo "  📱 $title"
        echo "     ID: $id"
        echo "     版本: v$version"
        echo "     游玩次数: $play_count"
    done
    echo ""
fi

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  🔧 迁移记录"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
sqlite3 "$DB_PATH" "SELECT name, executed_at FROM migrations;" | while IFS='|' read name executed_at; do
    echo "  ✓ $name"
    echo "    执行时间: $(date -d @$((executed_at/1000)) 2>/dev/null || date -r $((executed_at/1000)) 2>/dev/null || echo $executed_at)"
done
echo ""

# 数据库文件大小
DB_SIZE=$(du -h "$DB_PATH" | cut -f1)
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  💾 数据库文件信息"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  文件大小: $DB_SIZE"
echo "  文件路径: $DB_PATH"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  ✅ 数据库检查完成！"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "💡 提示："
echo "   - 使用 sqlite3 命令行工具进行更多查询"
echo "   - 命令: sqlite3 \"$DB_PATH\""
echo "   - 或使用 DB Browser for SQLite 图形化工具"
echo ""







