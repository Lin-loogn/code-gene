/**
 * 吉祥物对话文档
 * 单一职责：管理吉祥物在不同状态下的对话内容
 */

import type { MascotAnimationState } from '@/store/useMascotAnimationStore';

/** 页面场景类型（与吉祥物使用的场景一致） */
export type MascotScene = 'home' | 'select' | 'config' | 'development' | 'play';

/** 对话分组类型 */
export interface DialogueGroup {
  /** 分组名称 */
  name: string;
  /** 对话列表 */
  messages: string[];
}

/** 状态对话映射 */
export interface StateDialogues {
  [key: string]: DialogueGroup;
}

// ========== 基础对话分组 ==========

/** 默认状态对话（按页面场景区分） */
const DEFAULT_SCENE_DIALOGUES: Record<MascotScene, DialogueGroup> = {
  home: {
    name: '首页默认',
    messages: [
      '嗨！欢迎回来～',
      '今天想做什么有趣的游戏呢？',
      '准备好开始新的创作冒险了吗？',
      '我已经热身完成，随时待命！',
      '每个伟大的游戏都从一个想法开始！',
      '需要我带你看看功能吗？一起探索！',
      '点击上面的按钮，我们一步步来～',
      '有想法就告诉我，我会帮你实现！',
      '大胆尝试，不用怕出错，我会陪你改！',
      '出发吧，小小游戏创作者！',
    ],
  },
  select: {
    name: '选择页默认',
    messages: [
      '选一个你喜欢的游戏吧！',
      '这里有好多好玩的创意～',
      '纠结就抛硬币？还是我随机帮你挑？',
      '试试不同类型，灵感也许会来哦！',
      '准备好，我们就出发啦！',
      '点击卡片查看介绍，看看哪款更合你心意～',
      '喜欢动作还是解谜？告诉我，我来推荐！',
      '不确定？先随便玩一局试试水！',
      '挑你最有感觉的那个，马上开始～',
      '我在一旁为你加油！',
    ],
  },
  config: {
    name: '配置页默认',
    messages: [
      '让我想想怎么配置最好…',
      '调整一下参数，效果会更棒～',
      '试试不同设置，找到最合适的手感！',
      '小小修改，大大提升！',
      '我在认真思考优化方向～',
      '每改一个选项，游戏就会更贴合你！',
      '看不懂？把鼠标放上去看看提示！',
      '有疑问就问我，我是最懂你的助手～',
      '保存配置后，我们再来一次试跑！',
      '一步步调整，比比看差别～',
    ],
  },
  development: {
    name: '开发页默认',
    messages: [
      '准备好了！告诉我你的创意吧～',
      '我会把你的想法变成真正的游戏！',
      '一起敲下灵感的每一行代码～',
      '创作进行时，灵感别停！',
      '我们是最佳搭档！',
      '把需求说清楚，我就能更快实现！',
      '想试试新玩法？大胆提出，我来想办法～',
      '不会写代码也没关系，我帮你生成！',
      '多实验、多修改，游戏会越来越好玩！',
      '准备发布前，我们再好好打磨一下！',
    ],
  },
  play: {
    name: '游玩页默认',
    messages: [
      '游戏时间到！加油！',
      '戴好护目镜，弹幕要来啦～',
      '挑战开始！试试新策略！',
      '再来一局？我给你加油！',
      '保持专注，胜利就在前方！',
      '学会观察弹幕规律，躲避会更轻松！',
      '失败没关系，我们一起总结再出发！',
      '边玩边想：要不要改一改难度？',
      '玩腻了？换个关卡或主题试试！',
      '记得适时休息，护眼最重要～',
    ],
  },
};

/** 单击时对话 */
const CLICK_DIALOGUES: DialogueGroup = {
  name: '单击互动',
  messages: [
    '嘿嘿～你摸我的头啦！',
    '好舒服呀～再摸摸！',
    '你的手好温暖～',
    '摸头杀成功！我更喜欢你了～',
    '我会更认真帮你做游戏的！',
  ]
};

