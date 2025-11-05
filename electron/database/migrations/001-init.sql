-- 初始化数据库表结构
-- 版本: 001
-- 描述: 创建核心表（users, games, game_versions, sessions, messages, assets, user_preferences）

-- 用户表
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  avatar TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- 游戏表
CREATE TABLE IF NOT EXISTS games (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  game_type TEXT,
  game_style TEXT,
  orientation TEXT NOT NULL,
  current_version INTEGER DEFAULT 1,
  thumbnail TEXT,
  file_path TEXT NOT NULL,
  is_template INTEGER DEFAULT 0,
  play_count INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 游戏版本表
CREATE TABLE IF NOT EXISTS game_versions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id INTEGER NOT NULL,
  version INTEGER NOT NULL,
  file_path TEXT NOT NULL,
  thumbnail TEXT,
  changelog TEXT,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
  UNIQUE(game_id, version)
);

-- 对话会话表
CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  game_id INTEGER,
  title TEXT,
  message_count INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE SET NULL
);

-- 消息表
CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  session_id INTEGER NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  event_type TEXT,
  progress INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE
);

-- 素材表
CREATE TABLE IF NOT EXISTS assets (
  id INTEGER PRIMARY KEY,
  game_id INTEGER NOT NULL,
  version INTEGER NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  file_path TEXT NOT NULL,
  size INTEGER NOT NULL,
  width INTEGER,
  height INTEGER,
  duration REAL,
  format TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE
);

-- 用户偏好设置表
CREATE TABLE IF NOT EXISTS user_preferences (
  user_id INTEGER PRIMARY KEY,
  theme TEXT DEFAULT 'light',
  language TEXT DEFAULT 'zh-CN',
  enable_sound INTEGER DEFAULT 1,
  enable_animation INTEGER DEFAULT 1,
  ai_model TEXT DEFAULT 'gpt-4',
  preferences_json TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 创建索引优化查询性能
CREATE INDEX IF NOT EXISTS idx_games_user_id ON games(user_id);
CREATE INDEX IF NOT EXISTS idx_games_created_at ON games(created_at);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_messages_session_id ON messages(session_id);
CREATE INDEX IF NOT EXISTS idx_assets_game_id ON assets(game_id);
CREATE INDEX IF NOT EXISTS idx_game_versions_game_id ON game_versions(game_id);

-- 插入默认用户（ID: 1）
INSERT OR IGNORE INTO users (id, username, avatar, created_at, updated_at)
VALUES (1, 'default_user', NULL, strftime('%s', 'now') * 1000, strftime('%s', 'now') * 1000);

-- 插入默认用户偏好
INSERT OR IGNORE INTO user_preferences (user_id, theme, language, enable_sound, enable_animation, ai_model)
VALUES (1, 'light', 'zh-CN', 1, 1, 'gpt-4');







