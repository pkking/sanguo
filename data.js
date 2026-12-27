/* 三国小英雄 · 一年级下册常见难度，英语 Starters / Pre-A1。
 * number: 数字字符串 answer + 单位 unit；pair: 按顺序填写两个空，answer 为数组。
 * choice: options 中单选；spell: 按字母拼 word。hint 仅在答错后出现。
 */
window.SANGUO_DATA = {
  "title": "三国小英雄",
  "subtitle": "闯十关 · 答对题 · 收英雄卡",
  "chapters": [
    {
      "id": "ch1",
      "title": "桃园结义",
      "emoji": "🍑",
      "story": "很久很久以前，在一个开满桃花的园子里，刘备、关羽、张飞三个人结成了好兄弟。他们对着桃花发誓：要互相帮助，永远不分开。",
      "card": {
        "emoji": "🍑",
        "name": "桃园结义",
        "desc": "刘备、关羽、张飞在桃花树下结为兄弟。"
      },
      "questions": [
        {
          "id": "ch1-q1",
          "subject": "math",
          "type": "number",
          "prompt": "桃园要种满 40 棵树，已经种了 32 棵。还差多少棵？",
          "answer": "8",
          "unit": "棵",
          "hint": "想一想：32 加几能凑到下一个整十数？"
        },
        {
          "id": "ch1-q2",
          "subject": "math",
          "type": "number",
          "prompt": "树上原来有一些桃子。摘下 9 个后，还剩 7 个。原来有多少个？",
          "answer": "16",
          "unit": "个",
          "hint": "把摘下的和还在树上的合起来。"
        },
        {
          "id": "ch1-q3",
          "subject": "math",
          "type": "number",
          "prompt": "刘备摘了 17 个桃子，送出 8 个，又摘了 6 个。现在有几个？",
          "answer": "15",
          "unit": "个",
          "hint": "先算送完还剩多少，再加上新摘的。"
        },
        {
          "id": "ch1-q4",
          "subject": "chinese",
          "type": "pair",
          "prompt": "桃花开了，刘备（ ）树下等张飞。明天他们还要（ ）来。",
          "options": [
            "在",
            "再",
            "左"
          ],
          "answer": [
            "在",
            "再"
          ],
          "hint": "第一处说地点，第二处表示又一次。"
        },
        {
          "id": "ch1-q5",
          "subject": "chinese",
          "type": "choice",
          "prompt": "“一棵桃树”的“棵”和哪个字的读音完全一样？",
          "options": [
            "颗",
            "可",
            "课"
          ],
          "answer": "颗",
          "hint": "先读“一颗星”，再听听声调。"
        },
        {
          "id": "ch1-q6",
          "subject": "chinese",
          "type": "choice",
          "prompt": "关羽比刘备早到桃园，张飞比刘备晚到。谁第二个到？",
          "options": [
            "刘备",
            "关羽",
            "张飞"
          ],
          "answer": "刘备",
          "hint": "先找出谁在刘备前面，谁在他后面。"
        },
        {
          "id": "ch1-q7",
          "subject": "english",
          "type": "spell",
          "prompt": "拼出“朋友”的英文单词",
          "meaning": "朋友",
          "emoji": "👫",
          "word": "friend",
          "answer": "friend",
          "speak": "friend"
        },
        {
          "id": "ch1-q8",
          "subject": "english",
          "type": "choice",
          "prompt": "Three ____ are in the garden.（三个朋友在园子里）",
          "hint": "三个，要用复数 friends。",
          "speak": "Three friends are in the garden.",
          "options": [
            "friends",
            "friend",
            "friendly"
          ],
          "answer": "friends"
        }
      ]
    },
    {
      "id": "ch2",
      "title": "怒鞭督邮",
      "emoji": "📜",
      "story": "刘备当了一个小官。有个叫督邮的坏官来检查，想向刘备要钱，刘备没有钱给他。张飞气坏了，把督邮拉出来，绑在马桩上，用柳条狠狠打了一顿。刘备干脆辞了官，带着兄弟们走了。",
      "card": {
        "emoji": "📜",
        "name": "怒鞭督邮",
        "desc": "张飞把贪财的督邮绑起来打了一顿，刘备辞官而去。"
      },
      "questions": [
        {
          "id": "ch2-q1",
          "subject": "math",
          "type": "number",
          "prompt": "一袋装 10 封信。装满 4 袋，还剩 7 封。一共有多少封？",
          "answer": "47",
          "unit": "封",
          "hint": "4 个十和 7 个一合起来是多少？"
        },
        {
          "id": "ch2-q2",
          "subject": "math",
          "type": "number",
          "prompt": "车上有 53 个包裹，搬下 8 个，还剩多少个？",
          "answer": "45",
          "unit": "个",
          "hint": "先搬下 3 个，再想还要搬下几个。"
        },
        {
          "id": "ch2-q3",
          "subject": "math",
          "type": "number",
          "prompt": "大车装了 36 个包裹，比小车多装 9 个。小车装了几个？",
          "answer": "27",
          "unit": "个",
          "hint": "哪辆车装得少？从较多的数量中去掉相差的部分。"
        },
        {
          "id": "ch2-q4",
          "subject": "chinese",
          "type": "pair",
          "prompt": "张飞（ ）着马车跑，刘备把包裹放（ ）车上。",
          "options": [
            "跟",
            "到",
            "根"
          ],
          "answer": [
            "跟",
            "到"
          ],
          "hint": "第一个字表示随人或车一起走，第二个字表示到了一个地方。"
        },
        {
          "id": "ch2-q5",
          "subject": "chinese",
          "type": "choice",
          "prompt": "“门外传来一阵马蹄声。”这里的“一阵”还可以用在哪个词前？",
          "options": [
            "大风",
            "马车",
            "柳树"
          ],
          "answer": "大风",
          "hint": "想想哪些事物会来一会儿，又停下来。"
        },
        {
          "id": "ch2-q6",
          "subject": "chinese",
          "type": "choice",
          "prompt": "刘备把官印留在桌上，只带走了书和衣服。哪样东西没有上车？",
          "options": [
            "官印",
            "书",
            "衣服"
          ],
          "answer": "官印",
          "hint": "找一找“留在”和“带走”后面的词。"
        },
        {
          "id": "ch2-q7",
          "subject": "english",
          "type": "spell",
          "prompt": "拼出“马”的英文单词",
          "meaning": "马",
          "emoji": "🐴",
          "word": "horse",
          "answer": "horse",
          "speak": "horse"
        },
        {
          "id": "ch2-q8",
          "subject": "english",
          "type": "choice",
          "prompt": "The officer wants ____.（督邮想要钱）",
          "speak": "The officer wants money.",
          "options": [
            "money",
            "milk",
            "monkey"
          ],
          "answer": "money"
        }
      ]
    },
    {
      "id": "ch3",
      "title": "孟德献刀",
      "emoji": "🗡️",
      "story": "董卓很凶，控制了朝廷。曹操想除掉他，就借来一把宝刀，假装要给董卓看刀。董卓刚转过身，曹操正要动手，董卓从镜子里看见了！曹操赶紧说：“我是来献刀的。”然后骑上马飞快地逃走了。",
      "card": {
        "emoji": "🗡️",
        "name": "孟德献刀",
        "desc": "曹操借献刀之名去刺杀董卓，失败后机智脱身。"
      },
      "questions": [
        {
          "id": "ch3-q1",
          "subject": "math",
          "type": "number",
          "prompt": "一个两位数，个位是 3，十位比个位大 4。这个数是多少？",
          "answer": "73",
          "unit": "",
          "hint": "先算十位上的数字。写数时，十位写在左边。"
        },
        {
          "id": "ch3-q2",
          "subject": "math",
          "type": "number",
          "prompt": "宝盒的密码是：最大的两位数减去 30。密码是多少？",
          "answer": "69",
          "unit": "",
          "hint": "最大的两位数，十位和个位都是 9。"
        },
        {
          "id": "ch3-q3",
          "subject": "math",
          "type": "number",
          "prompt": "曹操要赶 60 里路。先走了 20 里，又走了 8 里。还要走多少里？",
          "answer": "32",
          "unit": "里",
          "hint": "从全程里减去两段已经走过的路。"
        },
        {
          "id": "ch3-q4",
          "subject": "chinese",
          "type": "pair",
          "prompt": "曹操（ ）见桌上有一面镜子，镜子里能（ ）出人影。",
          "options": [
            "看",
            "照",
            "听"
          ],
          "answer": [
            "看",
            "照"
          ],
          "hint": "眼睛能做什么？镜子又能做什么？"
        },
        {
          "id": "ch3-q5",
          "subject": "chinese",
          "type": "choice",
          "prompt": "“曹操骑上马，飞快地跑了。”把“飞快地”换成哪个词，意思最接近？",
          "options": [
            "迅速地",
            "轻轻地",
            "慢慢地"
          ],
          "answer": "迅速地",
          "hint": "想一想，这里写的是速度还是声音？"
        },
        {
          "id": "ch3-q6",
          "subject": "chinese",
          "type": "choice",
          "prompt": "董卓从镜子里看到了刀。曹操马上说：“这是送给您的。”这里的“您”指谁？",
          "options": [
            "董卓",
            "曹操",
            "送刀的人"
          ],
          "answer": "董卓",
          "hint": "“您”是对听话人的称呼。"
        },
        {
          "id": "ch3-q7",
          "subject": "english",
          "type": "spell",
          "prompt": "拼出“跑”的英文单词",
          "meaning": "跑",
          "emoji": "🏃",
          "word": "run",
          "answer": "run",
          "speak": "run"
        },
        {
          "id": "ch3-q8",
          "subject": "english",
          "type": "choice",
          "prompt": "Cao Cao has a ____. It is fast.（曹操有一匹马，它跑得很快）",
          "speak": "Cao Cao has a horse. It is fast.",
          "options": [
            "horse",
            "house",
            "mouse"
          ],
          "answer": "horse"
        }
      ]
    },
    {
      "id": "ch4",
      "title": "温酒斩华雄",
      "emoji": "🍶",
      "story": "董卓的大将华雄非常厉害，一连打败了好几员大将，大家都很害怕。关羽站出来说：“让我去！”曹操给他倒了一杯热酒。关羽说：“等我回来再喝。”不一会儿，关羽就提着华雄回来了，那杯酒还是温的！",
      "card": {
        "emoji": "🍶",
        "name": "温酒斩华雄",
        "desc": "酒还没凉，关羽就打败了华雄回来了。"
      },
      "questions": [
        {
          "id": "ch4-q1",
          "subject": "math",
          "type": "number",
          "prompt": "关羽的马走了 28 里，再走 7 里就到营门。全程多少里？",
          "answer": "35",
          "unit": "里",
          "hint": "把 7 分成两部分，先让 28 凑成整十数。"
        },
        {
          "id": "ch4-q2",
          "subject": "math",
          "type": "number",
          "prompt": "营里有 42 匹马。出发一队后还剩 34 匹。出发了几匹？",
          "answer": "8",
          "unit": "匹",
          "hint": "想 34 加几等于 42，可以先凑到 40。"
        },
        {
          "id": "ch4-q3",
          "subject": "math",
          "type": "number",
          "prompt": "一袋草料 8 元。拿出 2 张 10 元，买一袋草料，应找回多少元？",
          "answer": "12",
          "unit": "元",
          "hint": "先算两张钱一共是多少元，再减去花掉的钱。"
        },
        {
          "id": "ch4-q4",
          "subject": "chinese",
          "type": "pair",
          "prompt": "关羽（ ）上马，举起了手（ ）的长刀。",
          "options": [
            "骑",
            "中",
            "奇"
          ],
          "answer": [
            "骑",
            "中"
          ],
          "hint": "第一个空是动作，第二个空表示刀在哪里。"
        },
        {
          "id": "ch4-q5",
          "subject": "chinese",
          "type": "choice",
          "prompt": "“大家都为关羽叫好。”这里的“好”读什么？",
          "options": [
            "hǎo",
            "hào",
            "háo"
          ],
          "answer": "hǎo",
          "hint": "这里是在夸关羽，不是说他爱好什么。"
        },
        {
          "id": "ch4-q6",
          "subject": "chinese",
          "type": "choice",
          "prompt": "关羽出门时，杯里的酒是热的。他回来时，酒还没凉。哪句话最能说明他回得快？",
          "options": [
            "酒还没凉",
            "桌上有杯子",
            "他骑了马"
          ],
          "answer": "酒还没凉",
          "hint": "什么东西会随着时间慢慢变凉？"
        },
        {
          "id": "ch4-q7",
          "subject": "english",
          "type": "spell",
          "prompt": "拼出“热的”的英文单词",
          "meaning": "热的",
          "emoji": "🔥",
          "word": "hot",
          "answer": "hot",
          "speak": "hot"
        },
        {
          "id": "ch4-q8",
          "subject": "english",
          "type": "choice",
          "prompt": "Guan Yu is very ____.（关羽非常快）",
          "speak": "Guan Yu is very fast.",
          "options": [
            "fast",
            "slow",
            "tall"
          ],
          "answer": "fast"
        }
      ]
    },
    {
      "id": "ch5",
      "title": "三英战吕布",
      "emoji": "⚔️",
      "story": "董卓的大将吕布是天下第一勇将，骑着赤兔马，拿着方天画戟，没人打得过他。虎牢关前，张飞先冲上去，关羽、刘备也一起上阵，三兄弟围着吕布打得难解难分。吕布打不过三个人，只好骑马退走了。",
      "card": {
        "emoji": "⚔️",
        "name": "三英战吕布",
        "desc": "刘备、关羽、张飞三兄弟在虎牢关大战吕布。"
      },
      "questions": [
        {
          "id": "ch5-q1",
          "subject": "math",
          "type": "number",
          "prompt": "城墙上的旗子按 18、28、38、（ ）、58 排号。缺的是几？",
          "answer": "48",
          "unit": "",
          "hint": "观察每次是个位变了，还是十位变了。"
        },
        {
          "id": "ch5-q2",
          "subject": "math",
          "type": "number",
          "prompt": "虎牢关有 65 面旗，收起 30 面，又挂出 6 面。现在有几面？",
          "answer": "41",
          "unit": "面",
          "hint": "收起时用减法，挂出时用加法。"
        },
        {
          "id": "ch5-q3",
          "subject": "math",
          "type": "number",
          "prompt": "小马排成一队。赤兔马前面有 12 匹，后面有 6 匹。一共多少匹？",
          "answer": "19",
          "unit": "匹",
          "hint": "前面和后面都没算上赤兔马自己。"
        },
        {
          "id": "ch5-q4",
          "subject": "chinese",
          "type": "pair",
          "prompt": "风一吹，城（ ）的旗子动了，城（ ）的小河起了波纹。",
          "options": [
            "头",
            "外",
            "问"
          ],
          "answer": [
            "头",
            "外"
          ],
          "hint": "第一处指城墙顶上，第二处指城墙之外。"
        },
        {
          "id": "ch5-q5",
          "subject": "chinese",
          "type": "choice",
          "prompt": "“张飞大声喊道：‘我来帮你！’”这里的“道”是什么意思？",
          "options": [
            "说",
            "道路",
            "一道门"
          ],
          "answer": "说",
          "hint": "试试把这个字换成选项里的词，再读一遍。"
        },
        {
          "id": "ch5-q6",
          "subject": "chinese",
          "type": "choice",
          "prompt": "张飞先上前，关羽也赶来帮忙。等刘备赶到时，两个弟弟都在了。谁最后赶到？",
          "options": [
            "刘备",
            "关羽",
            "张飞"
          ],
          "answer": "刘备",
          "hint": "找一找谁到时，另外两个人都已经在了。"
        },
        {
          "id": "ch5-q7",
          "subject": "english",
          "type": "spell",
          "prompt": "拼出“大的”的英文单词",
          "meaning": "大的",
          "emoji": "🐘",
          "word": "big",
          "answer": "big",
          "speak": "big"
        },
        {
          "id": "ch5-q8",
          "subject": "english",
          "type": "choice",
          "prompt": "Lü Bu is very ____.（吕布非常高）",
          "speak": "Lü Bu is very tall.",
          "options": [
            "tall",
            "small",
            "slow"
          ],
          "answer": "tall"
        }
      ]
    },
    {
      "id": "ch6",
      "title": "连环计",
      "emoji": "🌸",
      "story": "王允想除掉董卓，可董卓有吕布保护。王允发现董卓和吕布都喜欢美丽的貂蝉，就想出一条连环计。他先把貂蝉许给吕布，又把她送给董卓。吕布气坏了，最后和王允一起除掉了董卓。",
      "card": {
        "emoji": "🌸",
        "name": "连环计",
        "desc": "王允用连环计离间董卓和吕布，除掉了董卓。"
      },
      "questions": [
        {
          "id": "ch6-q1",
          "subject": "math",
          "type": "number",
          "prompt": "园里有 46 朵红花，白花比红花多 8 朵。白花有多少朵？",
          "answer": "54",
          "unit": "朵",
          "hint": "先判断哪种花更多，再把 46 凑成 50。"
        },
        {
          "id": "ch6-q2",
          "subject": "math",
          "type": "number",
          "prompt": "一包有 10 粒花种。6 包花种用去 7 粒，还剩几粒？",
          "answer": "53",
          "unit": "粒",
          "hint": "先想 6 个十是多少，再从中拿走 7 个一。"
        },
        {
          "id": "ch6-q3",
          "subject": "math",
          "type": "number",
          "prompt": "花盆排成一行。从左数，红花是第 9 盆；从右数，它是第 7 盆。一共有几盆花？",
          "answer": "15",
          "unit": "盆",
          "hint": "从两边数，红花被数了两次。"
        },
        {
          "id": "ch6-q4",
          "subject": "chinese",
          "type": "pair",
          "prompt": "雨停了，天（ ）了。小花上挂着（ ）亮的水珠。",
          "options": [
            "晴",
            "明",
            "睛"
          ],
          "answer": [
            "晴",
            "明"
          ],
          "hint": "表示天气的字有日字旁，第二个空和“亮”组成词。"
        },
        {
          "id": "ch6-q5",
          "subject": "chinese",
          "type": "choice",
          "prompt": "花园里的花“一朵比一朵美”。哪句话用的是同样的说法？",
          "options": [
            "小树一棵比一棵高。",
            "小树有高有矮。",
            "小树长高了。"
          ],
          "answer": "小树一棵比一棵高。",
          "hint": "找一找“一……比一……”的句子。"
        },
        {
          "id": "ch6-q6",
          "subject": "chinese",
          "type": "choice",
          "prompt": "小雨过后，貂蝉收起伞，把花盆搬到有阳光的地方。她为什么收起伞？",
          "options": [
            "雨已经停了",
            "花盆太小了",
            "天黑了"
          ],
          "answer": "雨已经停了",
          "hint": "读一读开头，找出天气的变化。"
        },
        {
          "id": "ch6-q7",
          "subject": "english",
          "type": "spell",
          "prompt": "拼出“花”的英文单词",
          "meaning": "花",
          "emoji": "🌸",
          "word": "flower",
          "answer": "flower",
          "speak": "flower"
        },
        {
          "id": "ch6-q8",
          "subject": "english",
          "type": "choice",
          "prompt": "Diaochan is very ____.（貂蝉非常美）",
          "speak": "Diaochan is very beautiful.",
          "options": [
            "beautiful",
            "ugly",
            "hungry"
          ],
          "answer": "beautiful"
        }
      ]
    },
    {
      "id": "ch7",
      "title": "煮酒论英雄",
      "emoji": "🫖",
      "story": "刘备暂时住在曹操那里，每天在园子里种菜。一天，曹操请刘备喝酒，问：“天下谁是英雄？”刘备说了好几个人，曹操都摇头。最后曹操指着刘备说：“天下英雄，只有你和我！”刘备吓了一跳，筷子都掉了。正好天上打雷，刘备就说：“是雷声吓到我了。”",
      "card": {
        "emoji": "🫖",
        "name": "煮酒论英雄",
        "desc": "曹操说天下英雄只有他和刘备，刘备借雷声掩饰了惊慌。"
      },
      "questions": [
        {
          "id": "ch7-q1",
          "subject": "math",
          "type": "number",
          "prompt": "一盘青梅有 37 颗，另一盘有 30 颗。两盘合起来有几颗？",
          "answer": "67",
          "unit": "颗",
          "hint": "加 3 个十，个位上的数字不变。"
        },
        {
          "id": "ch7-q2",
          "subject": "math",
          "type": "number",
          "prompt": "盘里原有 64 颗青梅。拿走一些后，还剩 55 颗。拿走了几颗？",
          "answer": "9",
          "unit": "颗",
          "hint": "从 55 先加到 60，再加到 64。"
        },
        {
          "id": "ch7-q3",
          "subject": "math",
          "type": "number",
          "prompt": "一双筷子有 2 根。桌上有 16 根筷子，还要加几根才够 10 双？",
          "answer": "4",
          "unit": "根",
          "hint": "先想 10 双筷子一共有几根。"
        },
        {
          "id": "ch7-q4",
          "subject": "chinese",
          "type": "pair",
          "prompt": "一道闪电（ ）过，接着就（ ）起了雷声。",
          "options": [
            "闪",
            "响",
            "想"
          ],
          "answer": [
            "闪",
            "响"
          ],
          "hint": "第一个空写眼睛看到的，第二个空写耳朵听到的。"
        },
        {
          "id": "ch7-q5",
          "subject": "chinese",
          "type": "choice",
          "prompt": "给句子选标点：曹操问：“你说，谁是英雄（ ）”",
          "options": [
            "？",
            "！",
            "。"
          ],
          "answer": "？",
          "hint": "这句话想让别人回答。"
        },
        {
          "id": "ch7-q6",
          "subject": "chinese",
          "type": "choice",
          "prompt": "刘备听了曹操的话，筷子掉了。正好雷响了，他说是雷声吓了他。筷子先因什么掉了？",
          "options": [
            "曹操说的话",
            "雷声太响",
            "筷子太重"
          ],
          "answer": "曹操说的话",
          "hint": "分清先发生的事和后来找的理由。"
        },
        {
          "id": "ch7-q7",
          "subject": "english",
          "type": "spell",
          "prompt": "拼出“雨”的英文单词",
          "meaning": "雨",
          "emoji": "🌧️",
          "word": "rain",
          "answer": "rain",
          "speak": "rain"
        },
        {
          "id": "ch7-q8",
          "subject": "english",
          "type": "choice",
          "prompt": "— ____ is the hero? — You and me.",
          "speak": "Who is the hero? You and me.",
          "options": [
            "Who",
            "What",
            "Where"
          ],
          "answer": "Who"
        }
      ]
    },
    {
      "id": "ch8",
      "title": "白马坡",
      "emoji": "🏹",
      "story": "袁绍派大将颜良进攻白马，曹军打不过他。曹操请关羽出马。关羽骑上赤兔马，冲进敌阵，颜良还没反应过来，就被关羽打败了。曹操高兴极了，更加佩服关羽。",
      "card": {
        "emoji": "🏹",
        "name": "白马坡",
        "desc": "关羽骑着赤兔马冲进敌阵，打败了大将颜良。"
      },
      "questions": [
        {
          "id": "ch8-q1",
          "subject": "math",
          "type": "number",
          "prompt": "白马坡有 72 顶帐篷，拆走 8 顶，又搭起 5 顶。现在有几顶？",
          "answer": "69",
          "unit": "顶",
          "hint": "先算拆走后还剩几顶，再加上新搭的。"
        },
        {
          "id": "ch8-q2",
          "subject": "math",
          "type": "number",
          "prompt": "营门的号码比 80 小，比 70 大，个位和十位上的数字相加是 12。号码是多少？",
          "answer": "75",
          "unit": "",
          "hint": "十位已经知道了。想一想几加它等于 12。"
        },
        {
          "id": "ch8-q3",
          "subject": "math",
          "type": "number",
          "prompt": "有 45 封信，每 10 封装满一袋。至少需要几个袋子才能装完？",
          "answer": "5",
          "unit": "袋",
          "hint": "装好整袋后，剩下的信也要有袋子装。"
        },
        {
          "id": "ch8-q4",
          "subject": "chinese",
          "type": "pair",
          "prompt": "小马（ ）过草地，停在一（ ）白马旁边。",
          "options": [
            "跑",
            "匹",
            "棵"
          ],
          "answer": [
            "跑",
            "匹"
          ],
          "hint": "第一个空写动作，第二个空填马的量词。"
        },
        {
          "id": "ch8-q5",
          "subject": "chinese",
          "type": "choice",
          "prompt": "“只听见一声马叫，一只小鸟飞走了。”两个“只”按顺序怎么读？",
          "options": [
            "zhǐ、zhī",
            "zhī、zhǐ",
            "zhī、zhī"
          ],
          "answer": "zhǐ、zhī",
          "hint": "第一个表示仅仅，第二个是量词。"
        },
        {
          "id": "ch8-q6",
          "subject": "chinese",
          "type": "choice",
          "prompt": "白马坡的东边是小河，西边是树林。关羽从树林走到白马坡，再往东走，会到哪里？",
          "options": [
            "小河",
            "树林",
            "山顶"
          ],
          "answer": "小河",
          "hint": "把树林、白马坡、小河从西到东排一排。"
        },
        {
          "id": "ch8-q7",
          "subject": "english",
          "type": "spell",
          "prompt": "拼出“白色的”的英文单词",
          "meaning": "白色的",
          "emoji": "🏳️",
          "word": "white",
          "answer": "white",
          "speak": "white"
        },
        {
          "id": "ch8-q8",
          "subject": "english",
          "type": "choice",
          "prompt": "The horse is ____.（这匹马是红色的）",
          "speak": "The horse is red.",
          "options": [
            "red",
            "blue",
            "green"
          ],
          "answer": "red"
        }
      ]
    },
    {
      "id": "ch9",
      "title": "千里走单骑",
      "emoji": "🐎",
      "story": "关羽听说刘备在袁绍那里，就决定去找大哥。曹操送给他很多金银和官印，他一样都没带走，只骑上赤兔马出发了。一路上，他闯过了五道关口，终于和大哥刘备、三弟张飞重新团聚。",
      "card": {
        "emoji": "🐎",
        "name": "千里走单骑",
        "desc": "关羽不要金银，骑上赤兔马，闯过五关回到兄弟身边。"
      },
      "questions": [
        {
          "id": "ch9-q1",
          "subject": "math",
          "type": "number",
          "prompt": "关羽走了 39 里，再走 8 里就到下一关。从出发到下一关共多少里？",
          "answer": "47",
          "unit": "里",
          "hint": "把 8 拆开，先加到 40。"
        },
        {
          "id": "ch9-q2",
          "subject": "math",
          "type": "number",
          "prompt": "关口编号依次是 95、90、85、（ ）、75。缺的是几？",
          "answer": "80",
          "unit": "",
          "hint": "相邻两个数都少了同样多。"
        },
        {
          "id": "ch9-q3",
          "subject": "math",
          "type": "number",
          "prompt": "一袋马粮重 10 斤。带了 8 袋，路上用掉 30 斤，又用掉 6 斤。剩几斤？",
          "answer": "44",
          "unit": "斤",
          "hint": "先算 8 个十，再把两次用掉的依次减去。"
        },
        {
          "id": "ch9-q4",
          "subject": "chinese",
          "type": "pair",
          "prompt": "关羽要（ ）家了，他把书（ ）给了主人。",
          "options": [
            "回",
            "还",
            "会"
          ],
          "answer": [
            "回",
            "还"
          ],
          "hint": "回到自己的家；把借来的东西交还给主人。"
        },
        {
          "id": "ch9-q5",
          "subject": "chinese",
          "type": "choice",
          "prompt": "“关羽还要赶路，没空还书。”两个“还”按顺序读什么？",
          "options": [
            "hái、huán",
            "huán、hái",
            "hái、hái"
          ],
          "answer": "hái、huán",
          "hint": "一个表示仍然，一个表示归还。"
        },
        {
          "id": "ch9-q6",
          "subject": "chinese",
          "type": "choice",
          "prompt": "曹操送来金银和一匹快马。关羽把金银留下，骑马去找哥哥。他带走了什么？",
          "options": [
            "快马",
            "金银",
            "金银和快马"
          ],
          "answer": "快马",
          "hint": "“送来”不等于“带走”，再读第二句。"
        },
        {
          "id": "ch9-q7",
          "subject": "english",
          "type": "spell",
          "prompt": "拼出“五”的英文单词",
          "meaning": "五",
          "emoji": "✋",
          "word": "five",
          "answer": "five",
          "speak": "five"
        },
        {
          "id": "ch9-q8",
          "subject": "english",
          "type": "choice",
          "prompt": "The horse can ____.（这匹马会跑）",
          "speak": "The horse can run.",
          "options": [
            "run",
            "sleep",
            "eat"
          ],
          "answer": "run"
        }
      ]
    },
    {
      "id": "ch10",
      "title": "官渡之战",
      "emoji": "🔥",
      "story": "袁绍带着十万大军，曹操的兵少得多，粮食也快吃完了。这时袁绍的谋士许攸来投奔曹操，告诉他袁绍的粮食都放在乌巢。曹操亲自带兵，连夜赶到乌巢，一把火烧光了袁绍的粮草。袁绍的军队大乱，曹操以少胜多，赢得了官渡之战。",
      "card": {
        "emoji": "🔥",
        "name": "官渡之战",
        "desc": "曹操火烧乌巢，以少胜多，打败了袁绍的大军。"
      },
      "questions": [
        {
          "id": "ch10-q1",
          "subject": "math",
          "type": "number",
          "prompt": "粮仓有 86 袋米，运走 40 袋，又运来 9 袋。现在有几袋？",
          "answer": "55",
          "unit": "袋",
          "hint": "先减整十数，再把 9 分开凑十。"
        },
        {
          "id": "ch10-q2",
          "subject": "math",
          "type": "number",
          "prompt": "粮车的编号是 58。把十位和个位上的数字交换，再减去 9，得到几？",
          "answer": "76",
          "unit": "",
          "hint": "先写出交换后的两位数，再用破十法减 9。"
        },
        {
          "id": "ch10-q3",
          "subject": "math",
          "type": "number",
          "prompt": "军营要收到 100 封信。上午送到 60 封，下午又送到 32 封。还差几封？",
          "answer": "8",
          "unit": "封",
          "hint": "先把两次送到的合起来，再看离 100 还有多远。"
        },
        {
          "id": "ch10-q4",
          "subject": "chinese",
          "type": "pair",
          "prompt": "夜深了，天上挂着一（ ）明月，河上停着一（ ）小船。",
          "options": [
            "轮",
            "条",
            "匹"
          ],
          "answer": [
            "轮",
            "条"
          ],
          "hint": "想想圆月像什么，再选小船的量词。"
        },
        {
          "id": "ch10-q5",
          "subject": "chinese",
          "type": "choice",
          "prompt": "哪句话和“曹操把信交给了小信使”的意思一样？",
          "options": [
            "小信使收到了曹操的信。",
            "曹操收到了小信使的信。",
            "小信使把信交给了曹操。"
          ],
          "answer": "小信使收到了曹操的信。",
          "hint": "先看是谁把信送出去，谁把信接过来。"
        },
        {
          "id": "ch10-q6",
          "subject": "chinese",
          "type": "choice",
          "prompt": "袁军的粮食都放在乌巢。乌巢失火后，前面的士兵没了吃的。为什么前面的士兵也会挨饿？",
          "options": [
            "粮食要从乌巢运来",
            "他们不喜欢吃米",
            "他们离家太远"
          ],
          "answer": "粮食要从乌巢运来",
          "hint": "把存粮的地方和失火的地方连起来想。"
        },
        {
          "id": "ch10-q7",
          "subject": "english",
          "type": "spell",
          "prompt": "拼出“食物”的英文单词",
          "meaning": "食物",
          "emoji": "🍚",
          "word": "food",
          "answer": "food",
          "speak": "food"
        },
        {
          "id": "ch10-q8",
          "subject": "english",
          "type": "choice",
          "prompt": "Cao Cao is ____.（曹操很高兴）",
          "speak": "Cao Cao is happy.",
          "options": [
            "happy",
            "sad",
            "hungry"
          ],
          "answer": "happy"
        }
      ]
    }
  ]
};