/** 用户输入时对话 */
const USER_TYPING_DIALOGUES: DialogueGroup = {
  name: '用户输入中',
  messages: [
    '我看到你在认真思考呢～',
    '慢慢来，好想法需要时间酝酿！',
    '你的创意一定很棒！',
    '每个字都可能是游戏的灵魂！',
    '如果需要提示就告诉我！',
  ]
};

/** 用户发送消息后思考对话 */
const USER_SENT_DIALOGUES: DialogueGroup = {
  name: '收到消息思考',
  messages: [
    '哇！这个想法很有趣呢！',
    '让我好好想想怎么实现～',
    '你的创意让我眼前一亮！',
    '我已经开始在脑海里构建游戏了！',
    '让我分析一下最佳的实现方案～',
  ]
};

/** 对话中间过程对话 */
const DIALOG_PROGRESS_DIALOGUES: DialogueGroup = {
  name: '对话处理中',
  messages: [
    '正在调用我的游戏开发魔法～',
    '让我施展一些编程咒语！',
    '游戏引擎正在苏醒中…',
    '我在和代码精灵们商量呢！',
    '你的游戏正在慢慢成形～',
  ]
};

/** 游戏生成完成对话 */
const GAME_GENERATED_DIALOGUES: DialogueGroup = {
  name: '游戏生成完成',
  messages: [
    '太棒了！你的游戏诞生啦！',
    '成功！你的创意变成现实了！',
    '游戏制作完成！快来体验吧！',
    '我为你的创造力感到骄傲！',
    '你的游戏开发技能又提升了！',
  ]
};

/** 游戏重启对话 */
const GAME_RESTART_DIALOGUES: DialogueGroup = {
  name: '游戏重启',
  messages: [
    '好的！让我们重新开始！',
    '重启中～给游戏一个新的开始！',
    '马上为你刷新～',
    '重新来过，这次更熟练！',
    '准备好，再次挑战！',
  ]
};

/** 拖动状态对话 */
const DRAGGING_DIALOGUES: DialogueGroup = {
  name: '被拖动中',
  messages: [
    '哇～我在飞！',
    '带我去哪里呀？',
    '飞行模式启动！',
    '这样移动好有趣！',
    '我会乖乖跟着你～',
  ]
};

/** 拖动完成对话 */
const DRAGGED_DIALOGUES: DialogueGroup = {
  name: '拖动完成',
  messages: [
    '哇！安全着陆！',
    '这个位置我很满意！',
    '新的视角，新的灵感！',
    '这里看起来很适合工作！',
    '感谢你的贴心安排！',
  ]
};

/** 快速位移对话 */
const QUICK_MOVE_DIALOGUES: DialogueGroup = {
  name: '快速位移',
  messages: [
    '瞬间移动！我来啦！',
    '哇！传送成功！',
    '瞬移技能发动！',
    '我已经到达新位置了！',
    '传送门关闭！任务完成！',
  ]
};

/** 聚焦移动对话 */
const FOCUS_MOVE_DIALOGUES: DialogueGroup = {
  name: '聚焦移动',
  messages: [
    '我感受到了你的召唤！',
    '马上到你身边！',
    '聚焦模式启动！',
    '焦点锁定！我在这里！',
    '需要帮忙点什么吗？',
  ]
};

/** 睡觉状态对话 */
const SLEEPING_DIALOGUES: DialogueGroup = {
  name: '睡觉状态',
  messages: [
    'Zzz…好困呀…',
    '让我小憩一会儿…',
    '呼呼…做个好梦…',
    '睡一觉充充电…',
    '有需要就叫醒我哦～',
  ]
};

/** 开始/重启（gameStart） */
const GAME_START_DIALOGUES: DialogueGroup = {
  name: '游戏开始',
  messages: [
    '出发！新的一局开始啦！',
    '准备就绪～3，2，1！',
    '加油，我会在旁边支援你！',
    '注意节奏，稳住就能赢～',
    '玩之前先深呼吸一下～',
  ]
};

/** 游玩中（gamePlaying） */
const GAME_PLAYING_DIALOGUES: DialogueGroup = {
  name: '游戏进行中',
  messages: [
    '保持专注，节奏很重要！',
    '记得观察弹幕的规律哦～',
    '发现难点就记下来，等会儿我们来调整！',
    '别急，慢慢来，稳稳地赢～',
    '我在这儿给你打气！',
  ]
};

