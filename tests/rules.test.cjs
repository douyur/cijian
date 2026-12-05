const assert = require('node:assert/strict');
const test = require('node:test');

require('../dist/rules.js');

const { builtIn, detect, levels, scenarios } = globalThis.Cijian;

const allScenarios = Object.keys(scenarios).filter(key => key !== 'general');

function hits(text) {
  return detect(text, allScenarios).map(hit => `${hit.word}:${hit.level}`);
}

function levelOf(word) {
  const rows = builtIn.filter(rule => rule.word === word);
  assert.equal(rows.length, 1, `词库中「${word}」应恰好一条`);
  assert.equal(rows[0].scope, 'all');
  return rows[0].level;
}

test('平台禁用词表与词库级别一致', () => {
  for (const word of ['金牌', '最高', '大法', '最大', '安全', '第二', '最']) {
    assert.equal(levelOf(word), 'high', `${word} 应为禁用词（高风险）`);
  }
});

test('平台敏感词表与词库级别一致', () => {
  for (const word of ['护法', '国家', '高效', '永远']) {
    assert.equal(levelOf(word), 'medium', `${word} 应为敏感词`);
  }
});

test('禁用词与敏感词在整句中按对应级别命中', () => {
  assert.deepEqual(hits('金牌'), ['金牌:high']);
  assert.deepEqual(hits('最高'), ['最高:high']);
  assert.deepEqual(hits('最大'), ['最大:high']);
  assert.deepEqual(hits('大法'), ['大法:high']);
  assert.deepEqual(hits('安全'), ['安全:high']);
  assert.deepEqual(hits('第二'), ['第二:high']);
  assert.deepEqual(hits('最'), ['最:high']);
  assert.deepEqual(hits('护法'), ['护法:medium']);
  assert.deepEqual(hits('国家'), ['国家:medium']);
  assert.deepEqual(hits('高效'), ['高效:medium']);
  assert.deepEqual(hits('永远'), ['永远:medium']);
});

test('单字与短词命中不会拆散更长的既有规则', () => {
  assert.deepEqual(hits('最高级'), ['最高级:high']);
  assert.deepEqual(hits('全网最低价'), ['全网最低价:high']);
  assert.deepEqual(hits('这是最好的选择'), ['最好:high']);
  assert.deepEqual(hits('绝对安全'), ['绝对安全:high']);
  assert.deepEqual(hits('国家级'), ['国家级:high']);
  assert.deepEqual(hits('国家认证'), ['国家认证:medium']);
});

test('时间、顺序与客观名称中的短词降为提示', () => {
  assert.deepEqual(hits('最近换季'), ['最:low']);
  assert.deepEqual(hits('最后一步'), ['最:low']);
  assert.deepEqual(hits('第一天'), ['第一:low']);
  assert.deepEqual(hits('第二天'), ['第二:low']);
  assert.deepEqual(hits('食品安全'), ['安全:low']);
  assert.deepEqual(hits('国家统计局'), ['国家:low']);
});

test('用于宣传的排名与前缀语境仍保持原级别', () => {
  assert.deepEqual(hits('销量第二'), ['第二:high']);
  assert.deepEqual(hits('本品安全'), ['安全:high']);
  assert.deepEqual(hits('国家推荐'), ['国家:medium']);
});

test('词库没有重复词条，且每条都有引用来源', () => {
  const words = builtIn.map(rule => rule.word);
  assert.equal(words.length, new Set(words).size);
  assert.deepEqual(builtIn.filter(rule => !rule.source), []);
});

test('每个级别都使用既定的中文标签', () => {
  assert.deepEqual(levels, { high: '禁用词', medium: '敏感词', low: '提示' });
});

test('18 个历史分类已并入 13 个问题类型', () => {
  const labels = Object.values(globalThis.Cijian.categories).map(meta => meta.label);
  assert.equal(new Set(builtIn.map(rule => rule.category)).size, 13);
  for (const label of builtIn.map(rule => rule.category)) assert.ok(labels.includes(label), label);
  for (const legacy of ['绝对化用语', '排名与领先', '外部引导', '直播与交易引导', '种草与互动', '视频号互动与交易']) {
    assert.equal(builtIn.filter(rule => rule.category === legacy).length, 0, `${legacy} 应已合并`);
  }
});

