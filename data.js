/* 智审中台 · 工程履约视觉风控系统 — 演示数据集（真实场景图 ＋ 严格脱敏工单） */

window.AUDIT_DATA = {
  industries: [
    {
      id: 'ev_charger',
      name: '新能源充电桩安装',
      status: '当前已激活',
      slotsCount: 13,
      rulesCount: 34,
      connector: '桩来了后台 · 只读旁路',
      brandPack: '交流 7kW 通用验收口径 v2.4',
      summary: '覆盖勘测 2 槽与安装 11 槽全链路质检，含铭牌防未拆膜、线缆双证互核、电源两槽联审与跨单指纹查重。',
      sampleSlots: ['设备编号', '电缆型号标识', '电源点及接地点', '电源取电点', '漏保接线照', '电压测试及接地电阻测试', '充电测试照', '设备亮灯照', '线路走向照', '人桩合影', '安装环境照', '勘测报告', '安装报告'],
      ruleHighlights: ['铭牌防气柱袋/纸箱未拆摆拍', 'YJV 型号＋芯数截面＋厂牌双证互核', '电源取电点与接地点跨槽位全景联审', '跨单历史视觉指纹查重与经纬度校验']
    },
    {
      id: 'solar_pv',
      name: '户用分布式光伏验收',
      status: '行业规则包就绪',
      slotsCount: 14,
      rulesCount: 41,
      connector: '光伏建站系统 · 旁路接口',
      brandPack: '户用屋顶并网通用口径 v1.9',
      summary: '复用同一视觉风控底座，专项检测组件串号铭牌、逆变器挂墙规范、支架防锈接地、并网箱接线与跨户套图拦截。',
      sampleSlots: ['组件铭牌串号', '逆变器安装全景', '直流汇流箱接线', '并网箱空开特写', '屋顶支架倾角全景', '防雷接地扁铁焊点', '线缆穿管走向', '电表并网接入点'],
      ruleHighlights: ['逆变器 SN 与并网单逐位比对', '支架防雷接地焊点与防腐漆识别', '航拍/屋顶全景防跨户历史套图', '并网电压与接地电阻表读数核验']
    },
    {
      id: 'energy_storage',
      name: '工商业储能施工验收',
      status: '行业规则包就绪',
      slotsCount: 16,
      rulesCount: 48,
      connector: '储能交付平台 · 旁路接口',
      brandPack: '工商业柜式储能验收口径 v1.6',
      summary: '针对电池簇柜体间距、消防管路与温感探头、高压母排力矩标识、接地铜排与隐蔽工程留痕进行全套复核。',
      sampleSlots: ['储能柜铭牌编码', '安全消防间距全景', '电池簇高压线束', 'PCS 变流器接线', '消防气瓶压力表', '防雷接地铜排', '配电室并网柜全景', '竣工验收签字单'],
      ruleHighlights: ['消防安全间距与警示牌合规识别', '高低压电缆耐压标识与力矩划线复核', '隐蔽工程时间水印与经纬度连续性核查', '跨项目历史套图与翻拍拦截']
    },
    {
      id: 'wind_tower',
      name: '风电与通信基站巡检',
      status: '行业规则包就绪',
      slotsCount: 12,
      rulesCount: 36,
      connector: '运检工单平台 · 旁路接口',
      brandPack: '高空/基站定检通用口径 v1.5',
      summary: '覆盖塔筒螺栓力矩标记、机舱防雷接地、天线方位角与抱杆紧固、安全作业防护留痕与虚假巡检旧图拦截。',
      sampleSlots: ['站点标识铭牌', '机舱接地铜排', '螺栓力矩防松线', '抱杆天线方位角', '机柜电源防雷器', '蓄电池组接线', '馈线防水密封处理', '巡检签字记录单'],
      ruleHighlights: ['历史巡检旧图复交毫秒级穿透拦截', '螺栓防松红线错位与锈蚀视觉识别', '防雷器状态窗口与仪表读数自动提取', '高空/偏远站址经纬度时空一致性校验']
    }
  ],

  slotMeta: [
    { key: '设备编号', file: '01_设备编号.jpg', cat: '高危核心' },
    { key: '电缆型号标识', file: '02_电缆型号标识.jpg', cat: '高危核心' },
    { key: '电源点及接地点', file: '03_电源点及接地点.jpg', cat: '跨槽联审' },
    { key: '电源取电点', file: '04_电源取电点.jpg', cat: '跨槽联审' },
    { key: '漏保接线照', file: '05_漏保接线照.jpg', cat: '施工工艺' },
    { key: '电压测试及接地电阻测试', file: '06_电压测试及接地电阻测试.jpg', cat: '仪表核验' },
    { key: '充电测试照', file: '07_充电测试照.jpg', cat: '完工验证' },
    { key: '设备亮灯照', file: '08_设备亮灯照.jpg', cat: '完工验证' },
    { key: '线路走向照', file: '09_线路走向照.jpg', cat: '施工工艺' },
    { key: '人桩合影', file: '10_人桩合影.jpg', cat: '现场实证' },
    { key: '安装环境照', file: '11_安装环境照.jpg', cat: '现场实证' }
  ],

  orders: [
    {
      id: 'I202612180142',
      assetDir: 'case01',
      vinMasked: 'LFMAS14U****7571',
      deviceCode: 'OYF0725505Z6097',
      ocrCode: 'OYF0725505Z6097',
      reportCode: 'OYF0725505Z6097',
      brand: '7kW 交流桩 · 蓝标口径',
      region: '华东二区 · 苏南',
      team: '恒捷工程安装组',
      submittedAt: '2026-12-18 14:22',
      elapsedSec: '3.6s',
      grade: 'red',
      status: 'pending',
      score: 2.1,
      fraudFlag: false,
      defaultSlot: '设备编号',
      summary: '命中硬性一票否决（D01）：设备铭牌照中主机仍处于充气气柱袋与纸箱包装内，疑似未安装摆拍，禁止放行。',
      tags: [{ code: 'D01', text: '未拆包装膜摆拍', level: 'red' }],
      dims: [
        { name: '槽位齐套性', score: 5.0 },
        { name: '画面清晰度', score: 4.5 },
        { name: '施工合规度', score: 1.5 },
        { name: '防伪真实性', score: 2.4 }
      ],
      slotStatus: {
        '设备编号': { grade: 'red', note: 'D01 气柱袋未拆' },
        '电缆型号标识': { grade: 'green', note: '标识完整' },
        '电源点及接地点': { grade: 'green', note: '全景齐全' },
        '电源取电点': { grade: 'green', note: '核验通过' },
        '漏保接线照': { grade: 'green', note: '接线规范' },
        '电压测试及接地电阻测试': { grade: 'green', note: '读数合规' },
        '充电测试照': { grade: 'green', note: '核验通过' },
        '设备亮灯照': { grade: 'green', note: '核验通过' },
        '线路走向照': { grade: 'green', note: '核验通过' },
        '人桩合影': { grade: 'green', note: '核验通过' },
        '安装环境照': { grade: 'green', note: '核验通过' }
      },
      bboxes: {
        '设备编号': [
          { x: 69, y: 4, w: 29, h: 90, level: 'red', label: 'D01 · 透明充气包装袋未拆除' },
          { x: 1, y: 2, w: 20, h: 52, level: 'red', label: 'D01 · 纸箱及包装膜残留' },
          { x: 39, y: 15, w: 25, h: 11, level: 'green', label: '铭牌编号 OYF0725505Z6097', pos: 'bottom' }
        ]
      },
      evidences: [
        {
          code: 'D01',
          level: 'red',
          slot: '设备编号',
          title: '检测到未拆封充气气柱袋与纸箱背景',
          detail: '主机两侧出现完整透明充气缓冲袋及瓦楞纸箱，左侧可见未展开盘绕黑缆，不符合「上墙安装完成后拍摄铭牌」验收标准。',
          ocr: '端侧识别：OYF0725505Z6097（与工单 15 位完全一致）',
          vlm: '独立裁判：判定为未上墙摆拍（置信度 98.4%），触发硬性一票否决'
        },
        {
          code: 'Q00',
          level: 'green',
          slot: '其余 10 类槽位',
          title: '齐套性、清晰度与全库查重均达标',
          detail: '11 类施工附件全部齐全且可正常解码，历史视觉指纹库未检出跨单套图复用。',
          ocr: '端侧初筛：0 损坏、0 虚焦、0 残余第三方水印',
          vlm: '独立裁判：其余槽位合规，只需针对设备编号照定点退回重拍'
        }
      ],
      rejectDraft: '【设备编号照不合规】充电桩机身周围仍留有透明充气包装袋与纸箱，疑似安装前摆拍。请确认设备完成上墙安装并拆除全部包装材料后，在同一施工现场重新正对拍摄清晰的机身铭牌照提交。'
    },
    {
      id: 'I202612180159',
      assetDir: 'case02',
      vinMasked: 'LFMAS14U****3408',
      deviceCode: 'OYF0725729Z6243',
      ocrCode: 'OYF0725729Z6243',
      reportCode: 'OYF0725729Z6243',
      brand: '7kW 交流桩 · 蓝标口径',
      region: '华中一区 · 长沙',
      team: '启明新能源工程队',
      submittedAt: '2026-12-18 15:08',
      elapsedSec: '3.1s',
      grade: 'red',
      status: 'pending',
      score: 1.4,
      fraudFlag: true,
      defaultSlot: '电缆型号标识',
      compare: {
        slot: '电缆型号标识',
        currentTitle: '当前单 · I202612180159',
        currentMeta: '2026-12-18 15:08 提交 · 启明新能源工程队',
        histTitle: '历史单 · I202609220814（87天前）',
        histMeta: '2026-09-22 11:40 已结案 · 跨车架号复用',
        histImg: 'assets/case02_hist/02_电缆型号标识.jpg',
        similarity: '99.6%',
        mad: '0.13'
      },
      summary: '触发全库反作弊红灯（F01）：电缆型号标识照虽字迹清晰，但视觉指纹穿透历史库命中 87 天前已结案异单原图，相似度 99.6%。',
      tags: [
        { code: 'F01', text: '跨单历史套图 99.6%', level: 'red' },
        { code: '反作弊', text: '疑似一图多用', level: 'red' }
      ],
      dims: [
        { name: '槽位齐套性', score: 5.0 },
        { name: '画面清晰度', score: 4.8 },
        { name: '施工合规度', score: 4.2 },
        { name: '防伪真实性', score: 1.0 }
      ],
      slotStatus: {
        '设备编号': { grade: 'green', note: '编码一致' },
        '电缆型号标识': { grade: 'red', note: 'F01 跨单套图' },
        '电源点及接地点': { grade: 'green', note: '全景齐全' },
        '电源取电点': { grade: 'green', note: '核验通过' },
        '漏保接线照': { grade: 'green', note: '接线规范' },
        '电压测试及接地电阻测试': { grade: 'green', note: '读数合规' },
        '充电测试照': { grade: 'green', note: '核验通过' },
        '设备亮灯照': { grade: 'green', note: '核验通过' },
        '线路走向照': { grade: 'green', note: '核验通过' },
        '人桩合影': { grade: 'green', note: '核验通过' },
        '安装环境照': { grade: 'green', note: '核验通过' }
      },
      bboxes: {
        '电缆型号标识': [
          { x: 12, y: 15, w: 76, h: 72, level: 'red', label: 'F01 · 跨单同源视觉指纹命中（99.6%）' }
        ],
        '设备编号': [
          { x: 24, y: 18, w: 62, h: 12, level: 'green', label: '铭牌核验通过 OYF0725729Z6243' }
        ]
      },
      evidences: [
        {
          code: 'F01',
          level: 'red',
          slot: '电缆型号标识',
          title: '全库历史视觉查重命中（跨单间隔 87 天）',
          detail: '尽管本次提交修改了文件名并重新生成时间水印，但盘缆弧度、蓝色地面高光及「ZC-YJV 3×6mm² 长沙恒飞电缆有限公司」喷码位置与 2026-09-22 历史已结单 I202609220814 完全同源。',
          ocr: '线缆印字：ZC-YJV / 3×6mm² / 长沙恒飞电缆（单图合规）',
          vlm: '视觉指纹雷达：上部 70% 主体特征 RGB 均值差 0.13，判定为跨单套图复用'
        },
        {
          code: 'D00',
          level: 'green',
          slot: '设备编号',
          title: '铭牌清晰正对且 15 位编号完全匹配',
          detail: '设备编号 OYF0725729Z6243 与工单及报告登记一致，无包装残留。',
          ocr: '端侧识别：OYF0725729Z6243',
          vlm: '独立裁判：已拆除包装、铭牌完整清晰'
        }
      ],
      rejectDraft: '【反作弊风控拦截 · 疑似历史套图】本单提交的「电缆型号标识」照片经全库核验，与历史已结工单 I202609220814 照片高度同源（非本单施工现场原图）。请退回施工队核实真实用料并补拍本单实际敷设电缆清晰照片，同时已记录至施工队风控台账。'
    },
    {
      id: 'I202612180168',
      assetDir: 'case03',
      vinMasked: 'LFMAS14U****9970',
      deviceCode: 'OYF0725812Z5050',
      ocrCode: 'OYF0725812Z5050',
      reportCode: 'OYF0725812Z5058',
      brand: '7kW 交流桩 · 蓝标口径',
      region: '华南一区 · 佛山',
      team: '顺达快装服务部',
      submittedAt: '2026-12-18 15:41',
      elapsedSec: '4.1s',
      grade: 'red',
      status: 'pending',
      score: 1.8,
      fraudFlag: false,
      defaultSlot: '电缆型号标识',
      summary: '命中多项硬性红灯（C01 ＋ D01 ＋ Q15）：电缆照仅拍到米数「137m」无 YJV 型号与厂牌；铭牌照坐在纸箱上摆拍；报告手写编号末位与工单不符。',
      tags: [
        { code: 'C01', text: '线缆仅拍米数缺型号', level: 'red' },
        { code: 'D01', text: '纸箱未上墙摆拍', level: 'red' },
        { code: 'R02', text: '报告末位错写', level: 'red' }
      ],
      dims: [
        { name: '槽位齐套性', score: 4.8 },
        { name: '画面清晰度', score: 4.3 },
        { name: '施工合规度', score: 1.4 },
        { name: '防伪真实性', score: 2.2 }
      ],
      slotStatus: {
        '设备编号': { grade: 'red', note: 'D01 纸箱摆拍' },
        '电缆型号标识': { grade: 'red', note: 'C01 仅见 137m' },
        '电源点及接地点': { grade: 'green', note: '全景齐全' },
        '电源取电点': { grade: 'green', note: '核验通过' },
        '漏保接线照': { grade: 'green', note: '接线规范' },
        '电压测试及接地电阻测试': { grade: 'green', note: '读数合规' },
        '充电测试照': { grade: 'green', note: '核验通过' },
        '设备亮灯照': { grade: 'green', note: '核验通过' },
        '线路走向照': { grade: 'green', note: '核验通过' },
        '人桩合影': { grade: 'green', note: '核验通过' },
        '安装环境照': { grade: 'green', note: '核验通过' }
      },
      bboxes: {
        '电缆型号标识': [
          { x: 43, y: 45, w: 12, h: 12, level: 'red', label: 'C01 · 仅见米标 137m，缺失 YJV 与厂牌' }
        ],
        '设备编号': [
          { x: 2, y: 18, w: 20, h: 78, level: 'red', label: 'D01 · 瓦楞纸箱与地面未安装状态' },
          { x: 70, y: 20, w: 26, h: 70, level: 'red', label: 'D01 · 背景见纸箱与施工鞋，未上墙', pos: 'bottom' }
        ]
      },
      evidences: [
        {
          code: 'C01',
          level: 'red',
          slot: '电缆型号标识',
          title: '线身仅见米标「137m」，缺失型号、截面与厂牌',
          detail: '验收要求线缆照同时清晰露出 YJV 型号、芯数截面（如 3×6mm²）及生产厂牌，本图竖起线端仅有米数喷码。',
          ocr: '端侧识别：仅检出米标 [137m]，YJV=[] / 规格=[] / 厂牌=[]',
          vlm: '独立裁判：成盘黑缆平放地面，未能辨识任何型号与厂家印字，判红拦截'
        },
        {
          code: 'D01',
          level: 'red',
          slot: '设备编号',
          title: '充电桩置于纸箱上摆拍，且报告手写末位不符',
          detail: '设备编号照背景可见完整瓦楞纸箱及人物站立地面；另核查安装报告手写设备码末位写作「8」，与铭牌「0」冲突。',
          ocr: '工单/铭牌：OYF0725812Z5050 ｜ 报告手写：OYF0725812Z5058（第 15 位差异）',
          vlm: '独立裁判：双重不合规，建议一次列清缺陷退回，避免二次返工'
        }
      ],
      rejectDraft: '【多项不合规一次性退回】1. 电缆型号标识照仅拍到「137m」米标，未见 YJV 型号、3×6 规格及厂牌印字，请重拍清晰线身喷码；2. 设备编号照处于纸箱未上墙状态，请安装完成后重拍；3. 安装报告手写设备编号末位（8）与实际铭牌（0）不符，请更正后重新提交。'
    },
    {
      id: 'I202612180174',
      assetDir: 'case04',
      vinMasked: 'LFMAS14U****3302',
      deviceCode: 'OYF0724D27Z6087',
      ocrCode: 'OYF0724D27Z6087',
      reportCode: 'OYF0724D27Z6087',
      brand: '7kW 交流桩 · 蓝标口径',
      region: '华东一区 · 杭州',
      team: '安途充建服务商',
      submittedAt: '2026-12-18 16:05',
      elapsedSec: '3.8s',
      grade: 'red',
      status: 'pending',
      score: 2.3,
      fraudFlag: false,
      defaultSlot: '电源点及接地点',
      summary: '跨槽位电源联审红灯（P01）：两槽均未拍到取电接线全景，仅上传封闭智能电能表正脸特写（底部端盖带铅封），无法核实取电安全。',
      tags: [{ code: 'P01', text: '仅拍电表缺取电全景', level: 'red' }],
      dims: [
        { name: '槽位齐套性', score: 5.0 },
        { name: '画面清晰度', score: 4.7 },
        { name: '施工合规度', score: 1.8 },
        { name: '防伪真实性', score: 3.9 }
      ],
      slotStatus: {
        '设备编号': { grade: 'amber', note: '背景疑似纸箱待核' },
        '电缆型号标识': { grade: 'green', note: '标识完整' },
        '电源点及接地点': { grade: 'red', note: 'P01 仅电表无接线' },
        '电源取电点': { grade: 'amber', note: 'P02 缺全景互补' },
        '漏保接线照': { grade: 'green', note: '接线规范' },
        '电压测试及接地电阻测试': { grade: 'green', note: '读数合规' },
        '充电测试照': { grade: 'green', note: '核验通过' },
        '设备亮灯照': { grade: 'green', note: '核验通过' },
        '线路走向照': { grade: 'green', note: '核验通过' },
        '人桩合影': { grade: 'green', note: '核验通过' },
        '安装环境照': { grade: 'green', note: '核验通过' }
      },
      bboxes: {
        '电源点及接地点': [
          { x: 8, y: 68, w: 84, h: 27, level: 'red', label: 'P01 · 电能表下端盖封闭带铅封，未见取电空开与接线全景' }
        ],
        '设备编号': [
          { x: 78, y: 20, w: 20, h: 68, level: 'amber', label: 'D03 · 右侧边缘疑似未移除包装纸箱，建议核看' }
        ]
      },
      evidences: [
        {
          code: 'P01',
          level: 'red',
          slot: '电源点及接地点 ＋ 电源取电点（两槽联审）',
          title: '仅见封闭智能电能表正脸，缺少空开与接线全景',
          detail: '系统自动将「电源取电点」与「电源点及接地点」并看联审：当前照片为 DDZY1513-D 单相电表特写，底部接线盖带铅封且无下游空开进出线全景，不能补足合规取电证明。',
          ocr: '端侧识别：DDZY1513-D 单相费控智能电能表（NO.810003557254）',
          vlm: '独立裁判：两槽均未检出有效取电接线全景，触发 P01 组合判红'
        },
        {
          code: 'D03',
          level: 'amber',
          slot: '设备编号',
          title: '背景边缘疑似纸箱阴影，提示人工顺带复核',
          detail: '设备编号 OYF0724D27Z6087 清晰一致，但主机右侧虚化背景疑似瓦楞纸箱，建议退回补拍电源时一并提醒确认上墙状态。',
          ocr: '端侧识别：OYF0724D27Z6087（一致）',
          vlm: '独立裁判：低风险提示，不单独构成否决'
        }
      ],
      rejectDraft: '【电源点及接地点不合规】当前仅提交了封闭式智能电能表正面特写，未体现充电桩实际取电空开、进出线及接地端子全景。请在配电箱开盖状态下补拍清晰的电源取电点及接地接线全景照后重新提交。'
    },
    {
      id: 'I202612180183',
      assetDir: 'case05',
      vinMasked: 'LFMAS14U****2600',
      deviceCode: 'OYF0725606Z6278',
      ocrCode: 'OYF0725606Z6278',
      reportCode: 'OYF0725606Z6278',
      brand: '7kW 交流桩 · 蓝标口径',
      region: '西南一区 · 成都',
      team: '蜀通智充安装队',
      submittedAt: '2026-12-18 16:30',
      elapsedSec: '3.3s',
      grade: 'amber',
      status: 'pending',
      score: 3.9,
      fraudFlag: false,
      defaultSlot: '设备编号',
      summary: '边缘存疑转黄灯复核（Q03）：主体 11 槽齐套且无作弊风险，但铭牌中下部出现强闪光灯反光点，防误杀机制主动推入人工 3 秒确认。',
      tags: [{ code: 'Q03', text: '局部反光待人工确认', level: 'amber' }],
      dims: [
        { name: '槽位齐套性', score: 5.0 },
        { name: '画面清晰度', score: 3.6 },
        { name: '施工合规度', score: 4.5 },
        { name: '防伪真实性', score: 4.8 }
      ],
      slotStatus: {
        '设备编号': { grade: 'amber', note: 'Q03 局部强反光' },
        '电缆型号标识': { grade: 'green', note: '双证核验通过' },
        '电源点及接地点': { grade: 'green', note: '箱内多路空开全景' },
        '电源取电点': { grade: 'green', note: '核验通过' },
        '漏保接线照': { grade: 'green', note: '接线规范' },
        '电压测试及接地电阻测试': { grade: 'green', note: '读数合规' },
        '充电测试照': { grade: 'green', note: '核验通过' },
        '设备亮灯照': { grade: 'green', note: '核验通过' },
        '线路走向照': { grade: 'green', note: '核验通过' },
        '人桩合影': { grade: 'green', note: '核验通过' },
        '安装环境照': { grade: 'green', note: '核验通过' }
      },
      bboxes: {
        '设备编号': [
          { x: 36, y: 50, w: 20, h: 14, level: 'amber', label: 'Q03 · 闪光灯局部反光（未遮挡核心编码区）' },
          { x: 64, y: 8, w: 25, h: 6, level: 'green', label: '编码清晰 OYF0725606Z6278' }
        ]
      },
      evidences: [
        {
          code: 'Q03',
          level: 'amber',
          slot: '设备编号',
          title: '铭牌执行标准区域存在局部高光反光点',
          detail: '核心设备编号（OYF0725606Z6278）与 SIM 卡号清晰可读，但铭牌中下部受手机补光灯直射形成圆形高光斑。按防误杀红线，系统不直接退回，推送人工肉眼 3 秒确认即可放行。',
          ocr: '端侧识别：OYF0725606Z6278（15 位全匹配）',
          vlm: '独立裁判：综合得分 3.9（略低于自动放行线 4.0），建议人工复核放行'
        }
      ],
      rejectDraft: '【如需退回参考】设备编号铭牌照片中下部存在补光灯反光，如品牌方抽检口径从严，请调整拍摄角度避开反光后重拍。'
    },
    {
      id: 'I202612180196',
      assetDir: 'case06',
      vinMasked: 'LFMAS14U****4502',
      deviceCode: 'OYF0724919Z6169',
      ocrCode: 'OYF0724919Z6169',
      reportCode: 'OYF0724919Z6169',
      brand: '7kW 交流桩 · 蓝标口径',
      region: '华东一区 · 上海',
      team: '联诚示范施工队',
      submittedAt: '2026-12-18 17:02',
      elapsedSec: '2.9s',
      grade: 'green',
      status: 'pending',
      score: 4.9,
      fraudFlag: false,
      defaultSlot: '设备编号',
      summary: '高置信绿灯通过：11 类必传槽位齐套、铭牌正对清晰、线缆四要素（ZC-YJV / 3×6mm² / 上海起帆）齐全、配电箱取电全景规范、全库查重无异常。',
      tags: [{ code: 'PASS', text: '全项达标 · 建议放行', level: 'green' }],
      dims: [
        { name: '槽位齐套性', score: 5.0 },
        { name: '画面清晰度', score: 4.9 },
        { name: '施工合规度', score: 4.9 },
        { name: '防伪真实性', score: 4.9 }
      ],
      slotStatus: {
        '设备编号': { grade: 'green', note: '正对清晰无遮挡' },
        '电缆型号标识': { grade: 'green', note: 'YJV/3×6/起帆齐全' },
        '电源点及接地点': { grade: 'green', note: '多路空开套管规范' },
        '电源取电点': { grade: 'green', note: '核验通过' },
        '漏保接线照': { grade: 'green', note: '接线规范' },
        '电压测试及接地电阻测试': { grade: 'green', note: '读数合规' },
        '充电测试照': { grade: 'green', note: '核验通过' },
        '设备亮灯照': { grade: 'green', note: '核验通过' },
        '线路走向照': { grade: 'green', note: '核验通过' },
        '人桩合影': { grade: 'green', note: '核验通过' },
        '安装环境照': { grade: 'green', note: '核验通过' }
      },
      bboxes: {
        '设备编号': [
          { x: 26, y: 15, w: 66, h: 12, level: 'green', label: '编码三方一致 OYF0724919Z6169' }
        ],
        '电缆型号标识': [
          { x: 30, y: 1, w: 58, h: 72, level: 'green', label: 'ZC-YJV · 3×6mm² · 上海起帆电缆股份有限公司' }
        ],
        '电源点及接地点': [
          { x: 18, y: 10, w: 64, h: 72, level: 'green', label: '空开进出线与线号管全景清晰合规' }
        ]
      },
      evidences: [
        {
          code: 'PASS',
          level: 'green',
          slot: '全套 11 类施工附件 ＋ 报告核验',
          title: '所有硬性指标与全库反作弊检查 100% 通过',
          detail: '铭牌正对清晰无包装膜；线缆清晰露出 ZC-YJV、0.6/1kV、3×6mm² 及上海起帆厂牌；电源点配电箱空开及线号套管全景规范；跨单指纹库相似度最高仅 21.4%（安全）。',
          ocr: '端侧识别：OYF0724919Z6169 ｜ ZC-YJV 3×6mm² 上海起帆',
          vlm: '独立裁判：综合得分 4.9 / 5.0，归入绿灯批量放行队列'
        }
      ],
      rejectDraft: '该工单各项指标均已高置信度通过，无需退回，可直接确认或随绿灯队列一键批量放行。'
    },
    {
      id: 'I202612180205',
      assetDir: 'case07',
      vinMasked: 'LFMAS14U****0073',
      deviceCode: 'OYF0724915Z6108',
      ocrCode: 'OYF0724915Z6108',
      reportCode: 'OYF0724915Z6108',
      brand: '7kW 交流桩 · 蓝标口径',
      region: '华北一区 · 天津',
      team: '冀北新能源交付队',
      submittedAt: '2026-12-18 17:19',
      elapsedSec: '3.0s',
      grade: 'green',
      status: 'pending',
      score: 4.8,
      fraudFlag: false,
      defaultSlot: '设备编号',
      summary: '高置信绿灯通过：户外保护箱已就位、铭牌编号清晰一致、线缆与取电全景均满足验收标准，可一键批量放行。',
      tags: [{ code: 'PASS', text: '全项达标 · 建议放行', level: 'green' }],
      dims: [
        { name: '槽位齐套性', score: 5.0 },
        { name: '画面清晰度', score: 4.8 },
        { name: '施工合规度', score: 4.8 },
        { name: '防伪真实性', score: 4.8 }
      ],
      slotStatus: {
        '设备编号': { grade: 'green', note: '编号清晰无包装' },
        '电缆型号标识': { grade: 'green', note: '标识完整' },
        '电源点及接地点': { grade: 'green', note: '全景齐全' },
        '电源取电点': { grade: 'green', note: '核验通过' },
        '漏保接线照': { grade: 'green', note: '接线规范' },
        '电压测试及接地电阻测试': { grade: 'green', note: '读数合规' },
        '充电测试照': { grade: 'green', note: '核验通过' },
        '设备亮灯照': { grade: 'green', note: '核验通过' },
        '线路走向照': { grade: 'green', note: '核验通过' },
        '人桩合影': { grade: 'green', note: '核验通过' },
        '安装环境照': { grade: 'green', note: '核验通过' }
      },
      bboxes: {
        '设备编号': [
          { x: 32, y: 27, w: 32, h: 12, level: 'green', label: '编码三方一致 OYF0724915Z6108' }
        ]
      },
      evidences: [
        {
          code: 'PASS',
          level: 'green',
          slot: '全套 11 类施工附件',
          title: '高置信度合规，满足一键批量放行条件',
          detail: '设备编号 OYF0724915Z6108 三方完全一致，保护箱现场环境真实，全库视觉指纹查重未命中历史复用。',
          ocr: '端侧识别：OYF0724915Z6108',
          vlm: '独立裁判：综合得分 4.8 / 5.0，归入绿灯批量放行队列'
        }
      ],
      rejectDraft: '该工单各项指标均已高置信度通过，无需退回，可直接确认或随绿灯队列一键批量放行。'
    }
  ],

  fraudCases: [
    {
      id: 'FC-01',
      type: '跨单历史套图（一图多用）',
      orderId: 'I202612180159',
      histOrderId: 'I202609220814',
      daysGap: '87 天',
      similarity: '99.6%',
      mad: '0.13',
      slot: '电缆型号标识',
      team: '启明新能源工程队 · 华中一区',
      leftImg: 'assets/case02/02_电缆型号标识.jpg',
      rightImg: 'assets/case02_hist/02_电缆型号标识.jpg',
      leftCaption: '当前待审单 I202612180159（新文件名 · 新时间水印）',
      rightCaption: '历史已结单 I202609220814（2026-09-22 已归档原单）',
      finding: '算法穿透文件名与水印重贴，提取上部 70% 视觉指纹对比，盘缆轨迹、喷码位置及蓝底反光完全重合，确认属于跨车架号历史套图复用。'
    },
    {
      id: 'FC-02',
      type: '未拆封摆拍（虚假完工风险）',
      orderId: 'I202612180142',
      histOrderId: '规则库 D01 拦截',
      daysGap: '实时拦截',
      similarity: '98.4%',
      mad: '包装特征',
      slot: '设备编号',
      team: '恒捷工程安装组 · 华东二区',
      leftImg: 'assets/case01/01_设备编号.jpg',
      rightImg: 'assets/case06/01_设备编号.jpg',
      leftCaption: '待审异常图：气柱袋与纸箱未拆除（未上墙摆拍）',
      rightCaption: '合规标杆对照：已拆除包装完成上墙安装',
      finding: '识别到透明充气缓冲袋与瓦楞纸箱背景，属于典型未完成施工提前摆拍交单，实时拦在结算前。'
    },
    {
      id: 'FC-03',
      type: '封闭电表凑数（关键取电项缺失）',
      orderId: 'I202612180174',
      histOrderId: '跨槽联审 P01',
      daysGap: '实时拦截',
      similarity: '96.2%',
      mad: '场景判定',
      slot: '电源点及接地点',
      team: '安途充建服务商 · 华东一区',
      leftImg: 'assets/case04/03_电源点及接地点.jpg',
      rightImg: 'assets/case06/03_电源点及接地点.jpg',
      leftCaption: '待审异常图：仅拍封闭电表正脸，无取电空开与接线',
      rightCaption: '合规标杆对照：配电箱空开进出线与线号全景清晰',
      finding: '跨「电源取电点」与「电源点及接地点」双槽联审，未检出任何取电接线全景，防止施工私接或虚报线长隐患。'
    }
  ],

  teamRiskRank: [
    { team: '启明新能源工程队', region: '华中一区', total: 142, rejectRate: '18.3%', dupCount: 4, topIssue: '跨单套图复用 / 线缆缺厂牌', level: 'red' },
    { team: '顺达快装服务部', region: '华南一区', total: 196, rejectRate: '14.8%', dupCount: 2, topIssue: '纸箱未上墙摆拍 / 仅拍米标', level: 'red' },
    { team: '恒捷工程安装组', region: '华东二区', total: 228, rejectRate: '10.1%', dupCount: 1, topIssue: '未拆包装气柱袋 / 报告漏签', level: 'amber' },
    { team: '安途充建服务商', region: '华东一区', total: 184, rejectRate: '8.7%', dupCount: 0, topIssue: '电源槽位仅拍电表缺全景', level: 'amber' },
    { team: '联诚示范施工队', region: '华东一区', total: 264, rejectRate: '2.3%', dupCount: 0, topIssue: '偶发夜间补光轻微反光', level: 'green' }
  ],

  rulesConfig: [
    { code: 'D01', group: '铭牌编号', name: '包装膜 / 气柱袋 / 纸箱未拆摆拍拦截', desc: '核查桩体两侧与背景，杜绝未上墙提前摆拍', mode: 'red' },
    { code: 'D05', group: '铭牌编号', name: '铭牌编号与工单/报告三方逐位核验', desc: '15 位桩码逐字符比对，差异精确到具体字符位', mode: 'red' },
    { code: 'C01', group: '电缆标识', name: 'YJV 型号 ＋ 芯数截面 ＋ 厂牌双证互核', desc: '端侧识别与视觉抄读互相印证，拦截仅拍米数', mode: 'red' },
    { code: 'P01', group: '电源全景', name: '电源取电点与接地点跨槽位组合联审', desc: '两槽并看，拦截仅拍封闭电表特写或无接线空开', mode: 'red' },
    { code: 'F01', group: '全库反作弊', name: '跨批次 / 跨车架号历史视觉指纹查重', desc: '抗改名、抗重贴水印、抗轻微裁剪，毫秒锁定历史原单', mode: 'red' },
    { code: 'Q03', group: '防误杀缓冲', name: '局部反光 / 轻微倾斜 / 读数分歧降级复核', desc: '不直接退回施工队，归入黄灯由人工 3 秒确认', mode: 'amber' },
    { code: 'F03', group: '全库反作弊', name: '水印经纬度与派单安装地址距离偏离预警', desc: '超过阈值（默认 5 km）自动标黄/标红推送核查', mode: 'amber' }
  ]
};
