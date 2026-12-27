/* 三国小英雄 · 题库
 * 英语难度：剑桥少儿英语一级（Starters / Pre-A1）
 * 数学：小学一年级（20 以内加减）
 * 语文：小学一年级上册
 *
 * 题目字段：
 *   id        唯一编号
 *   subject   math | chinese | english
 *   type      choice | spell
 *   prompt    题干
 *   hint      提示（可选）
 *   speak     朗读文本（可选，英语题会显示小喇叭）
 *   options   choice 题的选项数组
 *   answer    choice 题的正确选项原文；spell 题为要拼的单词
 *   word      同 answer（spell 题）
 *   meaning   spell 题的中文意思
 *   emoji     spell 题的图案
 */
window.SANGUO_DATA = {
  title: '三国小英雄',
  subtitle: '闯五关 · 答对题 · 收英雄卡',
  chapters: [
    {
      id: 'ch1',
      title: '桃园结义',
      emoji: '🍑',
      story: '很久很久以前，在一个开满桃花的园子里，刘备、关羽、张飞三个人结成了好兄弟。他们对着桃花发誓：要互相帮助，永远不分开。',
      card: {
        emoji: '🍑',
        name: '桃园结义',
        desc: '刘备、关羽、张飞在桃花树下结为兄弟。'
      },
      questions: [
        {
          id: 'ch1-q1', subject: 'math', type: 'choice',
          prompt: '桃园里原来有 8 棵桃树，大家又种了 5 棵。现在一共有多少棵桃树？',
          hint: '先凑十：8 + 2 = 10，再加 3。',
          options: ['12 棵', '13 棵', '14 棵'],
          answer: '13 棵'
        },
        {
          id: 'ch1-q2', subject: 'math', type: 'choice',
          prompt: '三兄弟摘了 15 个桃子，送给邻居 6 个，还剩几个？',
          hint: '15 - 5 = 10，再减 1。',
          options: ['8 个', '9 个', '10 个'],
          answer: '9 个'
        },
        {
          id: 'ch1-q3', subject: 'math', type: 'choice',
          prompt: '9 + 4 = ?',
          hint: '从 9 往后数 4 个：10、11、12、13。',
          options: ['12', '13', '14'],
          answer: '13'
        },
        {
          id: 'ch1-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：táo huā',
          options: ['桃花', '逃花', '跳花'],
          answer: '桃花'
        },
        {
          id: 'ch1-q5', subject: 'chinese', type: 'choice',
          prompt: '填上合适的量词：一（ ）桃树',
          hint: '树要用“棵”。',
          options: ['棵', '只', '条'],
          answer: '棵'
        },
        {
          id: 'ch1-q6', subject: 'chinese', type: 'choice',
          prompt: '“大”的反义词是？',
          options: ['小', '多', '高'],
          answer: '小'
        },
        {
          id: 'ch1-q7', subject: 'english', type: 'spell',
          prompt: '拼出“朋友”的英文单词',
          meaning: '朋友', emoji: '👫',
          word: 'friend', answer: 'friend',
          speak: 'friend'
        },
        {
          id: 'ch1-q8', subject: 'english', type: 'choice',
          prompt: 'Three ____ are in the garden.（三个朋友在园子里）',
          hint: '三个，要用复数 friends。',
          speak: 'Three friends are in the garden.',
          options: ['friends', 'friend', 'friendly'],
          answer: 'friends'
        }
      ]
    },
    {
      id: 'ch2',
      title: '三顾茅庐',
      emoji: '🏠',
      story: '刘备听说诸葛亮非常聪明，就想请他出山帮忙。第一次去，诸葛亮不在家；第二次去，又没见到；第三次去，诸葛亮终于被刘备的诚意打动了。',
      card: {
        emoji: '🪶',
        name: '三顾茅庐',
        desc: '刘备三次去请诸葛亮，终于请到了他。'
      },
      questions: [
        {
          id: 'ch2-q1', subject: 'math', type: 'choice',
          prompt: '诸葛亮家的母鸡下了 12 个蛋，他送给刘备 5 个，还剩几个？',
          options: ['6 个', '7 个', '8 个'],
          answer: '7 个'
        },
        {
          id: 'ch2-q2', subject: 'math', type: 'choice',
          prompt: '6 + 7 = ?',
          hint: '6 + 4 = 10，10 + 3 = 13。',
          options: ['12', '13', '14'],
          answer: '13'
        },
        {
          id: 'ch2-q3', subject: 'math', type: 'choice',
          prompt: '刘备第三次去茅庐是早上 8 时，走了 2 小时才到。他到的时候是几时？',
          hint: '8 时再过 2 小时。',
          options: ['9 时', '10 时', '11 时'],
          answer: '10 时'
        },
        {
          id: 'ch2-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：máo lú',
          options: ['茅庐', '毛驴', '矛路'],
          answer: '茅庐'
        },
        {
          id: 'ch2-q5', subject: 'chinese', type: 'choice',
          prompt: '下面哪个词语里有“亮”字？',
          options: ['明亮', '力量', '凉快'],
          answer: '明亮'
        },
        {
          id: 'ch2-q6', subject: 'chinese', type: 'choice',
          prompt: '古诗《咏鹅》填空：白毛浮（ ）水，红掌拨清波。',
          options: ['绿', '红', '清'],
          answer: '绿'
        },
        {
          id: 'ch2-q7', subject: 'english', type: 'spell',
          prompt: '拼出“房子”的英文单词',
          meaning: '房子', emoji: '🏠',
          word: 'house', answer: 'house',
          speak: 'house'
        },
        {
          id: 'ch2-q8', subject: 'english', type: 'choice',
          prompt: '诸葛亮见到刘备，笑着说：“____!”',
          speak: 'Hello!',
          options: ['Hello', 'Goodbye', 'Sorry'],
          answer: 'Hello'
        }
      ]
    },
    {
      id: 'ch3',
      title: '草船借箭',
      emoji: '🏹',
      story: '周瑜想考考诸葛亮，让他十天造出十万支箭。诸葛亮说：“三天就够了！”他做了许多草人放在船上，趁大雾天把船开到曹营前。曹军射出的箭，全都扎在了草人身上。',
      card: {
        emoji: '🏹',
        name: '草船借箭',
        desc: '诸葛亮用草人，在大雾天借到了十万支箭。'
      },
      questions: [
        {
          id: 'ch3-q1', subject: 'math', type: 'choice',
          prompt: '每条船上有 6 个草人，2 条船上一共有多少个草人？',
          options: ['10 个', '12 个', '14 个'],
          answer: '12 个'
        },
        {
          id: 'ch3-q2', subject: 'math', type: 'choice',
          prompt: '一条船借到 8 支箭，另一条船借到 9 支箭，一共借到多少支？',
          hint: '8 + 2 = 10，10 + 7 = 17。',
          options: ['16 支', '17 支', '18 支'],
          answer: '17 支'
        },
        {
          id: 'ch3-q3', subject: 'math', type: 'choice',
          prompt: '20 - 5 = ?',
          options: ['14', '15', '16'],
          answer: '15'
        },
        {
          id: 'ch3-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：jiè jiàn',
          options: ['借箭', '借见', '借件'],
          answer: '借箭'
        },
        {
          id: 'ch3-q5', subject: 'chinese', type: 'choice',
          prompt: '填上合适的量词：一（ ）船',
          options: ['条', '只', '张'],
          answer: '条'
        },
        {
          id: 'ch3-q6', subject: 'chinese', type: 'choice',
          prompt: '“多”的反义词是？',
          options: ['少', '大', '高'],
          answer: '少'
        },
        {
          id: 'ch3-q7', subject: 'english', type: 'spell',
          prompt: '拼出“船”的英文单词',
          meaning: '船', emoji: '⛵',
          word: 'boat', answer: 'boat',
          speak: 'boat'
        },
        {
          id: 'ch3-q8', subject: 'english', type: 'choice',
          prompt: '— How many boats? — ____ boats.',
          speak: 'How many boats? Two boats.',
          options: ['Two', 'Too', 'To'],
          answer: 'Two'
        }
      ]
    },
    {
      id: 'ch4',
      title: '赤壁之战',
      emoji: '🔥',
      story: '曹操的船都用铁链连在一起，看起来很威风。周瑜和黄盖决定用火攻。黄盖假装投降，带着装满柴草和油的船靠近曹营，点燃了大火。曹操的船连在一起跑不掉，打了大败仗。',
      card: {
        emoji: '🔥',
        name: '赤壁之战',
        desc: '黄盖用火攻，打败了曹操的大军。'
      },
      questions: [
        {
          id: 'ch4-q1', subject: 'math', type: 'choice',
          prompt: '曹营一共有 16 条船，烧着了 7 条，还有几条没烧着？',
          options: ['8 条', '9 条', '10 条'],
          answer: '9 条'
        },
        {
          id: 'ch4-q2', subject: 'math', type: 'choice',
          prompt: '9 + 9 = ?',
          hint: '9 + 1 = 10，再加 8。',
          options: ['17', '18', '19'],
          answer: '18'
        },
        {
          id: 'ch4-q3', subject: 'math', type: 'choice',
          prompt: '黄盖的船上有 12 捆柴草，又搬来 5 捆，一共有多少捆？',
          options: ['16 捆', '17 捆', '18 捆'],
          answer: '17 捆'
        },
        {
          id: 'ch4-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：chì bì',
          options: ['赤壁', '赤毕', '翅壁'],
          answer: '赤壁'
        },
        {
          id: 'ch4-q5', subject: 'chinese', type: 'choice',
          prompt: '“烧”字的偏旁是？',
          options: ['火', '木', '水'],
          answer: '火'
        },
        {
          id: 'ch4-q6', subject: 'chinese', type: 'choice',
          prompt: '《对韵歌》填空：云对（ ），雪对风。',
          options: ['雨', '花', '虫'],
          answer: '雨'
        },
        {
          id: 'ch4-q7', subject: 'english', type: 'spell',
          prompt: '拼出“火”的英文单词',
          meaning: '火', emoji: '🔥',
          word: 'fire', answer: 'fire',
          speak: 'fire'
        },
        {
          id: 'ch4-q8', subject: 'english', type: 'choice',
          prompt: 'The fire is ____.（火是红色的）',
          speak: 'The fire is red.',
          options: ['red', 'blue', 'green'],
          answer: 'red'
        }
      ]
    },
    {
      id: 'ch5',
      title: '空城计',
      emoji: '🎼',
      story: '城里没有兵，司马懿却带着大军来到城下。诸葛亮一点也不慌，他打开城门，自己坐在城楼上弹琴。司马懿想：“诸葛亮这么镇定，城里一定有埋伏！”于是下令退兵。',
      card: {
        emoji: '🎼',
        name: '空城计',
        desc: '诸葛亮在城楼上弹琴，用镇定吓退了司马懿。'
      },
      questions: [
        {
          id: 'ch5-q1', subject: 'math', type: 'choice',
          prompt: '城楼上原来有 5 个灯笼，又挂了 6 个，一共有多少个灯笼？',
          options: ['10 个', '11 个', '12 个'],
          answer: '11 个'
        },
        {
          id: 'ch5-q2', subject: 'math', type: 'choice',
          prompt: '20 - 8 = ?',
          hint: '20 - 10 = 10，再加 2。',
          options: ['11', '12', '13'],
          answer: '12'
        },
        {
          id: 'ch5-q3', subject: 'math', type: 'choice',
          prompt: '城楼上有 14 面旗子，被风吹倒了 6 面，还立着几面？',
          options: ['7 面', '8 面', '9 面'],
          answer: '8 面'
        },
        {
          id: 'ch5-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：kōng chéng',
          options: ['空城', '空成', '恐城'],
          answer: '空城'
        },
        {
          id: 'ch5-q5', subject: 'chinese', type: 'choice',
          prompt: '“开”的反义词是？',
          options: ['关', '门', '走'],
          answer: '关'
        },
        {
          id: 'ch5-q6', subject: 'chinese', type: 'choice',
          prompt: '填上合适的量词：一（ ）士兵',
          options: ['名', '头', '匹'],
          answer: '名'
        },
        {
          id: 'ch5-q7', subject: 'english', type: 'spell',
          prompt: '拼出“打开”的英文单词',
          meaning: '打开', emoji: '🚪',
          word: 'open', answer: 'open',
          speak: 'open'
        },
        {
          id: 'ch5-q8', subject: 'english', type: 'choice',
          prompt: 'Please ____ down.（请坐下）',
          speak: 'Please sit down.',
          options: ['sit', 'stand', 'run'],
          answer: 'sit'
        }
      ]
    }
  ]
};