test('站外导流按明确动作禁用、单纯提及敏感', () => {
  assert.deepEqual(hits('加微信'), ['加微信:high']);
  assert.deepEqual(hits('微信'), ['微信:medium']);
  assert.deepEqual(hits('二维码'), ['二维码:medium']);
  assert.deepEqual(hits('先付押金'), ['先付押金:high']);
});

test('医疗与功效按明示疗效与暗示调理分档', () => {
  assert.deepEqual(hits('治疗失眠'), ['治疗失眠:high']);
  assert.deepEqual(hits('降血压'), ['降血压:high']);
  assert.deepEqual(hits('增强免疫力'), ['增强免疫力:medium']);
});

test('资质与背书以国家机关、军队、医院名义为禁用', () => {
  assert.deepEqual(hits('国家免检'), ['国家免检:high']);
  assert.deepEqual(hits('央视推荐'), ['央视推荐:high']);
  assert.deepEqual(hits('国家认证'), ['国家认证:medium']);
});

test('价格与促销只把价格欺诈手段列为禁用', () => {
  assert.deepEqual(hits('先涨价再打折'), ['先涨价再打折:high']);
  assert.deepEqual(hits('划线价'), ['划线价:low']);
  assert.deepEqual(hits('专拍补差价'), ['专拍补差价:low']);
});

test('绝对化按排他断言、首创领先、客观用法分三档', () => {
  for (const word of ['排第一', '冠军', '最安全', '仅此一次', '只此一家']) {
    assert.deepEqual(hits(word), [`${word}:high`], word);
  }
  for (const word of ['国际一流', '销冠', '最低', '全球首发', '全国10大品牌之一']) {
    assert.deepEqual(hits(word), [`${word}:medium`], word);
  }
  for (const word of ['最新', '高端', '首发']) {
    assert.deepEqual(hits(word), [`${word}:low`], word);
  }
});

test('互动激励把利益诱导禁用、常规互动敏感', () => {
  assert.deepEqual(hits('关注视频号领红包'), ['关注视频号领红包:high']);
  assert.deepEqual(hits('集赞领奖'), ['集赞领奖:high']);
  assert.deepEqual(hits('互赞互粉'), ['互赞互粉:medium']);
  assert.deepEqual(hits('集赞'), ['集赞:medium']);
});

test('价格极端低价表述落在敏感档，普通清仓仍是提示', () => {
  assert.deepEqual(hits('跳楼价'), ['跳楼价:medium']);
  assert.deepEqual(hits('赔本清仓'), ['赔本清仓:medium']);
  assert.deepEqual(hits('清仓'), ['清仓:low']);
});

test('首款、首创、十大品牌、独家按可举证主张统一为敏感', () => {
  for (const word of ['世界首款', '全行业首个', '领跑全行业', '行业领跑者',
    '全国十大品牌之一', '世界十大品牌之一', '独家在售', '独家首发款']) {
    assert.deepEqual(hits(word), [`${word}:medium`], word);
  }
  assert.deepEqual(hits('国内唯一在售'), ['国内唯一在售:high']);
});

test('交易类里的导流、虚假数据、评价操控与诈骗话术已归位', () => {
  for (const word of ['留微', '私信转账', '主页有微', '单独发付款码']) {
    assert.equal(builtIn.find(rule => rule.word === word).category, '站外导流', word);
    assert.deepEqual(hits(word), [`${word}:high`], word);
  }
  for (const word of ['购买粉丝', '好评赠礼', '给全五分发红包', '评价后领红包']) {
    assert.equal(builtIn.find(rule => rule.word === word).category, '交易与售后', word);
    assert.deepEqual(hits(word), [`${word}:high`], word);
  }
  assert.equal(builtIn.find(rule => rule.word === '冒充平台通知退款').category, '虚假营销与演示');
  assert.deepEqual(hits('冒充平台通知退款'), ['冒充平台通知退款:high']);
  assert.deepEqual(hits('永久包退'), ['永久包退:medium']);
  assert.deepEqual(hits('拍一发十'), ['拍一发十:medium']);
});