/** 死亡（gameDeath） */
const GAME_DEATH_DIALOGUES: DialogueGroup = {
  name: '游戏死亡',
  messages: [
    '没关系，我们再试一次！',
    '总结一下刚刚的失误，下次更棒！',
    '换个战术可能会更好哦～',
    '再来一局，我相信你可以！',
    '失败是成功的伙伴！',
  ]
};

/** 胜利（gameVictory） */
const GAME_VICTORY_DIALOGUES: DialogueGroup = {
  name: '游戏胜利',
  messages: [
    '太棒了！胜利属于你！',
    '完美操作，精彩！',
    '庆祝一下吧，来个胜利pose！',
    '你越来越厉害了！',
    '要不要挑战更高难度？',
  ]
};

// ========== 状态对话映射 ==========

/** 所有状态的对话映射 */
export const STATE_DIALOGUES: StateDialogues = {
  // default 状态改为按场景处理，不在此放固定内容
  click: CLICK_DIALOGUES,
  userTyping: USER_TYPING_DIALOGUES,
  userSent: USER_SENT_DIALOGUES,
  dialogProgress: DIALOG_PROGRESS_DIALOGUES,
  gameGenerated: GAME_GENERATED_DIALOGUES,
  gameStart: GAME_START_DIALOGUES,
  gameRestart: GAME_RESTART_DIALOGUES,
  gamePlaying: GAME_PLAYING_DIALOGUES,
  gameDeath: GAME_DEATH_DIALOGUES,
  gameVictory: GAME_VICTORY_DIALOGUES,
  dragging: DRAGGING_DIALOGUES,
  dragged: DRAGGED_DIALOGUES,
  quickMove: QUICK_MOVE_DIALOGUES,
  focusMove: FOCUS_MOVE_DIALOGUES,
  sleeping: SLEEPING_DIALOGUES,
  moving: { name: '默认位移', messages: [
    '我跟上你的节奏～',
    '移动中…稍等我一下～',
    '换个位置也不错！',
    '我在这里也能帮到你～',
    '继续前进吧！',
  ] },
};

// ========== 工具函数 ==========

/**
 * 获取指定状态的随机对话
 * @param state 动画状态
 * @returns 随机对话内容
 */
export function getRandomDialogue(state: MascotAnimationState, options?: { scene?: MascotScene }): string {
  // default 状态使用按场景的默认对话
  if (state === 'default') {
    const scene = options?.scene || 'home';
    const group = DEFAULT_SCENE_DIALOGUES[scene] || DEFAULT_SCENE_DIALOGUES.home;
    const idx = Math.floor(Math.random() * group.messages.length);
    return group.messages[idx];
  }

  const dialogueGroup = STATE_DIALOGUES[state];
  if (!dialogueGroup || dialogueGroup.messages.length === 0) {
    // 没有该状态分组时，回退到首页默认分组
    const group = DEFAULT_SCENE_DIALOGUES.home;
    const idx = Math.floor(Math.random() * group.messages.length);
    return group.messages[idx];
  }
  const randomIndex = Math.floor(Math.random() * dialogueGroup.messages.length);
  return dialogueGroup.messages[randomIndex];
}

/** 获取某个页面场景的初始欢迎语（随机） */
export function getInitialSceneDialogue(scene: MascotScene): string {
  const group = DEFAULT_SCENE_DIALOGUES[scene] || DEFAULT_SCENE_DIALOGUES.home;
  const idx = Math.floor(Math.random() * group.messages.length);
  return group.messages[idx];
}

/**
 * 获取所有可用的对话分组
 * @returns 对话分组列表
 */
export function getAllDialogueGroups(): DialogueGroup[] {
  return [
    ...Object.values(DEFAULT_SCENE_DIALOGUES),
    ...Object.values(STATE_DIALOGUES),
  ];
}

/**
 * 获取指定状态的所有对话
 * @param state 动画状态
 * @returns 对话分组，如果不存在则返回默认分组
 */
export function getDialogueGroup(state: MascotAnimationState): DialogueGroup {
  return STATE_DIALOGUES[state] || DEFAULT_SCENE_DIALOGUES.home;
}
