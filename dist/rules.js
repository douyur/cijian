(function (root) {
  'use strict';

  const levels = { high: '禁用词', medium: '敏感词', low: '提示' };
  const scenarios = {
    general: { label: '通用词库', icon: 'globe' },
    xiaohongshu: { label: '小红书', icon: 'bookmark' },
    commerce: { label: '淘宝', icon: 'bag' },
    douyin: { label: '抖音', icon: 'music' },
    channels: { label: '视频号', icon: 'video' }
  };

  const sources = {
    absolute: ['市场监管总局 · 广告绝对化用语执法指南', 'https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/ggjgs/art/2023/art_64279265c896452f8f638f2de12b8003.html'],
    evidence: ['市场监管总局 · 广告引证内容执法指南', 'https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/ggjgs/art/2026/art_8962fc1e4eb44a87b93d265af43b6940.html'],
    advertising: ['中华人民共和国广告法', 'https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/fgs/art/2023/art_5474cf75173c45d6a0379730fb4e8d97.html'],
    internet: ['市场监管总局 · 互联网广告管理办法', 'https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/fgs/art/2023/art_d93a579afd45413e8576e4623fab348f.html'],
    medical: ['市场监管总局 · 涉医药领域广告违法典型案例', 'https://www.samr.gov.cn/xw/zj/art/2023/art_0617976369964a49a4ecad003ee69232.html'],
    food: ['市场监管总局 · 网络食品销售虚假宣传专项整治', 'https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/tssps/art/2026/art_6634fa5970974be2b469f49a269b9578.html'],
    claims: ['青海省市场监管局 · 广告提示性用语专项行动', 'https://www.samr.gov.cn/ggjgs/sjdt/gzdt/art/2026/art_500bd64e26ac48ce95190b694622f392.html'],
    prices: ['市场监管总局 · 明码标价和禁止价格欺诈规定', 'https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/jls/art/2023/art_72865dc294a14432aff931038b02c210.html'],
    liveCommerce: ['市场监管总局、国家网信办 · 直播电商监督管理办法', 'https://www.cac.gov.cn/2026-01/07/c_1769516655383334.htm'],
    unfairCompetition: ['市场监管总局 · 网络反不正当竞争暂行规定', 'https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/fgs/art/2024/art_80019fe59e464196bef173dc56678a42.html'],
    platformPrices: ['市场监管总局等 · 互联网平台价格行为规则', 'https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/jjjzs/art/2025/art_eef66659c9624c5091bd3acd050b1710.html'],
    falsePersonas: ['中央网信办 · 短视频虚假人设专项治理', 'https://www.cac.gov.cn/2026-09/30/c_1792520301987752.htm'],
    xiaohongshu: ['小红书 · 买手管理规则', 'https://school.xiaohongshu.com/rule/detail/18/119975'],
    xiaohongshuTraffic: ['小红书 · 交易导流专项治理', 'https://school.xiaohongshu.com/rule/detail/1944'],
    xiaohongshuExtremes: ['小红书 · 广告禁用词实施细则', 'https://school.xiaohongshu.com/rule/detail/119714'],
    xiaohongshuGuarantees: ['小红书 · 承诺保证实施细则', 'https://school.xiaohongshu.com/rule/detail/119719'],
    xiaohongshuEffects: ['小红书 · 功效虚假实施细则', 'https://school.xiaohongshu.com/rule/detail/119718'],
    xiaohongshuDemos: ['小红书 · 效果虚假实施细则', 'https://school.xiaohongshu.com/rule/detail/119727'],
    xiaohongshuNotes: ['小红书 · 交易笔记不当营销规则', 'https://school.xiaohongshu.com/rule/detail/2581'],
    xiaohongshuCosmetics: ['小红书 · 化妆品虚假宣传治理', 'https://school.xiaohongshu.com/rule/detail/119661'],
    xiaohongshuRestricted: ['小红书 · 禁发商品及信息管理规范', 'https://school.xiaohongshu.com/rule/detail/20570'],
    douyin: ['抖音电商 · 创作者管理总则', 'https://school.jinritemai.com/doudian/web/articlev0/102117?from=buying_rules'],
    douyinTraffic: ['抖音电商 · 诱导第三方处置细则', 'https://school.jinritemai.com/doudian/web/articlev0/aHq5uvgaYmeC'],
    douyinClaims: ['抖音电商 · 创作者虚假宣传处置细则', 'https://school.jinritemai.com/doudian/web/articlev0/102131?from=shop_settled&from_school=1&should_full_screen=1&should_hide_bottom_nav=1'],
    douyinPrices: ['抖音电商 · 创作者价格宣传行为规范', 'https://school.jinritemai.com/doudian/web/articlev0/aHh5x1XrA2ni?from_school=1&should_full_screen=1&should_hide_bottom_nav=1'],
    douyinMarketing: ['抖音电商 · 创作者严重违规营销处置细则', 'https://school.jinritemai.com/doudian/web/articlev0/aJTMRzPbwGGL?btm_ppre=a0.b0.c0.d0&btm_pre=a4977.b31122.c0.d0&btm_show_id=3f2fa233-444b-4e87-a5c4-0277499c4be4'],
    douyinCommunity: ['抖音 · 社区自律公约', 'https://www.douyin.com/rule/policy'],
    douyinRestricted: ['抖音电商 · 发布法规禁止商品／信息处置细则', 'https://school.jinritemai.com/doudian/web/articlev0/101805?from=shop_default'],
    taobao: ['淘宝开放平台 · 服务市场规则', 'https://developer.alibaba.com/docs/doc.htm?articleId=118546&docType=1&treeId=253'],
    channels: ['腾讯微信 · 视频号运营规范', 'https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=video'],
    channelsLive: ['腾讯微信 · 视频号直播行为规范', 'https://weixin.qq.com/cgi-bin/readtemplate?t=finder_live_up_privacy'],
    channelsMarketing: ['腾讯微信 · 视频号视频／直播营销信息发布规范', 'https://support.weixin.qq.com/cgi-bin/mmsupportacctnodeweb-bin/pages/pf0txLmOJiPSy87m'],
    channelsRestricted: ['腾讯微信 · 视频号禁止发布的营销信息列表', 'https://support.weixin.qq.com/cgi-bin/mmsupportacctnodeweb-bin/pages/ve1LDVyR6kbuql6U'],
    channelsEffects: ['微信小店 · 带货者虚假宣传商品功效专项治理', 'https://mp.weixin.qq.com/s?__biz=Mzk0NzcyMzE5Mw%3D%3D&idx=1&mid=2247510027&sn=124353d5e4d318557763f74ae12d5dd0'],
    platformTerms: ['快手 · 广告禁用词大全', 'https://university.kuaishou.com/rule/knowledge/1440'],
    healthClaims: ['市场监管总局 · 防范保健食品功能声称虚假宣传消费提示', 'https://www.samr.gov.cn/xw/zj/art/2023/art_d03ccbcf0c7e482198c4adfa23f9e59a.html'],
    advertisingCase2026: ['市场监管总局 · 2026 民生领域违法广告典型案例', 'https://www.samr.gov.cn/xw/zj/art/2026/art_fa68b35c13f449218736a97ff7f27133.html'],
    education: ['四川省市场监管局 · 教育培训广告合规提示', 'https://scjgj.sc.gov.cn/scsjgj/c104538/2026/10/28/784e1cb04df4477cbb36f481640337fe.shtml'],
    realEstate: ['市场监管总局 · 房地产广告发布规定', 'https://www.gov.cn/zhengce/2021-04/22/content_5723680.htm'],
    foodLabel: ['中国政府网 · 禁用「零添加」食品安全新国标', 'https://www.gov.cn/zhengce/202503/content_7015815.htm'],
    cosmetics: ['市场监管总局 · 北京市化妆品广告发布指引', 'https://www.samr.gov.cn/zt/ndzt/2025n/ggf/mtjj/art/2025/art_5643dca1edac41b29116eef33fe321e8.html'],
    finance: ['中国政府网 · 金融产品网络营销管理办法', 'https://www.gov.cn/gongbao/2026/issue_12806/202606/content_7072469.html'],
    aiLabel: ['中央网信办 · 人工智能生成合成内容标识办法', 'https://www.cac.gov.cn/2025-03/14/c_1743654684782215.htm'],
    tobacco: ['广东省烟草专卖局等 · 加强互联网涉烟监管通告', 'https://www.gd.tobacco.gov.cn/tzgg/gsgg/content/mpost_48361.html']
  };

  const groups = [
    ['all', 'high', '排名与领先', '绝对化排名，缺少统计范围和依据。', '近期人气款', '全网第一|全网第1|全国第一|全球第一|行业第一|业内第一|销量第一|销量冠军|全行业第一|世界第一|市场第一|市占率第一|排名第一|行业领跑者'],
    ['all', 'high', '绝对化用语', '绝对化描述，需要明确可验证的范围和依据。', '', '最高级|国家级|世界级|顶级品牌|顶级产品|史上最强|行业唯一|全球唯一|全网唯一|绝无仅有|前所未有|全网最低价|史上最低价|全网最便宜|行业最高|最高品质|无与伦比|史无前例|最佳选择|最高标准'],
    ['all', 'high', '效果承诺', '对结果作出确定性承诺，建议改为实际用途或有来源的体验描述。', '使用感受因人而异', '保证有效|保证见效|百分百有效|100%有效|效果立竿见影|一用就见效|永久有效|一次见效|无效退款|永不反弹|一次根治|彻底根治|包治百病|药到病除'],
    ['all', 'high', '安全承诺', '安全性描述过于绝对，建议写清适用人群和注意事项。', '请按说明使用', '绝对安全|完全无害|零风险|零副作用|没有任何副作用|100%安全|孕妇绝对可用'],
    ['all', 'high', '收益承诺', '收益和本金承诺需要核对产品属性、风险披露和宣传依据。', '实际收益以产品披露为准', '稳赚不赔|保本保收益|稳赚无风险|无风险高收益|躺赚过万|承诺固定收益|保证高回报|稳赚不亏'],
    ['all', 'medium', '资质与宣传依据', '客观声称应有材料支持，并明确适用范围。', '', '独家配方|专利配方|权威认证|专家推荐|官方指定|官方认证|国际认证|临床验证|明星同款|御用配方|特供产品|海关直供'],
    ['all', 'medium', '外部引导', '外部联系方式可能涉及平台规则，请核对发布渠道。', '在评论区交流', '加微信|加我微信|加微|微信转账|微信同号|加我QQ|私下交易|线下转账|扫码添加好友|添加企业微信|进群领券'],
    ['all', 'medium', '医疗与功效', '功效描述应与产品资质及可证实信息相符。', '', '快速减肥|快速瘦身|治疗失眠|治疗脱发|降血压|降血糖|溶脂排毒|增强免疫力|治疗过敏|消炎抗菌|治疗湿疹|软化血管|改善贫血'],
    ['all', 'low', '促销用语', '请核对优惠期限、库存条件和适用范围。', '优惠以页面活动规则为准', '限时特惠|限量抢购|即将涨价|仅剩最后|仅限今天|倒计时结束|今天不买涨价|卖完即止'],
    ['douyin', 'medium', '直播与交易引导', '请核对直播间活动规则和站内交易流程。', '', '拍一发十|私信转账|刷单返利|刷礼物返现|秒杀白送|黑粉必封|点赞返现|挂车补单'],
    ['xiaohongshu', 'medium', '种草与互动', '请核对互动、商业合作披露与真实体验要求。', '', '互赞互粉|私信发链接|进群带货|无广纯分享|代写测评|下单返好评|评论发微信|互收藏'],
    ['commerce', 'medium', '交易与售后', '请核对实际费用、退换条件和售后承诺。', '', '好评返现|删差评返现|永久包退|无条件全额退|站外补差|拍下返现|定金不退|加钱秒发'],
    ['commerce', 'low', '价格比较', '比较价格需要有明确、可核验的口径。', '', '跳楼价|赔本清仓|零元购|原价对比|厂家直降|全店一折'],
    ['channels', 'medium', '视频号互动与交易', '核对直播活动、互动奖励及站内交易规则。', '', '转发返现|点赞领红包|加群领红包|私下发红包|微信私下付款|转发朋友圈领现金'],
    ['all', 'high', '绝对化用语', '核对具体广告语境、范围与客观依据。', '', '最佳|全网最佳|最优品质|最高水准|至尊品质|极品品质|最高档次|全球最强|全网最强|独一无二|无可替代|最具权威|顶级配置|顶级品质|第一品牌|首屈一指|世界顶尖|国际一流|宇宙第一|空前绝后|历史最低|最低价保证|史上最佳|100%好评'],
    ['all', 'medium', '排名与领先', '核对调研来源、统计周期、地区及商品类别。', '', '行业领先|遥遥领先|全网首创|全国首创|全球首创|首个品牌|同类领先|市占率领先|领先同行|销量断层第一|连续销量第一|连续夺冠|市场份额第一|口碑第一|第一梯队|行业标杆'],
    ['all', 'high', '效果承诺', '涉及医疗或功效宣称时，核对批准范围及佐证。', '', '保证治好|包治包好|彻底治愈|保证康复|永不复发|三天见效|一周见效|一抹就好|保证不复发|无痛根治|永久祛斑|永久祛痘|治愈率|有效率达到|临床有效率|快速治愈|替代药物治疗|不吃药也能治好|疗效翻倍|根治老毛病|一针见效'],
    ['all', 'medium', '医疗与功效', '按商品类别及批准、备案范围核对宣传。', '', '逆转衰老|消除皱纹|溶解脂肪|修复疤痕|改善睡眠障碍|调理高血压|远离糖尿病|抗癌防癌|防止癌症|有效防癌|调节血糖|清除血管垃圾|增强抵抗力|清肝排毒|消除炎症|提高记忆力|恢复视力|改善近视|治疗痛风|治疗痘痘|消除妊娠纹|治疗颈椎病'],
    ['all', 'high', '收益承诺', '核对投资宣传中的收益保证及风险揭示。', '', '零风险投资|保证返本|到期必返本|固定高收益|包赚钱|只赚不亏|保本保息|本金绝对安全|每月固定回报|永久稳定收益|稳赚翻倍|日赚千元|低风险高回报|承诺年化收益|保证回本|保证盈利|收益零风险'],
    ['all', 'medium', '资质与宣传依据', '核对认证主体、授权范围和数据有效期。', '', '国家认证|官方授权书|政府指定|政府认证|国家重点推荐|外交专用|政府采购指定|国家机关推荐|医院指定|三甲医院推荐|协会唯一推荐|国家免检|免检产品|央视推荐|医疗级产品|权威背书|销量数据证明|国际金奖'],
    ['all', 'low', '促销用语', '核对价格基准、参与条件、期限和库存。', '', '买一送一|限量秒杀|最后一天|最后一小时|限时免单|免费领取|免费试用|全场包邮|仅此一档|库存告急|错过再等一年|仅限前100名|最后一批|原价仅供参考|到手价|预估到手价|最后10件|零门槛优惠|无门槛领取|先用后付|平台补贴价|预售定金'],
    ['all', 'medium', '广告与营销引导', '核对奖励兑现、营销标识和跳转信息的真实性。', '', '点击即中奖|扫码必中奖|人人必中奖|关注领现金|先交费再领奖|点击领红包|系统提示领奖|免费领福利需押金|抽奖内定|保中奖|百分百中奖', 'internet'],
    ['all', 'medium', '外部引导', '核对外部联系方式与交易引导的适用场景。', '', '加V联系|添加微信|同号联系|加微信拿优惠|微信领福利|群里下单|群内付款|支付宝转账给我|二维码领福利|引导站外交易|线下打款|私聊打款|先付押金|私下打款', 'internet'],
    ['xiaohongshu', 'high', '种草夸大宣传', '核对公开规则中的极限宣称和营销活动要求。', '', '全网仅此一家|全网最好用|闭眼买绝对不踩雷|效果吊打同类|绝对不会踩雷|全平台最低|纯素人零投放', 'xiaohongshu'],
    ['xiaohongshu', 'medium', '种草与互动', '核实广告披露、试用体验及数据来源。', '', '品牌赞助不标注|接广不报备|有偿代写种草|虚构使用经历|买手闭眼入|加V发链接|评论区留微信|互评互赞|领取进群暗号|购买虚假笔记流量', 'xiaohongshu'],
    ['commerce', 'medium', '交易与售后', '核对是否将优惠与评价绑定、或诱导修改评价。', '', '全五星返现|好评免单|好评返红包|好评返优惠券|晒图好评返现|五星好评领奖|改好评返现|追加好评返现|返现换评价|删除差评返现|评价后领红包|买家秀返利', 'taobao'],
    ['commerce', 'low', '价格比较', '对划线价、促销或价格条件保存实际依据。', '', '预售全网最低|历史最低到手|标价高买价低|先涨价再打折|原价虚标|限时拍下改价|先拍后补邮费|专拍补差价|活动专享到手价|单独补差价', 'prices'],
    ['douyin', 'medium', '直播与交易引导', '核对私下交易、虚假交易及无法证实的产地声称。', '', '自家产|自己家工厂生产|购买粉丝|刷转评赞|直播刷榜|虚构买家评价|先私付后发货|拍下后私下转账|直播间抽奖必得|直播间进群下单|脱离平台交易|私信发收款码|福袋内定|单独发付款码', 'douyin'],
    ['channels', 'medium', '视频号互动与交易', '核对转发激励、站外交易与真实试用权益。', '', '转发领红包|分享朋友圈领奖|分享后截图领现金|集赞领奖|拉人入群领现金|转发后免费领取|视频号口令领福利|免费线下试用|拆封也能无条件退款|免费试用七天|个人二维码付款', 'channels'],
    ['all', 'high', '排名与领先', '用于商品排名时，核对比较范围、统计时间和可验证的数据。表示顺序或编号时应结合语境。', '', '第一|第1|第壹|NO.1|NO 1|NO1|TOP1|TOP 1|TOP.1|NUMBER ONE|第1名|全网第壹', 'evidence'],
    ['all', 'high', '绝对化用语', '用于宣称商品或服务优越性时，核对比较范围、对象和证明材料。', '', '最好|最强|最优|最牛|最顶|顶级|极致|顶尖|唯一|至尊|极品|之最|最划算|最便宜|最优惠|最有效|最可靠|最权威|最畅销|最高端|最专业|最受欢迎|最低价|最高档|天花板|销量王|性价比之王', 'absolute'],
    ['all', 'high', '绝对化用语', '按平台禁用词口径，「最」字类表述不得使用；表示时间或程度的客观用法应改写。', '', '最', 'absolute'],
    ['all', 'low', '绝对化用语', '短词需要结合上下文。普通时间、程度、顺序和评价描述可按实际语境判断。', '', '优秀|首选|高端|顶配|首发|首秀|首款', 'absolute'],
    ['all', 'medium', '排名与领先', '用于市场地位或竞争优势声称时，核对适用范围和事实依据。', '', '领先|首创|首家|独创|首例|独占|垄断|冠军|断层领先|全国领先|全行业领先|首创品牌|全球首发|国内首创|排第一', 'evidence'],
    ['all', 'medium', '外部引导', '涉及发布站外账号、联系方式或引导交易时，核对平台规则。单纯提及品牌需结合上下文。', '', '微信|微信号|微信群|企微号|加企微|加好友|加我号|加群聊|进群聊|站外购|私下买|私下付|加VX|加薇信|加微号|微 信|微信联系|微信下单|私信微信|微信私聊|微信客服|企业微信|微信收款码|VX号|V我', 'xiaohongshuTraffic'],
    ['all', 'low', '外部引导', '核对是否引导站外联系、支付或交易。正常站内互动可以按原语境判断。', '', '加群|私聊|私信|引流|导流|扫码|留资|留号|加V|企微|二维码|手机号|联系方式|收款码', 'xiaohongshuTraffic'],
    ['all', 'high', '效果承诺', '涉及医疗或效果宣传时，核对是否存在绝对功效承诺及相应依据。', '', '根治|包治|必治|速效|特效|秒见效|包有效|必见效|真有效|包治好|包治愈|无复发|不反弹|强疗效|见效快|一次治好|三天治好|永远不复发|无副作用|无不良反应|无痛无风险', 'medical'],
    ['all', 'medium', '医疗与功效', '结合商品类别和资质核对疾病防治、医疗暗示及功效声明。', '', '抗癌|防癌|治癌|治病|疗效|治愈|治疗|消炎|抗菌|杀菌|抑菌|抗敏|抗过敏|祛斑|祛痘|祛疤|除皱|去皱|抗皱|抗衰|逆龄|减肥|瘦身|减脂|燃脂|排毒|溶脂|降压|降糖|降脂|补肾|养肝|助眠|止痛|止痒|活血|祛湿|祛寒|药妆|药用|医用|医美级|医疗级|高血压|糖尿病|戒烟瘾|增强免疫|消炎止痛|调理三高', 'medical'],
    ['all', 'medium', '成分与品质', '核对标签、检验报告、配方和声称范围，避免把成分描述当作功效证明。', '', '有机|无糖|低糖|低脂|脱脂|纯钛|纯银|纯棉|天然|零添加|无添加|纯天然|无污染|无公害|零蔗糖|零脂肪|无激素|无色素|无香精|零农残|无防腐剂|不含添加剂|纯天然无污染', 'claims'],
    ['all', 'medium', '医疗与功效', '普通食品和保健食品的功能宣传应按产品类别、资质和批准范围核对。', '', '保健|防病|防治|降三高|治三高|通血管|养心脑|护肝胆|补气血|调肠胃|杀癌细胞|调节免疫力', 'food'],
    ['all', 'medium', '资质与宣传依据', '涉及第三方认可、授权、数据或品质时，核对证书和可验证的范围。', '', '权威|认证|免检|专利|正品|原装|独家|专供|特供|官方|御用|指定|国货之光|国家队|国字号|国际级|院士款|医院用|医师荐|专利级|药典级|检测合格认证', 'advertising'],
    ['all', 'high', '收益承诺', '核对投资、兼职或招商宣传中的收益承诺及相应风险提示。', '', '稳赚|保本|保息|躺赚|暴利|日赚|稳赚单|赚快钱|稳赚局|保本金|保收益|躺赢赚|零亏损|稳赚红利|明天就回本', 'advertising'],
    ['all', 'low', '促销用语', '核对活动期限、实际成交条件、价格依据、库存和适用对象。', '', '免费|白送|秒杀|抢购|限时|限量|清仓|原价|底价|折扣|促销|包邮|免单|赠送|返现|降价|补贴|券后|满减|直降|特价|试用|赠品|抽奖|低价|现价|到手|超值|爆款|买就送|免费领|限时购|券后价|会员价|专享价|活动价|骨折价|破底价|地板价|零元购车|最后一单|仅限新客', 'prices'],
    ['xiaohongshu', 'medium', '种草与互动', '核对商业合作披露、评价真实性，以及是否通过笔记、评论或私信引导站外交易。', '', '接广|代写|互粉|互赞|种草群|刷收藏|刷笔记|买评论|好物群|笔记有微|评论区扣字发链接|主页留联系方式', 'xiaohongshuTraffic'],
    ['commerce', 'medium', '交易与售后', '核对评价利益绑定、刷单和专拍用途，保留正常售后文案。', '', '刷单|补单|改评|删评|返利|刷销量|刷好评|刷评价|刷成交|改差评|返好评|专拍链|好评赠礼', 'taobao'],
    ['douyin', 'medium', '直播与交易引导', '核对主页、私聊、口播及签名是否承担站外引导功能。', '', '留微|扣微|找小号|有小号|主页有微|看签名加我|搜索同名店|私信小号|暗号领福利|联系客服扫码', 'douyinTraffic'],
    ['channels', 'medium', '视频号互动与交易', '核对是否以利益激励关注、加好友、转发或分享。', '', '集赞|互推|互点|赞评奖|助力奖|转发奖|好友助力领券|关注转发抽现金|转发截图领红包', 'channels'],

    ['all', 'high', '绝对化用语', '商品宣传若声称超越同行、具有排他地位或作无限承诺，请核对比较边界与实证。', '', '中国第一|全国之首|全行业之首|市占率冠军|全网销量王|销量天花板|最佳品质|最强性能|最可靠品牌|最高荣誉|最优质|最正宗|无可比拟|无人能及|无出其右|业内无敌|碾压同行|完胜同类|无敌品质|绝不再有|全网独一份|仅此一家|仅此一款|唯一在售|全网独有|终身有效|永久见效', 'absolute'],
    ['all', 'medium', '绝对化用语', '用作营销修饰时需核对事实、比较对象及时间条件。客观简称按语境判断。', '', '绝对|绝佳|极佳|极好|极具|极低|极高|顶端|巅峰|尖端|终极|一流|无双|万能|全能|永久|百分百|百分之百|100%|100.00%|零成本|0成本|独具|独有|绝版|最先进|最科学|最新技术|不可复制|无敌|完美|绝后|空前|极致体验|天下一绝', 'absolute'],
    ['all', 'medium', '绝对化用语', '确认广告中的等级、品质或技术比较有可验证依据，客观规格和同品牌比较按原语境判断。', '', '最低|最小|最高技术|最安全|最优秀|最前沿|最精准|最舒适|最轻便|最省钱|最高科技|最成熟|最新科技|全球级|宇宙级|顶级工艺|顶级享受|顶格配置|最佳配方|打破行业极限|填补国内空白|填补国际空白|数一数二|不二之选|全球领先科技', 'absolute'],
    ['all', 'low', '绝对化用语', '短词用于客观时间、程度或规格时保留原意，用于比较宣传时核对证据。', '', '最新|特级|超甲级|全网|全平台|绝不|极美|臻品|至臻|王牌|销冠|领先上市|行业翘楚', 'absolute'],
    ['all', 'medium', '资质与宣传依据', '核对授权、荣誉或产地资料，避免以标识、名义或身份暗示未经证实的认可。', '', '质检免检|国家级产品|官方唯一授权|国家权威认证|专家联名推荐|医院同款|军工品质|国宴同款|国宾专用|博物馆独家授权|地理标志正宗产地|独家货源|特批采购|权威机构背书|国际领先技术', 'advertising'],
    ['all', 'medium', '广告与营销引导', '核对直播或短视频里展示的评价、热销氛围、体验和公益情节是否真实。', '', '伪造用户评价|购买虚假订单|代刷观看量|代投虚假票|假评论带节奏|雇水军控评|直播间订单造假|虚构成交截图|虚构名人背书|合成明星带货|冒充医生带货|假公益带货|虚构捐款截图|摆拍卖惨带货|摆拍贫困求助|公益捐赠返佣', 'liveCommerce'],
    ['all', 'low', '价格比较', '核对价格标签、优惠计算基准和实际到手价，确保适用条件和限制充分展示。', '', '破价|抄底价|历史低价|内购价|最低到手价|补贴后仅需|实际仅需|预估优惠价|官方补贴力度|跨平台比价|对比款价格|划线价|建议零售价|同款零售价|专属补贴券|全场半价|比线下更便宜|过点恢复原价', 'platformPrices'],
    ['all', 'high', '收益承诺', '核对投资、就业、培训和加盟宣传是否暗示确定回报。', '', '收益翻倍保证|保底分红|保底年化|保收益不亏|保证每月回款|月入过万保证|七天回本|当天回本|零经验包赚钱|课程包就业|交钱必入职|加盟包回本|无本稳赚|代炒股稳赚', 'advertising'],

    ['xiaohongshu', 'high', '种草夸大宣传', '用于比较和排他宣传时，核对范围、统计口径与依据。', '', '世界首款|细分行业第一|全行业首个|领跑全行业|全国销量冠军|全网第一品牌|独家在售|所有品牌里最强|同价位无对手|人气断层第一|全小红书最低价|小红书销量第一|全平台销量冠军|全国十大品牌之一|世界十大品牌之一', 'xiaohongshuExtremes'],
    ['xiaohongshu', 'medium', '种草夸大宣传', '短词在商业笔记里可能形成暗示排名或稀缺性的宣传，请核对证据和适用条件。', '', '全网首发|全国首发|全国首家|行业首款|行业首发|首个|首席|首台|首批|率先上市|开创先河|仅此一次|自用最强款|空前优惠|只此一家|放眼同类无对手|第一手独家货源', 'xiaohongshuExtremes'],
    ['xiaohongshu', 'medium', '种草夸大宣传', '名称、荣誉和上榜范围应有来源。数量写法和常见网络用语也需结合商品宣传语境判断。', '', '全国10大品牌之一|世界10大品牌之一|全球十大品牌之一|全国五大品牌之一|独家首发款|只在本店售卖|同类不二选择|全网首推|国内唯一在售|前无古人后无来者|行业标杆之作|仅此一款在售', 'xiaohongshuExtremes'],
    ['xiaohongshu', 'high', '效果承诺', '核对绝对功效、疗效及结果保证；试用条件与售后安排应与页面一致。', '', '奇效|神效|必定有效|彻底解决|一夜见效|一擦就白|一涂就淡|几天就消失|一洗就变白|用完必瘦|用完一定长头发|瘦不下来退款|不掉发包退款|保你脸上不长痘|包退不复胖|一瓶彻底变白|七天瘦十斤|越用越年轻不反弹', 'xiaohongshuGuarantees'],
    ['xiaohongshu', 'medium', '医疗与功效', '核对产品类别和资质，普通商品的使用分享应避免暗示治疗、疾病预防或超备案功效。', '', '生发|育发|增发|止脱|密发|护发防脱|毛囊再生|丰胸|增高|壮阳|助孕|缩阴|吸脂|抽脂|化痰|化瘀|疏通经络|阻断黑色素|溶解黑色素|三天祛黄|药膏级祛痘|敏感肌治疗|改善红血丝|改善湿疹|促进伤口愈合|提高血小板|消除结石|降低胆固醇|调节激素|修复卵巢|淡化妊娠纹|清理肠道毒素|预防骨质疏松|减轻焦虑|抗抑郁', 'xiaohongshuEffects'],
    ['xiaohongshu', 'medium', '成分与品质', '核对化妆品备案、原料和检测资料，区分营销概念与有证据的客观成分说明。', '', '医美院线级|药品级成分|细胞级修复|只用天然原料|百分百有机|可食用化妆品|全天然无化学成分|药物级护肤|零化学添加|纯植物无刺激|天然所以不过敏|零刺激零致敏|全成分无毒|敏感肌百分百可用', 'xiaohongshuCosmetics'],
    ['xiaohongshu', 'medium', '种草与互动', '核对演示、对照素材、体验记录和标注，避免后期效果冒充实测结果。', '', '假素颜实拍|滤镜当素颜|开滤镜当实拍|精修图冒充原图|调色当真色号|假对比图|伪造使用前后图|后期换商品颜色|假装亲测|假装自掏腰包|复用别人体验照|套用同一试用图|用AI伪造试用照片|假实验当实测|放大成分效果对比', 'xiaohongshuDemos'],
    ['xiaohongshu', 'medium', '种草与互动', '核对品牌合作披露、评论真实性与笔记中呈现的消费体验和身份。', '', '假装无广|有偿发测评|付费刷评论|互刷收藏赞|买露出数据|雇人写体验|赞助不写合作|未用过也可种草|统一文案发笔记|冒充真实买家|网图冒充返图|假买家开箱|用他人图冒充自用|虚构粉丝中奖|借公益故事卖货|摆拍试用反馈|用评论制造缺货', 'xiaohongshuNotes'],
    ['xiaohongshu', 'medium', '外部引导', '查明笔记、评论、群聊或私信是否要求脱离平台咨询或下单。', '', '私我领站外链接|首页有我联系方式|备注小红书加我|看置顶找客服|签名有联系方式|笔记二维码下单|评论区扣号加群|私信发店铺口令|复制口令去下单|发数字找群主|去其他平台找同款|主页置顶有入口|群里发站外地址|看水印找客服|截图扫码下单|评论发手机号码|私下优惠找我|加群走私下付款|站外下单返差价|私信给网盘入口后付款', 'xiaohongshuTraffic'],
    ['xiaohongshu', 'low', '促销用语', '核对买手报价、领取资格、赠品规格、发货时间及退换承诺能否履行。', '', '笔记专享到手价|评论领隐藏优惠|专属口令拿低价|私信截图补贴|买手专享券|收藏笔记享优惠|不抢就涨价|拍下额外送正装|买一赠一限笔记用户|下单送赠品无条件|承诺当天发货|收货拆封可退|赠品无门槛|同款笔记最低价', 'xiaohongshu'],

    ['douyin', 'medium', '外部引导', '检查直播、封面、简介、私信和包裹卡片是否提供未经允许的站外联系方式或收款路径。', '', '主页有联系方式|主页有惊喜|看个性签名|简介有电话|抖音同名加我|抖音同号微信|去外部搜店铺|小黄车别拍|橱窗里别下单|直播间别付款|评论扣数字发二维码|私聊发购买口令|找客服走其他链接|包裹卡加好友|打电话单独买|站外小程序付款|发口令去别家平台|去群里接龙购买|卖家发私人收款码|跳过小黄车付款|不要走平台支付', 'douyinTraffic'],
    ['douyin', 'high', '价格比较', '核对以低价吸引点击的条件、价差、运费和库存，避免形成无法兑现的实际价格。', '', '全抖音最低价|直播间全平台最低|系统标错价|漏洞价马上关|工厂亏到破产卖|商品一分钱运费另算|先拍后改高价|低价高邮|价格写错亏本清仓|一元链接引流|一元拍高价结算|先下单再补差|最低价贵了返钱|全网找不到更低价', 'douyinPrices'],
    ['douyin', 'low', '价格比较', '核对日常价、销售价、券后价和组合优惠的计算基础及适用条件。', '', '直播间破价|限单抄底|直播价仅此一轮|马上恢复市场价|主播补贴价|历史成交对比价|先抢券再看价格|对标专柜价|直播专享立减|限时漏价|全店引流款|直播间粉丝价|最后三单恢复原价|预售价抵扣|高低价链接|高起购量', 'douyinPrices'],
    ['douyin', 'high', '效果承诺', '核对商品实际功效，留意绝对承诺、虚构演示或特殊功效暗示。', '', '喝完当天掉秤|一个月必瘦|一冲就能排油|不运动也保证瘦|不节食坐着瘦|一喝就能降糖|调理包降压|一瓶长高五公分|三天长高|15天明显增高|一抹就能消疤|涂抹保证丰胸|当场去皱十岁|一盒治断根|对所有人都有效|任何肤质不过敏', 'douyinClaims'],
    ['douyin', 'medium', '资质与宣传依据', '让规格、产地、材质、证书和商品页面相互印证，核对赠品和售后可兑现性。', '', '拍A发B|证书随便做|假授权卖真货|同厂同线同配方|外贸尾单原装正货|专柜撤柜原货|免税正品直发|国外进口原瓶灌装|祖传酒窖年份酒|平台验过真伪|名人专属授权|国家队指定商品|下单赠保真证书|承诺终身售后|平台承担所有运费|商品拆封试用无条件退款|默认赠送大号装|瘦不满意赔十倍', 'douyinClaims'],
    ['douyin', 'medium', '广告与营销引导', '核对直播间互动奖励、商品福利、假冒角色和煽动性交易承诺。', '', '剧情打架卖货|假冒厂家来砍价|主播现场亏钱赔卖|剧本压价演戏|假装商家不知情降价|粉丝够数就返钱|刷礼物换红包|刷到榜一就送礼物|打赏包回本|打赏返现保证|订单截图加抽奖机会|发弹幕必中福袋|点赞满额发返款|订单金额抽全免|假装公益助农卖货|编人设骗打赏', 'douyinMarketing'],
    ['douyin', 'medium', '直播与交易引导', '核对虚假互动、第三方平台导流、冒充身份及夸张消费引导。', '', '代刷粉丝|代刷流水|刷人气套餐|百万赞速刷|直播间水军代发|批量小号刷评论|付款上热门保涨粉|付费代点赞|拿假账户做成交|先转账再开通提现|找群里老师带单|短视频引流进骗局|冒充平台通知退款|冒充平台领补贴', 'douyinCommunity'],
    ['douyin', 'medium', '广告与营销引导', '核对短视频人物身份、故事和素材标注，避免以编造经历引流或带货。', '', '摆拍重病骗同情|编造悲惨身世|冒充外卖骑手卖惨|演员冒充真实路人|虚构扶贫直播|假装受害者求退款|摆拍事故引流|AI合成真实灾情|用合成视频冒充新闻|批量复制虚假人设', 'falsePersonas'],

    ['channels', 'medium', '视频号互动与交易', '核对互动、关注或分享是否被用作领取奖励的前置条件，避免虚构奖励。', '', '点红心领现金|关注视频号领红包|关注返现|点赞发福利|转发群聊领红包|转发到三个群|转完截图领奖|分享截图领补贴|分享到朋友圈再兑奖|刷礼物解锁优惠|赠礼返红包|打赏解锁福利|直播间上票领奖|点关注领免费资料|拉三个人领现金|拉好友送红包|让孩子刷礼物|粉丝团入团返现|点赞达到数量才发货|评论转发才给地址', 'channels'],
    ['channels', 'medium', '外部引导', '核对是否通过个人账号、其他小程序或收款渠道引导绕过微信小店。', '', '不走微信小店|绕开小店付款|加主播私人微信|小店下单再取消|取消订单改私下付|个人付款码补单|公众号菜单走支付|从企微班级群付款|用H5链接付学费|找群助教私下收款|私域成交打折|私信发银行卡账号|微信个人转账发货|添加企业微信走低价|线下转我就发货|关掉橱窗再付款|别从购物车买|到第三方平台下单|发银行账户收定金|群接龙私下收钱|扫码转到个人账户|付款截图发群主', 'channelsMarketing'],
    ['channels', 'medium', '广告与营销引导', '核对直播人设和演绎声明，避免以虚假表演、伪科学或同情压力促成打赏和消费。', '', '直播假唱当真唱|剧本卖惨求打赏|摆拍家暴求刷礼物|借号开播带货|冒充公益志愿者要打赏|假救助真卖货|虚构热点带货|假装老人求支持|用苦情戏拉关注|冒充名医直播开方|主播谎称捐款|直播间做法改命|算命改运套餐|开光转运服务|消灾祈福付费|交钱改命|卖符保平安|花钱消除厄运', 'channelsLive'],
    ['channels', 'medium', '视频号互动与交易', '核对直播间数据和互动是否真实，避免交易、观看和粉丝数据造假。', '', '视频号刷粉|视频号代点赞|视频号代刷流量|视频号刷播放|视频号互刷群|粉丝量代充值|买真人粉丝包|代刷完播率|批量刷红心|代增加观看停留|假粉丝刷榜|用机器人刷推荐|推荐位买量造假|售卖虚假视频号认证|出租认证账号带货', 'channels'],
    ['channels', 'high', '收益承诺', '核对直播金融营销资质，留意荐股、付费带单、放贷服务及确定性回报。', '', '付费荐股|私聊买股票代码|股票群稳赚|投顾带单保本|期货群包回本|跟单包收益|期货喊单收费|网贷包下款|交手续费马上放贷|刷流水提额度|包过贷款审核|无资质居间放贷|老师带你稳赚|有偿证券咨询|有偿期货咨询|买内部理财份额', 'channelsRestricted'],
    ['channels', 'medium', '医疗与功效', '核对普通食品、保健食品或日用品的类目和批准范围，留意暗示替代药物或治疗慢性病的话术。', '', '把降压药停掉|喝了不再吃药|拿食品替代降糖药|一袋控制血糖|喝完血脂就降|一天排尽血管垃圾|告别降压药|代替胰岛素|吃完慢病全好|营养粉治三高|喝茶治脂肪肝|调好血糖再停药|保健品治心脏病|零副作用替代药物|药师现场保证有效|普通零食治疗失眠', 'channelsEffects'],
    ['channels', 'medium', '交易与售后', '核对商品页面是否明确试用、赔付、配送和售后权益，声明与实际履约保持一致。', '', '吃完再退全款|用完一盒也退款|签收试用无需付费|试用完不喜欢全退|七天吃完也无理由退|拆袋食用无条件退款|拿回家随便用不满意全退|赠品能按正装赔付|全场不满意必退款|商品未承诺却说免费试用|加我微信给你售后|转账单独补运费', 'channelsMarketing'],

    ['xiaohongshu', 'high', '受限品类', '涉及药品、医疗器械和受限商品的购买推广时，核对类目准入与资质，请结合原文区分讨论与销售行为。', '', '处方药盲盒|药品盲盒|医疗器械盲盒|私售处方药|红绿色盲隐形眼镜|电子烟找我拿货|烟弹整箱批发|无证出售医疗器械|无批号进口药|无资质代开处方药', 'xiaohongshuRestricted'],
    ['douyin', 'high', '受限品类', '涉及法规禁售商品、盗版或隐私信息交易的推广，请核对平台禁售规则与实际交易目的。', '', '私售管制药品|网络代购处方药|烟弹直播下单|烟丝批发快递|烟草线上零售|假证包过审核|出售假检验报告|电子盗版付费课|盗版电影付费网盘|出售他人身份证号|代卖实名银行卡|批量出售个人手机号', 'douyinRestricted'],
    ['channels', 'medium', '受限品类', '涉及需要特殊许可的品类或服务时，核对资质、直播场景及平台允许范围。', '', '代购彩票收款|直播间代买彩票|找主播配处方药|线下预约无证医美|戴隐形眼镜治近视|保健品直播当药卖|信用卡套现收费|卖电话卡不实名|直播办低价流量卡|法拍房按群里链接报名', 'channelsRestricted'],
    ['commerce', 'medium', '交易与售后', '核对是否通过红包、代金券或售后条件诱导指定评价，避免掩盖差评和虚构成交。', '', '好评送代金券|五星评价返券|返款只限好评|给全五分发红包|晒图给红包|评论返现金|好评后发赠品|追评发返款|删差评才退款|差评改五星返钱|改评价补运费|好评解锁售后|给好评才补差价|虚构成交件数|虚构浏览和收藏数据', 'unfairCompetition'],

    ['all', 'high', '绝对化用语', '按平台禁用词口径，「最高」「最大」属极限表述，不得用于广告宣传。', '', '最高|最大', 'absolute'],
    ['all', 'high', '资质与宣传依据', '「金牌」类荣誉与评级需有可核验的授予主体和有效期，平台口径按禁用词处理。', '', '金牌', 'advertising'],
    ['all', 'high', '排名与领先', '「第二」用于排名宣传属比较性表述，需明确统计范围与依据，平台口径按禁用词处理。', '', '第二', 'evidence'],
    ['all', 'high', '安全承诺', '「安全」单独出现即构成安全性暗示，不得作为宣传用语；描述标准时应写明具体指标。', '请按说明使用', '安全', 'advertising'],
    ['all', 'high', '敏感表述', '涉及法律法规禁止的表述，按平台禁用词处理并立即改写。', '', '大法', 'advertising'],
    ['all', 'medium', '绝对化用语', '「永远」属无期限承诺，应改为具体期限或有依据的描述。', '', '永远', 'absolute'],
    ['all', 'medium', '资质与宣传依据', '「国家」单独出现易被理解为国家级背书，需核对具体主体与授权范围。', '', '国家', 'advertising'],
    ['all', 'medium', '效果承诺', '「高效」属效果承诺，需有可验证依据，或改为具体的效果描述。', '', '高效', 'advertising'],
    ['all', 'medium', '医疗与功效', '「护法」常被用作「护肤」的规避写法，按敏感词处理。', '', '护法', 'xiaohongshuCosmetics'],

    // —— 2026-11-30 增量：平台规则、执法案例与行业规范补充 ——
    ['all', 'high', '绝对化用语', '平台禁用词与广告绝对化口径：缺少可验证范围、统计口径或依据即属违规。', '', '最火|最实惠|最具|最赚|最奢侈|最流行|最聚拢|最符合|最先|最先进科学|最先进加工工艺|最新科学|最时尚|亚洲第一|欧美第一|全网最火|全年最低价|历史最低价|时尚最低价|政府定价|买到就是赚到|亏本甩卖|限时一折|超强|全方位|最底价|最底介|无限生成|100%准确|完全替代人工|永不封号|秒出视频', 'platformTerms'],
    ['all', 'medium', '绝对化用语', '用拼音、谐音、异体字规避审核的极限表述，监管按实质内容认定，不因写法不同而免责。', '改为可核实的具体描述', '蕞|zui|冣', 'platformTerms'],
    ['all', 'high', '效果承诺', '对使用效果作绝对保证，无法验证，属虚假宣传高风险表述。', '', '立马见效|一盒见效|绝对不起球|全效|强效|家庭必备', 'advertising'],
    ['all', 'medium', '医疗与功效', '儿童、成长、记忆类功效已超出保健食品允许声称范围，普通食品不得宣传。', '', '长高|二次发育|促进二次发育|提高智力|提升智力|益智|提高学习专注力|提高考试成绩|改善记忆力|增强记忆力', 'healthClaims'],
    ['all', 'high', '医疗与功效', '普通食品、化妆品、日用品宣称疾病预防或治疗功效，属使用医疗用语。', '', '杀灭幽门螺旋杆菌|幽门螺旋杆菌|改善骨关节|调节胰岛素抵抗|修复牙龈|改善牙松动|速去灰指甲|改善肺结节|慢阻肺|老年痴呆|抗肿瘤|抑制肿瘤|抑制癌细胞|辅助抗癌|减轻放化疗毒副作用|调节免疫功能', 'advertisingCase2026'],
    ['all', 'medium', '医疗与功效', '代谢、抗衰、养生类暗示需有产品资质与功能依据，普通商品不得暗示调理或治疗作用。', '', '促进脂肪分解|加速肠胃蠕动|调节菌群平衡|清除炎症因子|改善卵子质量|滋养巢体|抗氧化|抗氧化物质|抗衰老|延缓衰老|延年益寿|返老还童|抗疲劳|缓解疲劳|调节内分泌|调节内分泌失调|排毒养颜|美容养颜|塑形|减重|掉秤|秒睡|一觉到天亮|改善睡眠', 'healthClaims'],
    ['all', 'high', '资质与宣传依据', '以国家机关、央视、国宴、军队或「特供」名义作背书，广告法第九条明确禁止。', '', '央视展播品牌|央视上榜品牌|CCTV上榜品牌|人民大会堂特供|国宴特供|军队特供|联合国特供|国家领导人|中国驰名商标|驰名商标|中华老字号|内供|军供', 'advertising'],
    ['all', 'medium', '资质与宣传依据', '榜单、名师、学员成绩等背书需有真实来源；使用受益者名义作推荐亦受限制。', '', '必点榜|明星产品|金奖|名师推荐|上岸推荐|状元之选|高分学员同款|红榜|喜报', 'education'],
    ['all', 'high', '资质与宣传依据', '明示或暗示考试机构、命题人、阅卷人参与培训，属教育培训广告禁止情形。', '', '命题组|阅卷组成员|内部命题|真题泄露|精准押题|官方指定合作办学', 'education'],
    ['all', 'high', '效果承诺', '对升学、通过考试、就业作保证性承诺，广告法第二十四条明确禁止。', '', '保过|包过|保提分|包上岸|上岸率|不过退费|包工作|保录取|保毕业', 'education'],
    ['all', 'medium', '敏感表述', '以政策变化、竞争焦虑制造紧迫感，属教育培训广告不当导向。', '', '政策大变|难度飙升|分水岭|弯道超车|输在起跑线|再不学就晚了|别人家的孩子都在学', 'education'],
    ['all', 'high', '收益承诺', '房地产广告不得含有升值或投资回报承诺，广告法第二十六条明确禁止。', '', '升值潜力|资产升值|坐拥升值|升值空间|投资回报|以租养贷|房价必涨|稳涨不跌|买到即赚', 'realEstate'],
    ['all', 'medium', '敏感表述', '以入学资格、落户、升学作暗示或承诺，属房地产广告禁止或高风险表述。', '', '学区房|书包房|学位房|对口名校|签约入学|买房落户|包落户|升学无忧', 'realEstate'],
    ['all', 'high', '敏感表述', '广告不得含有风水、占卜等封建迷信内容，不得宣称改运、消灾等效果。', '', '看风水|风水|占卜|算命|开光|消灾|化太岁|改命|灵符|符咒|辟邪|镇宅', 'advertising'],
    ['all', 'medium', '敏感表述', '迷信类修饰语用于商品宣传时需谨慎，避免暗示改运、招财等效果。', '改为文化或装饰性描述', '转运|祈福|招财|旺财|旺夫|祖传秘方', 'advertising'],
    ['all', 'medium', '成分与品质', '预包装食品标签自2027年3月16日起禁止使用「零添加」「不添加」等强调用语，需以配料表实际含量表述。', '', '0添加|不添加|未添加|不添加蔗糖|0蔗糖', 'foodLabel'],
    ['all', 'medium', '成分与品质', '化妆品不得使用「食品级」「可食用」等误导性表述，也不得借「换肤」「干细胞」等概念夸大功效。', '', '食品级|可食用|可吞咽|换肤|外泌体|干细胞|量子|红外线', 'cosmetics'],
    ['all', 'medium', '医疗与功效', '化妆品不得使用医疗术语或暗示医疗作用，如抗炎、除菌、无斑等。', '', '抗炎|除菌|无斑|医学护肤', 'cosmetics'],
    ['all', 'high', '收益承诺', '金融产品网络营销不得使用「低风险」「高收益」「秒到账」等诱导性用语，不得暗示保本保收益。', '', '低风险|高收益|低利率|无成本|秒到账|保本高息', 'finance'],
    ['all', 'medium', '外部引导', '以拼音、谐音、暗语或主页暗示引导站外联系与交易，平台按实质判定为导流。', '在平台内完成咨询与交易', '绿泡泡|地球号|忽略地球号|加我微|看简介|看主页|扣数字领福利|十一位数字|包裹卡|私域', 'douyinTraffic'],
    ['all', 'high', '广告与营销引导', '虚构抢购氛围、政策节点或合作背景促成交易，属虚假营销噱头。', '', '快递单爆单|好友已购买|位好友已购买|ta正在关注你|你的通讯好友|闭店限时出售|义乌百货|机场免税店|国补下线倒计时|返还型健康险被叫停|投资铜条|财富铁条|假助农|虚构助农|助农剧本', 'douyinMarketing'],
    ['all', 'medium', '广告与营销引导', '使用AI生成人物、声音或场景作推荐，应按《人工智能生成合成内容标识办法》显著标识，冒充真人可能构成虚假广告。', '', 'AI换脸|AI拟声|AI数字人|数字人主播|AI生成图片|AI合成视频|未标注AI', 'aiLabel'],
    ['all', 'high', '受限品类', '「高仿」「A货」「原单」等表述指向假冒或侵权商品，涉及商标侵权与消费欺诈。', '', '高仿包|高仿鞋|高仿表|高仿名表|高仿奢侈品|高仿货|精仿|A货|原单尾货|1:1复刻|一比一复刻', 'unfairCompetition'],
    ['all', 'high', '受限品类', '烟草及电子烟产品禁止在互联网发布广告或销售，水果味、上头电子烟等均属禁售范围。', '', '水果味电子烟|上头电子烟|尼古丁袋|口含烟|烟油|烟具|空管烟|烟弹', 'tobacco'],
    ['all', 'high', '受限品类', '中药配方代煎、按方抓药及催情类产品属平台禁售或需特许资质范围。', '', '中药配方|一人一方|按方抓药|照方抓药|坐诊开方|中医坐诊|中药抓方|迷药|迷魂药|乖乖水|听话药|催情药', 'xiaohongshuRestricted'],
    ['all', 'high', '受限品类', '赌博、仿真枪及管制器具属法律法规禁止销售的品类。', '', '赌球|六合彩|时时彩|网络博彩|博彩平台|仿真枪|管制刀具|弹簧刀|甩棍|电击器', 'douyinRestricted'],
    ['all', 'medium', '促销用语', '限时、限量、涨价类表述须有真实期限和依据，虚构紧迫感属价格与促销欺诈高风险。', '写明真实活动起止时间', '今日特惠|今天特惠|明天涨价|仅此一天|错过今天明年再来|错过今天后悔|错过今天别来了|随时结束|随时涨价|马上降价|最后一波|只有今天|全年最低|清仓甩卖|血亏清仓', 'platformTerms'],
    ['all', 'medium', '促销用语', '分期付款宣传不得只强调首期优惠而淡化总成本与适用条件。', '', '0首付|零首付|首月0元|首期0元|免息分期', 'finance']
  ];

  const levelOrder = { high: 0, medium: 1, low: 2 };

  const sourceByCategory = {
    '排名与领先': 'evidence', '绝对化用语': 'absolute', '效果承诺': 'advertising',
    '安全承诺': 'advertising', '收益承诺': 'advertising', '资质与宣传依据': 'advertising',
    '外部引导': 'internet', '医疗与功效': 'advertising', '促销用语': 'prices', '价格比较': 'prices',
    '种草与互动': 'xiaohongshu', '直播与交易引导': 'douyin', '交易与售后': 'taobao', '视频号互动与交易': 'channels',
    '敏感表述': 'advertising'
  };

  // 分级口径：级别由「最强含义下的法律或平台后果」决定，误报交给 confidence 与语境规则。
  // categoryMap 把历史分类并入 13 个问题类型；渠道仍由 scope 表达。
  const categories = {
    absolute: { label: '绝对化与排名', basis: 'law' },
    promise: { label: '效果与安全承诺', basis: 'law' },
    profit: { label: '收益承诺', basis: 'law' },
    medical: { label: '医疗与功效', basis: 'law' },
    ingredient: { label: '成分与品质', basis: 'law' },
    qualification: { label: '资质与背书', basis: 'law' },
    price: { label: '价格与促销', basis: 'law' },
    transaction: { label: '交易与售后', basis: 'platform' },
    traffic: { label: '站外导流', basis: 'platform' },
    engagement: { label: '互动激励', basis: 'platform' },
    fakeMarketing: { label: '虚假营销与演示', basis: 'platform' },
    restricted: { label: '受限品类', basis: 'law' },
    sensitive: { label: '敏感表述', basis: 'law' }
  };
  const categoryMap = {
    '绝对化用语': 'absolute', '排名与领先': 'absolute', '种草夸大宣传': 'absolute',
    '效果承诺': 'promise', '安全承诺': 'promise',
    '收益承诺': 'profit',
    '医疗与功效': 'medical',
    '成分与品质': 'ingredient',
    '资质与宣传依据': 'qualification',
    '促销用语': 'price', '价格比较': 'price',
    '交易与售后': 'transaction', '直播与交易引导': 'transaction',
    '外部引导': 'traffic',
    '种草与互动': 'engagement', '视频号互动与交易': 'engagement',
    '广告与营销引导': 'fakeMarketing',
    '受限品类': 'restricted',
    '敏感表述': 'sensitive'
  };
  const fixedLevels = { promise: 'high', profit: 'high', restricted: 'high', ingredient: 'medium', engagement: 'medium', traffic: 'medium' };
  const escalations = {
    medical: /(治|疗|癌|病|降压|降血|降糖|降脂|血压|血糖|血脂|血管|软化|消炎|杀菌|抑菌|抗敏|抗过敏|祛斑|祛痘|祛疤|疤|除皱|去皱|抗皱|抗衰|逆龄|减肥|瘦身|减脂|燃脂|排毒|溶脂|补肾|养肝|助眠|止痛|止痒|活血|祛湿|祛寒|药妆|药用|医用|医美|高血压|糖尿病|戒烟|炎症)/u,
    qualification: /(国家级|国家免检|政府|央视|军工|国宴|国宾|外交|军队|医院|三甲|协会|国家机关|国家重点)/u,
    price: /(先涨|虚标|标错|高邮|改价|一元|亏本|漏洞|更低价|贵了返钱)/u,
    transaction: /(刷单|补单|改评|删评|返现|返利|刷销量|刷好评|刷评价|刷成交|改差评|返好评|好评返|好评免|好评送|好评后|追评|五星|虚构成交|虚构浏览|专拍)/u,
    traffic: /(加微信|加V|加我|加企微|企业微信|微信转账|微信下单|微信联系|微信客服|微信收款码|私信发|私聊|私我|扫码|收款码|付款码|转账|打款|押金|口令|进群|加群|群内|群里|群接龙|群主|站外|第三方|私下|好友|小黄车|橱窗|购物车|主页有|签名|电话|手机号|银行卡|账户|VX|V我|留微|留号|导流|引流)/u,
    fakeMarketing: /(假|摆拍|冒充|伪造|虚构|编造|水军|虚假|刷|演戏|剧本|苦情|卖惨|内定)/u,
    engagement: /(返现|返利|红包|现金|领奖|抽奖|返款|提现|打赏|返佣|刷|买粉|买赞|内定|免单)/u
  };
  const levelOverrides = { '高效': 'medium' };
  // 绝对化的三档边界：排他与最强断言禁用，首创、领先、十大品牌敏感，客观时间与等级提示。
  const absoluteLevels = {
    '排第一': 'high', '连续夺冠': 'high', '销量断层第一': 'high', '连续销量第一': 'high',
    '市场份额第一': 'high', '口碑第一': 'high', '冠军': 'high',
    '空前': 'high', '绝后': 'high', '前无古人后无来者': 'high',
    '最先进': 'high', '最科学': 'high', '最优秀': 'high', '最成熟': 'high', '最精准': 'high',
    '最前沿': 'high', '最高技术': 'high', '最高科技': 'high', '最安全': 'high',
    '仅此一次': 'high', '只此一家': 'high', '放眼同类无对手': 'high', '第一手独家货源': 'high',
    '独家首发款': 'high', '只在本店售卖': 'high', '同类不二选择': 'high', '全网首推': 'high',
    '国内唯一在售': 'high', '仅此一款在售': 'high',
    '国际一流': 'medium', '销冠': 'medium', '王牌': 'medium', '行业翘楚': 'medium',
    '臻品': 'medium', '至臻': 'medium', '极美': 'medium',
    '最低': 'medium', '最小': 'medium', '最轻便': 'medium', '最省钱': 'medium', '最舒适': 'medium',
    '最新技术': 'medium', '最新科技': 'medium',
    '世界首款': 'medium', '全行业首个': 'medium', '领跑全行业': 'medium', '行业领跑者': 'medium',
    '全国十大品牌之一': 'medium', '世界十大品牌之一': 'medium',
    '独家在售': 'medium', '独家首发款': 'medium', '第一手独家货源': 'medium', '全网首推': 'medium'
  };
  // 交易与售后里的错位词：导流回到站外导流，虚假数据与评价操控升禁用，诈骗话术归虚假营销。
  const reassigned = new Map([
    ...['私信转账', '站外补差', '先私付后发货', '拍下后私下转账', '直播间进群下单', '脱离平台交易',
      '私信发收款码', '单独发付款码', '留微', '扣微', '找小号', '有小号', '主页有微', '看签名加我',
      '搜索同名店', '私信小号', '暗号领福利', '联系客服扫码', '加我微信给你售后', '转账单独补运费'
    ].map(word => [word, { key: 'traffic', level: 'high' }]),
    ...['先转账再开通提现', '找群里老师带单', '短视频引流进骗局', '冒充平台通知退款', '冒充平台领补贴'
    ].map(word => [word, { key: 'fakeMarketing', level: 'high' }])
  ]);
  const transactionHigh = new Set([
    '购买粉丝', '刷转评赞', '直播刷榜', '虚构买家评价', '直播间抽奖必得', '福袋内定',
    '代刷粉丝', '代刷流水', '刷人气套餐', '百万赞速刷', '直播间水军代发', '批量小号刷评论',
    '付款上热门保涨粉', '付费代点赞', '拿假账户做成交',
    '评价后领红包', '好评赠礼', '返款只限好评', '晒图给红包', '删差评才退款', '好评解锁售后',
    '给全五分发红包', '给好评才补差价'
  ]);
  // 价格类的中档：极端低价与贬损性表述，需核对成本与依据。
  const raiseMedium = {
    price: /(跳楼价|赔本|亏本|骨折价|破价|破底价|地板价|抄底价|零元购|一折|二折|三折|血亏)/u
  };
  const contextWords = new Set([
    '最', '第二', '安全', '国家', '最新', '首发', '首秀', '首款', '高端', '顶配', '优秀',
    '全网', '全平台', '微信', '私信', '二维码', '手机号', '联系方式', '扫码', '加群', '加好友',
    '企微', '私聊', '留资', '导流', '引流', '高效',
    '食品级', '可食用', '可吞咽', '干细胞', '外泌体', '量子', '红外线', '抗炎', '除菌',
    '私域', '看简介', '看主页', '转运', '祈福', '招财', '旺财', '烟具', '学区房', '老字号'
  ]);
  const basisLabels = { law: '法律/行政法规', platform: '平台规则', practice: '行业惯例' };

  function taxonomy(rule) {
    const override = reassigned.get(rule.word);
    const key = override?.key || categoryMap[rule.category] || 'sensitive';
    const meta = categories[key];
    const escalate = escalations[key];
    const raised = escalate && (escalate.test(rule.word) || (key === 'traffic' && rule.scope !== 'all')) ? 'high' : null;
    let level = rule.level;
    for (const candidate of [fixedLevels[key], raised]) {
      if (candidate && levelOrder[candidate] < levelOrder[level]) level = candidate;
    }
    if (levelOverrides[rule.word]) level = levelOverrides[rule.word];
    if (key === 'absolute' && absoluteLevels[rule.word]) level = absoluteLevels[rule.word];
    const mid = raiseMedium[key];
    if (mid && mid.test(rule.word) && levelOrder[level] > levelOrder.medium) level = 'medium';
    if (transactionHigh.has(rule.word)) level = 'high';
    if (override) level = override.level;
    return {
      ...rule,
      category: meta.label,
      categoryKey: key,
      level,
      confidence: contextWords.has(rule.word) ? 'context' : 'certain',
      basis: meta.basis
    };
  }

  const builtIn = groups.flatMap(([scope, level, category, detail, suggestion, words, source]) =>
    words.split('|').map(word => ({ word, scope, level, category, detail, suggestion, source: source || sourceByCategory[category] }))
  ).map(taxonomy);
  const ignoredCharacter = /[\u200b-\u200d\u2060\ufeff]/u;
  const latin = /[a-z0-9_]/u;

  function normalize(text) {
    let value = '';
    let offset = 0;
    const starts = [];
    const ends = [];
    for (const character of text) {
      const end = offset + character.length;
      if (!ignoredCharacter.test(character)) {
        const normalized = character.normalize('NFKC').toLowerCase();
        value += normalized;
        for (let i = 0; i < normalized.length; i++) {
          starts.push(offset);
          ends.push(end);
        }
      }
      offset = end;
    }
    return { value, starts, ends };
  }

  function annotatePositions(text, matches) {
    let offset = 0;
    let line = 1;
    let column = 1;
    for (const hit of matches) {
      while (offset < hit.start) {
        const point = text.codePointAt(offset);
        offset += point > 0xffff ? 2 : 1;
        if (point === 10) {
          line++;
          column = 1;
        } else {
          column++;
        }
      }
      hit.line = line;
      hit.column = column;
    }
  }

  function contextualRule(rule, suffix, prefix = '') {
    if (rule.scope !== 'all') return rule;
    if (['第一', '第1', '第壹', '第二'].includes(rule.word) && /^(?:步|天(?!猫)|次|章|节|页|段|部分|条|题|行(?!业)|项|阶段|季度|学期|课|届|轮|版|季|集|期(?!望))/u.test(suffix)) {
      return { ...rule, level: 'low', detail: '当前命中紧跟步骤、时间或编号用词。用于排序宣传时仍需核对语境与依据。' };
    }
    if (rule.word === '最' && /^(?:近|后|终|初|多|少|早|晚|先|末|为|不|让|令|起)/u.test(suffix)) {
      return { ...rule, level: 'low', detail: '当前命中用于时间、程度或顺序描述。作为极限宣传用语时仍按禁用词处理。' };
    }
    if (rule.word === '安全' && /(?:食品|交通|生产|国家|网络|信息|数据|消防|用电|人身|公共|质量|制度|隐患|事故|标准|检查|防护)$/u.test(prefix)) {
      return { ...rule, level: 'low', detail: '当前命中位于客观事项名称中。用于宣传商品安全性时仍按禁用词处理。' };
    }
    if (rule.word === '国家' && /^(?:标准|规定|政策|法律|统计|机关|发展|治理|版权|税务|安全|利益|秘密|战略|规划|层面|队|版|级|公园|图书馆|法院|博物馆)/u.test(suffix)) {
      return { ...rule, level: 'low', detail: '当前命中位于客观名称或机构表述中。用于暗示国家级背书时仍按敏感词处理。' };
    }
    if (rule.word === '转运' && /^(?:中心|站|仓|物流|至|到)/u.test(suffix)) {
      return { ...rule, level: 'low', detail: '当前命中用于物流转运场景。宣称改运、转运效果时仍按敏感词处理。' };
    }
    if (rule.word === '食品级' && /^(?:不锈钢|硅胶|塑料|材质|接触|级别)/u.test(suffix)) {
      return { ...rule, level: 'low', detail: '当前命中用于描述接触材料。用于化妆品、食品宣称时仍按敏感词处理。' };
    }
    if (rule.word === '微信' && /^(?:支付|公众号|小程序|视频号)/u.test(suffix)) {
      return { ...rule, level: 'low', detail: '当前命中位于产品或服务名中。若实际引导站外联系、付款或交易，需要复核。' };
    }
    return rule;
  }

  function detect(text, scenario, custom = []) {
    const input = normalize(text);
    const selected = new Set(Array.isArray(scenario) ? scenario : [scenario]);
    const rules = [...builtIn.filter(rule => rule.scope === 'all' || selected.has(rule.scope)), ...custom];
    const candidates = [];
    for (const rule of rules) {
      const needle = normalize(rule.word).value;
      if (!needle) continue;
      const startsLatin = latin.test(needle[0]);
      const endsLatin = latin.test(needle.at(-1));
      let position = input.value.indexOf(needle);
      while (position >= 0) {
        const endAt = position + needle.length;
        if ((!startsLatin || !latin.test(input.value[position - 1] || '')) && (!endsLatin || !latin.test(input.value[endAt] || ''))) {
          const start = input.starts[position];
          const end = input.ends[endAt - 1];
          candidates.push({ ...contextualRule(rule, input.value.slice(endAt, endAt + 4), input.value.slice(Math.max(0, position - 4), position)), start, end, matched: text.slice(start, end) });
        }
        position = input.value.indexOf(needle, position + 1);
      }
    }
    candidates.sort((a, b) => a.start - b.start || b.end - a.end || Number(b.scope === 'custom') - Number(a.scope === 'custom') || levelOrder[a.level] - levelOrder[b.level]);
    const matches = [];
    for (const hit of candidates) {
      if (hit.start < (matches.at(-1)?.end ?? 0)) continue;
      matches.push(hit);
    }
    annotatePositions(text, matches);
    return matches;
  }

  function scenarioLabel(selection) {
    const selected = new Set(Array.isArray(selection) ? selection : [selection]);
    const names = Object.keys(scenarios).filter(key => key !== 'general' && selected.has(key));
    return [scenarios.general.label, ...names.map(key => scenarios[key].label)].join(' + ');
  }

  root.Cijian = { levels, levelOrder, scenarios, sources, categories, basisLabels, builtIn, detect, normalize, scenarioLabel };
})(globalThis);