test('虚假交易与虚假演示按平台严重违规禁用', () => {
  assert.deepEqual(hits('刷单'), ['刷单:high']);
  assert.deepEqual(hits('摆拍卖惨带货'), ['摆拍卖惨带货:high']);
  assert.deepEqual(hits('剧情打架卖货'), ['剧情打架卖货:medium']);
  assert.deepEqual(hits('集赞'), ['集赞:medium']);
});

test('需语境标记只给存在正常用法的词', () => {
  for (const word of ['最', '安全', '第二', '国家', '微信', '高效']) {
    assert.equal(builtIn.find(rule => rule.word === word).confidence, 'context', word);
  }
  for (const word of ['最高', '金牌', '治疗失眠', '加微信']) {
    assert.equal(builtIn.find(rule => rule.word === word).confidence, 'certain', word);
  }
});

test('每条规则都标注依据类型', () => {
  const basis = new Set(builtIn.map(rule => rule.basis));
  assert.deepEqual([...basis].sort(), ['law', 'platform']);
  assert.equal(builtIn.find(rule => rule.word === '最高').basis, 'law');
  assert.equal(builtIn.find(rule => rule.word === '加微信').basis, 'platform');
});

test('增量词条按新规与平台规则分级', () => {
  const expected = {
    '最火': 'high', '100%准确': 'high', '蕞': 'medium', 'zui': 'medium',
    '长高': 'medium', '杀灭幽门螺旋杆菌': 'high', '改善骨关节': 'high',
    '央视上榜品牌': 'high', '保过': 'high', '命题组': 'high',
    '升值潜力': 'high', '学区房': 'medium', '风水': 'high',
    '0添加': 'medium', '食品级': 'medium', '抗炎': 'medium',
    '高收益': 'high', '看主页': 'medium', '假助农': 'high',
    'AI换脸': 'medium', '高仿包': 'high', '水果味电子烟': 'high',
    '按方抓药': 'high', '赌球': 'high', '今日特惠': 'medium', '零首付': 'medium'
  };
  for (const [word, level] of Object.entries(expected)) {
    const row = builtIn.find(rule => rule.word === word);
    assert.ok(row, `${word} 应已收录`);
    assert.equal(row.level, level, word);
  }
});

test('增量词条不拆散更长短语，客观语境可降级', () => {
  assert.deepEqual(hits('全网最火'), ['全网最火:high']);
  assert.deepEqual(hits('食品级不锈钢内胆'), ['食品级:low']);
  assert.deepEqual(hits('转运中心发货'), ['转运:low']);
  assert.deepEqual(hits('高仿真模型'), []);
});

test('小红书官方清单词条按清单档位入库', () => {
  const expected = {
    '第一品牌': 'high', '世界领先': 'high', '国际品质': 'high', '最受欢迎': 'high',
    '无需国家质量检测': 'high', '恭喜获奖': 'high', '全民免单': 'high',
    '治疗腋臭': 'high', '毛发新生': 'high', '斑立净': 'high',
    '大牌': 'medium', '精确': 'medium', '万人疯抢': 'medium', '抢疯了': 'medium',
    '补血': 'medium', '头痛': 'medium', '招财进宝': 'medium', '速白': 'medium',
    '小破站': 'medium'
  };
  for (const [word, level] of Object.entries(expected)) {
    const row = builtIn.find(rule => rule.word === word);
    assert.ok(row, `${word} 应已收录`);
    assert.equal(row.level, level, word);
  }
  assert.equal(builtIn.find(rule => rule.word === '小破站').category, '站外导流');
  assert.equal(builtIn.find(rule => rule.word === '免疫力').confidence, 'context');
});

test('激活在账号与设备语境下降为提示', () => {
  assert.deepEqual(hits('扫码激活会员'), ['扫码:high', '激活:low']);
  assert.deepEqual(hits('激活肌肤'), ['激活:medium']);
});
