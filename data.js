/* 三国小英雄 · 题库
 * 故事顺序：按凯叔《三国演义》第一辑《群雄逐鹿》的时间线，从桃园结义到官渡之战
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
  subtitle: '闯十关 · 答对题 · 收英雄卡',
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
          play: { start: 8, change: 5, object: '🌳', unit: '棵', action: '种树', task: '已有 8 棵树，再种 5 棵吧！' },
          prompt: '桃园里原来有 8 棵桃树，大家又种了 5 棵。现在一共有多少棵桃树？',
          hint: '先凑十：8 + 2 = 10，再加 3。',
          options: ['12 棵', '13 棵', '14 棵'],
          answer: '13 棵'
        },
        {
          id: 'ch1-q2', subject: 'math', type: 'choice',
          play: { start: 15, change: -6, object: '🍑', unit: '个', action: '送桃', task: '有 15 个桃子，送给邻居 6 个吧！' },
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
      title: '怒鞭督邮',
      emoji: '📜',
      story: '刘备当了一个小官。有个叫督邮的坏官来检查，想向刘备要钱，刘备没有钱给他。张飞气坏了，把督邮拉出来，绑在马桩上，用柳条狠狠打了一顿。刘备干脆辞了官，带着兄弟们走了。',
      card: {
        emoji: '📜',
        name: '怒鞭督邮',
        desc: '张飞把贪财的督邮绑起来打了一顿，刘备辞官而去。'
      },
      questions: [
        {
          id: 'ch2-q1', subject: 'math', type: 'choice',
          prompt: '督邮带了 9 个随从，刘备这边有 3 个人。督邮的随从比刘备的人多几个？',
          hint: '求多几个，用减法：9 - 3。',
          options: ['5 个', '6 个', '7 个'],
          answer: '6 个'
        },
        {
          id: 'ch2-q2', subject: 'math', type: 'choice',
          play: { start: 12, change: 5, object: '📦', unit: '个', action: '装车', task: '要出发啦！车上有 12 个包裹，再装 5 个。' },
          prompt: '马车上有 12 个包袱，又放上 5 个，一共有多少个？',
          options: ['16 个', '17 个', '18 个'],
          answer: '17 个'
        },
        {
          id: 'ch2-q3', subject: 'math', type: 'choice',
          prompt: '7 + 8 = ?',
          hint: '7 + 3 = 10，10 + 5 = 15。',
          options: ['14', '15', '16'],
          answer: '15'
        },
        {
          id: 'ch2-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：dū yóu',
          options: ['督邮', '督由', '都邮'],
          answer: '督邮'
        },
        {
          id: 'ch2-q5', subject: 'chinese', type: 'choice',
          prompt: '填上合适的量词：一（ ）马桩',
          hint: '细长的东西用“根”。',
          options: ['根', '只', '张'],
          answer: '根'
        },
        {
          id: 'ch2-q6', subject: 'chinese', type: 'choice',
          prompt: '“坏”的反义词是？',
          options: ['好', '气', '打'],
          answer: '好'
        },
        {
          id: 'ch2-q7', subject: 'english', type: 'spell',
          prompt: '拼出“马”的英文单词',
          meaning: '马', emoji: '🐴',
          word: 'horse', answer: 'horse',
          speak: 'horse'
        },
        {
          id: 'ch2-q8', subject: 'english', type: 'choice',
          prompt: 'The officer wants ____.（督邮想要钱）',
          speak: 'The officer wants money.',
          options: ['money', 'milk', 'monkey'],
          answer: 'money'
        }
      ]
    },
    {
      id: 'ch3',
      title: '孟德献刀',
      emoji: '🗡️',
      story: '董卓很凶，控制了朝廷。曹操想除掉他，就借来一把宝刀，假装要给董卓看刀。董卓刚转过身，曹操正要动手，董卓从镜子里看见了！曹操赶紧说：“我是来献刀的。”然后骑上马飞快地逃走了。',
      card: {
        emoji: '🗡️',
        name: '孟德献刀',
        desc: '曹操借献刀之名去刺杀董卓，失败后机智脱身。'
      },
      questions: [
        {
          id: 'ch3-q1', subject: 'math', type: 'choice',
          play: { start: 6, change: 4, object: '💎', unit: '颗', action: '镶上', task: '刀鞘上有 6 颗宝石，给刀柄镶上 4 颗吧！' },
          prompt: '宝刀的刀鞘上有 6 颗宝石，刀柄上有 4 颗，一共有多少颗？',
          options: ['9 颗', '10 颗', '11 颗'],
          answer: '10 颗'
        },
        {
          id: 'ch3-q2', subject: 'math', type: 'choice',
          prompt: '董卓的卫兵有 15 人，追曹操时跑散了 8 人，还剩几人？',
          hint: '15 - 5 = 10，再减 3。',
          options: ['6 人', '7 人', '8 人'],
          answer: '7 人'
        },
        {
          id: 'ch3-q3', subject: 'math', type: 'choice',
          prompt: '曹操骑马先跑了 4 里，又跑了 8 里，一共跑了多少里？',
          options: ['11 里', '12 里', '13 里'],
          answer: '12 里'
        },
        {
          id: 'ch3-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：bǎo dāo',
          options: ['宝刀', '保刀', '宝到'],
          answer: '宝刀'
        },
        {
          id: 'ch3-q5', subject: 'chinese', type: 'choice',
          prompt: '填上合适的量词：一（ ）宝刀',
          options: ['把', '只', '条'],
          answer: '把'
        },
        {
          id: 'ch3-q6', subject: 'chinese', type: 'choice',
          prompt: '“快”的反义词是？',
          options: ['慢', '飞', '跑'],
          answer: '慢'
        },
        {
          id: 'ch3-q7', subject: 'english', type: 'spell',
          prompt: '拼出“跑”的英文单词',
          meaning: '跑', emoji: '🏃',
          word: 'run', answer: 'run',
          speak: 'run'
        },
        {
          id: 'ch3-q8', subject: 'english', type: 'choice',
          prompt: 'Cao Cao has a ____. It is fast.（曹操有一匹马，它跑得很快）',
          speak: 'Cao Cao has a horse. It is fast.',
          options: ['horse', 'house', 'mouse'],
          answer: 'horse'
        }
      ]
    },
    {
      id: 'ch4',
      title: '温酒斩华雄',
      emoji: '🍶',
      story: '董卓的大将华雄非常厉害，一连打败了好几员大将，大家都很害怕。关羽站出来说：“让我去！”曹操给他倒了一杯热酒。关羽说：“等我回来再喝。”不一会儿，关羽就提着华雄回来了，那杯酒还是温的！',
      card: {
        emoji: '🍶',
        name: '温酒斩华雄',
        desc: '酒还没凉，关羽就打败了华雄回来了。'
      },
      questions: [
        {
          id: 'ch4-q1', subject: 'math', type: 'choice',
          play: { start: 4, change: 5, object: '🐴', unit: '匹', action: '牵马', task: '马厩里有 4 匹马，再牵来 5 匹吧！' },
          prompt: '马厩里有 4 匹马，又牵来 5 匹，一共几匹？',
          options: ['8 匹', '9 匹', '10 匹'],
          answer: '9 匹'
        },
        {
          id: 'ch4-q2', subject: 'math', type: 'choice',
          prompt: '关羽出战是 9 时，过 1 小时回来。回来时是几时？',
          options: ['9 时', '10 时', '11 时'],
          answer: '10 时'
        },
        {
          id: 'ch4-q3', subject: 'math', type: 'choice',
          prompt: '16 - 9 = ?',
          hint: '16 - 6 = 10，再减 3。',
          options: ['6', '7', '8'],
          answer: '7'
        },
        {
          id: 'ch4-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：wēn jiǔ',
          options: ['温酒', '温九', '文酒'],
          answer: '温酒'
        },
        {
          id: 'ch4-q5', subject: 'chinese', type: 'choice',
          prompt: '填上合适的量词：一（ ）酒',
          options: ['杯', '只', '条'],
          answer: '杯'
        },
        {
          id: 'ch4-q6', subject: 'chinese', type: 'choice',
          prompt: '“热”的反义词是？',
          options: ['冷', '甜', '高'],
          answer: '冷'
        },
        {
          id: 'ch4-q7', subject: 'english', type: 'spell',
          prompt: '拼出“热的”的英文单词',
          meaning: '热的', emoji: '🔥',
          word: 'hot', answer: 'hot',
          speak: 'hot'
        },
        {
          id: 'ch4-q8', subject: 'english', type: 'choice',
          prompt: 'Guan Yu is very ____.（关羽非常快）',
          speak: 'Guan Yu is very fast.',
          options: ['fast', 'slow', 'tall'],
          answer: 'fast'
        }
      ]
    },
    {
      id: 'ch5',
      title: '三英战吕布',
      emoji: '⚔️',
      story: '董卓的大将吕布是天下第一勇将，骑着赤兔马，拿着方天画戟，没人打得过他。虎牢关前，张飞先冲上去，关羽、刘备也一起上阵，三兄弟围着吕布打得难解难分。吕布打不过三个人，只好骑马退走了。',
      card: {
        emoji: '⚔️',
        name: '三英战吕布',
        desc: '刘备、关羽、张飞三兄弟在虎牢关大战吕布。'
      },
      questions: [
        {
          id: 'ch5-q1', subject: 'math', type: 'choice',
          play: { start: 15, change: -7, object: '🚩', unit: '面', action: '收旗', task: '起大风啦！虎牢关有 15 面旗，快收起 7 面。' },
          prompt: '虎牢关上有 15 面旗，被风吹倒了 7 面，还剩几面？',
          options: ['7 面', '8 面', '9 面'],
          answer: '8 面'
        },
        {
          id: 'ch5-q2', subject: 'math', type: 'choice',
          prompt: '三兄弟有 3 人，吕布只有 1 人。三兄弟比吕布多几人？',
          options: ['1 人', '2 人', '3 人'],
          answer: '2 人'
        },
        {
          id: 'ch5-q3', subject: 'math', type: 'choice',
          prompt: '8 + 6 = ?',
          hint: '8 + 2 = 10，10 + 4 = 14。',
          options: ['13', '14', '15'],
          answer: '14'
        },
        {
          id: 'ch5-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：lǚ bù',
          options: ['吕布', '吕步', '旅布'],
          answer: '吕布'
        },
        {
          id: 'ch5-q5', subject: 'chinese', type: 'choice',
          prompt: '填上合适的量词：一（ ）马',
          options: ['匹', '只', '条'],
          answer: '匹'
        },
        {
          id: 'ch5-q6', subject: 'chinese', type: 'choice',
          prompt: '“三”字一共有几笔？',
          options: ['2 笔', '3 笔', '4 笔'],
          answer: '3 笔'
        },
        {
          id: 'ch5-q7', subject: 'english', type: 'spell',
          prompt: '拼出“大的”的英文单词',
          meaning: '大的', emoji: '🐘',
          word: 'big', answer: 'big',
          speak: 'big'
        },
        {
          id: 'ch5-q8', subject: 'english', type: 'choice',
          prompt: 'Lü Bu is very ____.（吕布非常高）',
          speak: 'Lü Bu is very tall.',
          options: ['tall', 'small', 'slow'],
          answer: 'tall'
        }
      ]
    },
    {
      id: 'ch6',
      title: '连环计',
      emoji: '🌸',
      story: '王允想除掉董卓，可董卓有吕布保护。王允发现董卓和吕布都喜欢美丽的貂蝉，就想出一条连环计。他先把貂蝉许给吕布，又把她送给董卓。吕布气坏了，最后和王允一起除掉了董卓。',
      card: {
        emoji: '🌸',
        name: '连环计',
        desc: '王允用连环计离间董卓和吕布，除掉了董卓。'
      },
      questions: [
        {
          id: 'ch6-q1', subject: 'math', type: 'choice',
          play: { start: 9, change: 6, object: '🌸', unit: '朵', action: '开花', task: '花园里开了 9 朵花，让它再开 6 朵吧！' },
          prompt: '王允的花园里有 9 朵牡丹，又开了 6 朵，一共有多少朵？',
          options: ['14 朵', '15 朵', '16 朵'],
          answer: '15 朵'
        },
        {
          id: 'ch6-q2', subject: 'math', type: 'choice',
          prompt: '20 - 7 = ?',
          hint: '20 - 10 = 10，再加 3。',
          options: ['12', '13', '14'],
          answer: '13'
        },
        {
          id: 'ch6-q3', subject: 'math', type: 'choice',
          prompt: '吕布有 10 个士兵，董卓有 8 个士兵，一共有几个士兵？',
          options: ['17 个', '18 个', '19 个'],
          answer: '18 个'
        },
        {
          id: 'ch6-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：diāo chán',
          options: ['貂蝉', '刁蝉', '雕蝉'],
          answer: '貂蝉'
        },
        {
          id: 'ch6-q5', subject: 'chinese', type: 'choice',
          prompt: '填上合适的量词：一（ ）花',
          options: ['朵', '只', '条'],
          answer: '朵'
        },
        {
          id: 'ch6-q6', subject: 'chinese', type: 'choice',
          prompt: '“美”的反义词是？',
          options: ['丑', '好', '大'],
          answer: '丑'
        },
        {
          id: 'ch6-q7', subject: 'english', type: 'spell',
          prompt: '拼出“花”的英文单词',
          meaning: '花', emoji: '🌸',
          word: 'flower', answer: 'flower',
          speak: 'flower'
        },
        {
          id: 'ch6-q8', subject: 'english', type: 'choice',
          prompt: 'Diaochan is very ____.（貂蝉非常美）',
          speak: 'Diaochan is very beautiful.',
          options: ['beautiful', 'ugly', 'hungry'],
          answer: 'beautiful'
        }
      ]
    },
    {
      id: 'ch7',
      title: '煮酒论英雄',
      emoji: '🫖',
      story: '刘备暂时住在曹操那里，每天在园子里种菜。一天，曹操请刘备喝酒，问：“天下谁是英雄？”刘备说了好几个人，曹操都摇头。最后曹操指着刘备说：“天下英雄，只有你和我！”刘备吓了一跳，筷子都掉了。正好天上打雷，刘备就说：“是雷声吓到我了。”',
      card: {
        emoji: '🫖',
        name: '煮酒论英雄',
        desc: '曹操说天下英雄只有他和刘备，刘备借雷声掩饰了惊慌。'
      },
      questions: [
        {
          id: 'ch7-q1', subject: 'math', type: 'choice',
          play: { start: 12, change: -5, object: '🫐', unit: '颗', action: '分梅', task: '盘里有 12 颗梅子，给刘备分 5 颗吧！' },
          prompt: '盘里有 12 颗梅子，给刘备分了 5 颗，还剩几颗？',
          options: ['6 颗', '7 颗', '8 颗'],
          answer: '7 颗'
        },
        {
          id: 'ch7-q2', subject: 'math', type: 'choice',
          prompt: '园子里有 8 棵青菜，刘备又种了 9 棵，一共有多少棵？',
          hint: '8 + 2 = 10，10 + 7 = 17。',
          options: ['16 棵', '17 棵', '18 棵'],
          answer: '17 棵'
        },
        {
          id: 'ch7-q3', subject: 'math', type: 'choice',
          prompt: '9 + 6 = ?',
          options: ['14', '15', '16'],
          answer: '15'
        },
        {
          id: 'ch7-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：yīng xióng',
          options: ['英雄', '英熊', '因雄'],
          answer: '英雄'
        },
        {
          id: 'ch7-q5', subject: 'chinese', type: 'choice',
          prompt: '填上合适的量词：一（ ）筷子',
          options: ['双', '只', '条'],
          answer: '双'
        },
        {
          id: 'ch7-q6', subject: 'chinese', type: 'choice',
          prompt: '“雷”字可以和哪个字组成词语？',
          options: ['雷雨', '雷花', '雷书'],
          answer: '雷雨'
        },
        {
          id: 'ch7-q7', subject: 'english', type: 'spell',
          prompt: '拼出“雨”的英文单词',
          meaning: '雨', emoji: '🌧️',
          word: 'rain', answer: 'rain',
          speak: 'rain'
        },
        {
          id: 'ch7-q8', subject: 'english', type: 'choice',
          prompt: '— ____ is the hero? — You and me.',
          speak: 'Who is the hero? You and me.',
          options: ['Who', 'What', 'Where'],
          answer: 'Who'
        }
      ]
    },
    {
      id: 'ch8',
      title: '白马坡',
      emoji: '🏹',
      story: '袁绍派大将颜良进攻白马，曹军打不过他。曹操请关羽出马。关羽骑上赤兔马，冲进敌阵，颜良还没反应过来，就被关羽打败了。曹操高兴极了，更加佩服关羽。',
      card: {
        emoji: '🏹',
        name: '白马坡',
        desc: '关羽骑着赤兔马冲进敌阵，打败了大将颜良。'
      },
      questions: [
        {
          id: 'ch8-q1', subject: 'math', type: 'choice',
          play: { start: 13, change: 6, object: '⛺', unit: '顶', action: '搭帐篷', task: '白马坡上有 13 顶帐篷，再搭 6 顶吧！' },
          prompt: '白马坡有 13 顶帐篷，又搭了 6 顶，一共有多少顶？',
          hint: '13 + 6，先算 3 + 6 = 9。',
          options: ['18 顶', '19 顶', '20 顶'],
          answer: '19 顶'
        },
        {
          id: 'ch8-q2', subject: 'math', type: 'choice',
          prompt: '颜良的军队有 18 面旗，被冲倒了 9 面，还剩几面？',
          options: ['8 面', '9 面', '10 面'],
          answer: '9 面'
        },
        {
          id: 'ch8-q3', subject: 'math', type: 'choice',
          prompt: '20 - 6 = ?',
          options: ['13', '14', '15'],
          answer: '14'
        },
        {
          id: 'ch8-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：bái mǎ',
          options: ['白马', '百马', '白码'],
          answer: '白马'
        },
        {
          id: 'ch8-q5', subject: 'chinese', type: 'choice',
          prompt: '“坡”字的偏旁是？',
          options: ['土', '木', '水'],
          answer: '土'
        },
        {
          id: 'ch8-q6', subject: 'chinese', type: 'choice',
          prompt: '“高兴”的反义词是？',
          options: ['难过', '快乐', '开心'],
          answer: '难过'
        },
        {
          id: 'ch8-q7', subject: 'english', type: 'spell',
          prompt: '拼出“白色的”的英文单词',
          meaning: '白色的', emoji: '🏳️',
          word: 'white', answer: 'white',
          speak: 'white'
        },
        {
          id: 'ch8-q8', subject: 'english', type: 'choice',
          prompt: 'The horse is ____.（这匹马是红色的）',
          speak: 'The horse is red.',
          options: ['red', 'blue', 'green'],
          answer: 'red'
        }
      ]
    },
    {
      id: 'ch9',
      title: '千里走单骑',
      emoji: '🐎',
      story: '关羽听说刘备在袁绍那里，就决定去找大哥。曹操送给他很多金银和官印，他一样都没带走，只骑上赤兔马出发了。一路上，他闯过了五道关口，终于和大哥刘备、三弟张飞重新团聚。',
      card: {
        emoji: '🐎',
        name: '千里走单骑',
        desc: '关羽不要金银，骑上赤兔马，闯过五关回到兄弟身边。'
      },
      questions: [
        {
          id: 'ch9-q1', subject: 'math', type: 'choice',
          play: { start: 5, change: -3, object: '🏯', unit: '道', action: '过关', task: '前面有 5 道关口，陪关羽闯过 3 道吧！' },
          prompt: '关羽一共要闯 5 道关口，已经过了 3 道，还有几道？',
          options: ['1 道', '2 道', '3 道'],
          answer: '2 道'
        },
        {
          id: 'ch9-q2', subject: 'math', type: 'choice',
          prompt: '关羽骑马先走了 9 里，又走了 8 里，一共走了多少里？',
          hint: '9 + 1 = 10，10 + 7 = 17。',
          options: ['16 里', '17 里', '18 里'],
          answer: '17 里'
        },
        {
          id: 'ch9-q3', subject: 'math', type: 'choice',
          prompt: '15 - 8 = ?',
          hint: '15 - 5 = 10，再减 3。',
          options: ['6', '7', '8'],
          answer: '7'
        },
        {
          id: 'ch9-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：guān kǒu',
          options: ['关口', '关扣', '观口'],
          answer: '关口'
        },
        {
          id: 'ch9-q5', subject: 'chinese', type: 'choice',
          prompt: '填上合适的量词：一（ ）关口',
          options: ['道', '只', '朵'],
          answer: '道'
        },
        {
          id: 'ch9-q6', subject: 'chinese', type: 'choice',
          prompt: '“来”的反义词是？',
          options: ['去', '走', '回'],
          answer: '去'
        },
        {
          id: 'ch9-q7', subject: 'english', type: 'spell',
          prompt: '拼出“五”的英文单词',
          meaning: '五', emoji: '✋',
          word: 'five', answer: 'five',
          speak: 'five'
        },
        {
          id: 'ch9-q8', subject: 'english', type: 'choice',
          prompt: 'The horse can ____.（这匹马会跑）',
          speak: 'The horse can run.',
          options: ['run', 'sleep', 'eat'],
          answer: 'run'
        }
      ]
    },
    {
      id: 'ch10',
      title: '官渡之战',
      emoji: '🔥',
      story: '袁绍带着十万大军，曹操的兵少得多，粮食也快吃完了。这时袁绍的谋士许攸来投奔曹操，告诉他袁绍的粮食都放在乌巢。曹操亲自带兵，连夜赶到乌巢，一把火烧光了袁绍的粮草。袁绍的军队大乱，曹操以少胜多，赢得了官渡之战。',
      card: {
        emoji: '🔥',
        name: '官渡之战',
        desc: '曹操火烧乌巢，以少胜多，打败了袁绍的大军。'
      },
      questions: [
        {
          id: 'ch10-q1', subject: 'math', type: 'choice',
          play: { start: 16, change: -9, object: '🌾', unit: '捆', action: '运粮', task: '粮仓里有 16 捆稻谷，帮忙运走 9 捆吧！' },
          prompt: '粮仓有 16 捆稻谷，运走 9 捆，还剩几捆？',
          hint: '16 - 6 = 10，再减 3。',
          options: ['6 捆', '7 捆', '8 捆'],
          answer: '7 捆'
        },
        {
          id: 'ch10-q2', subject: 'math', type: 'choice',
          prompt: '曹操连夜赶路，第一天走了 7 里，第二天走了 6 里，一共走了多少里？',
          hint: '7 + 3 = 10，10 + 3 = 13。',
          options: ['12 里', '13 里', '14 里'],
          answer: '13 里'
        },
        {
          id: 'ch10-q3', subject: 'math', type: 'choice',
          prompt: '9 + 9 = ?',
          hint: '9 + 1 = 10，再加 8。',
          options: ['17', '18', '19'],
          answer: '18'
        },
        {
          id: 'ch10-q4', subject: 'chinese', type: 'choice',
          prompt: '看拼音，选出正确的词语：wū cháo',
          options: ['乌巢', '鸟巢', '乌朝'],
          answer: '乌巢'
        },
        {
          id: 'ch10-q5', subject: 'chinese', type: 'choice',
          prompt: '填上合适的量词：一（ ）粮仓',
          options: ['座', '只', '条'],
          answer: '座'
        },
        {
          id: 'ch10-q6', subject: 'chinese', type: 'choice',
          prompt: '“少”的反义词是？',
          options: ['多', '小', '大'],
          answer: '多'
        },
        {
          id: 'ch10-q7', subject: 'english', type: 'spell',
          prompt: '拼出“食物”的英文单词',
          meaning: '食物', emoji: '🍚',
          word: 'food', answer: 'food',
          speak: 'food'
        },
        {
          id: 'ch10-q8', subject: 'english', type: 'choice',
          prompt: 'Cao Cao is ____.（曹操很高兴）',
          speak: 'Cao Cao is happy.',
          options: ['happy', 'sad', 'hungry'],
          answer: 'happy'
        }
      ]
    }
  ]
};
