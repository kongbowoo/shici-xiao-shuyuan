const originalPoems = [
  ['goose','咏鹅','唐 · 骆宾王',1,'观察动物','鹅，鹅，鹅|曲项向天歌|白毛浮绿水|红掌拨清波','鹅啊，鹅啊，鹅啊！|弯着脖子朝天空歌唱。|洁白的羽毛浮在碧绿的水面上。|红色的脚掌划动清清的水波。','曲项，弯着脖子。拨，划动。',3,'鹅用什么拨动清波？','红色脚掌|白色羽毛|弯弯脖子'],
  ['moon','静夜思','唐 · 李白',1,'思念故乡','床前明月光|疑是地上霜|举头望明月|低头思故乡','明亮的月光洒在床前。|我一时以为那是地上的白霜。|抬头看着天上的明月。|低下头，想起了家乡。','疑，好像、以为。举头，抬头。',3,'最后一句写出了诗人怎样的心情？','思念家乡|害怕天黑|盼望下雪'],
  ['spring','春晓','唐 · 孟浩然',1,'春日景色','春眠不觉晓|处处闻啼鸟|夜来风雨声|花落知多少','春天睡得香，不知不觉天亮了。|到处都听见鸟儿在叫。|想起昨夜听到的风雨声。|不知道花儿落了多少。','晓，天刚亮。闻，听见。',1,'诗人醒来后听见了什么？','鸟叫声|流水声|钟声'],
  ['tower','登鹳雀楼','唐 · 王之涣',2,'登高望远','白日依山尽|黄河入海流|欲穷千里目|更上一层楼','夕阳沿着山边慢慢落下。|黄河奔流，汇向大海。|想要看到更远的地方。|就再登上一层楼。','穷，尽、到尽头。更，再。',3,'诗人怎样才能看得更远？','再登一层楼|走到河岸边|等到天亮'],
  ['willow','咏柳','唐 · 贺知章',2,'春日景色','碧玉妆成一树高|万条垂下绿丝绦|不知细叶谁裁出|二月春风似剪刀','高高的柳树仿佛用碧玉装扮而成。|无数条垂下的柳枝像绿色的丝带。|不知道是谁裁出了细细的柳叶。|原来早春的风就像一把剪刀。','丝绦，用丝编成的带子。二月，这里指农历二月。',3,'诗人把春风比作什么？','剪刀|丝带|碧玉'],
  ['waterfall','望庐山瀑布','唐 · 李白',2,'山水风光','日照香炉生紫烟|遥看瀑布挂前川|飞流直下三千尺|疑是银河落九天','阳光照在香炉峰上，升起紫色的烟霞。|远远望去，瀑布像一条大河悬挂在山前。|水流从极高处飞奔而下。|仿佛是银河从高高的天空落下来。','香炉，指香炉峰。三千尺用夸张写出瀑布之高。',3,'诗人想象瀑布像什么？','从天而落的银河|飘过山头的白云|铺在地上的白霜'],
  ['maple','山行','唐 · 杜牧',3,'秋日景色','远上寒山石径斜|白云生处有人家|停车坐爱枫林晚|霜叶红于二月花','石头小路斜斜地伸向深秋的山上。|白云升起的地方有人家。|因为喜爱傍晚的枫林，我停下车来。|经霜的枫叶比早春的花还要红。','石径，石头小路。坐，因为。',3,'诗人为什么停车？','喜爱傍晚的枫林|前方的路被堵住|在等白云飘走'],
  ['lake','望洞庭','唐 · 刘禹锡',3,'山水风光','湖光秋月两相和|潭面无风镜未磨|遥望洞庭山水翠|白银盘里一青螺','秋夜的月光与洞庭湖的水光彼此映衬。|湖面没有风，平静得像未经磨拭的镜子。|远望洞庭湖，山水一片青翠。|湖中的小山像白银盘里放着的一枚青螺。','和，和谐。青螺，此处用来比喻湖中的君山。',3,'“白银盘”比喻什么？','月光下的洞庭湖|湖中的君山|天上的明月'],
  ['mountain','题西林壁','宋 · 苏轼',4,'观察与思考','横看成岭侧成峰|远近高低各不同|不识庐山真面目|只缘身在此山中','从正面看是山岭，从侧面看是山峰。|从远处、近处、高处、低处看，样子都不同。|看不清庐山的完整样貌。|只因为自己就在这座山中。','题，题写。缘，因为。',3,'诗中说，看不清庐山全貌的原因是什么？','自己就在山中|山里下了大雨|走得不够远'],
  ['river','宿建德江','唐 · 孟浩然',6,'羁旅思乡','移舟泊烟渚|日暮客愁新|野旷天低树|江清月近人','把小船停在烟雾笼罩的江中小洲旁。|傍晚时，旅人又生出了新的愁绪。|旷野无边，远处的天空仿佛比树还低。|江水清澈，映着的月亮仿佛靠近了人。','宿，过夜。泊，停船。渚，水中的小块陆地。',3,'哪种景象让诗人感到月亮仿佛近在身旁？','清澈江水映着月亮|树林盖住了天空|烟雾围绕着小洲']
].map(([id,title,by,grade,theme,lines,translation,note,blank,prompt,choices]) =>
  ({id,title,by,grade,theme,lines:lines.split('|'),translation:translation.split('|'),note,blank,prompt,choices:choices.split('|')}));

const gradeNames = ['一','二','三','四','五','六','七','八','九'];
const seniorGroups = ['诗','词','曲'];
const stages = {primary:'小学',junior:'初中',senior:'高中'};
function stageOf(grade) {
  return grade<=6 ? 'primary' : grade<=9 ? 'junior' : 'senior';
}
function gradeName(grade) {
  return grade<=9 ? gradeNames[grade-1]+'年级' : '高中 · '+seniorGroups[grade-10];
}
function volumeName(grade, term) {
  return gradeName(grade)+(term ? term+'册' : '');
}
const volumes = [...curriculum,...secondaryCurriculum];
const poems = volumes.flatMap(([grade,term,entries]) =>
  entries.trim().split('\n').map(row=>{
    const [id,title,by,text,summary,note,source] = row.split('|');
    const original = originalPoems.find(poem=>poem.id===id);
    if (original) return {...original,grade,term};
    return {id,title,by,grade,term,lines:text ? text.split('/') : [],summary,note,source};
  })
);
const catalogLink = 'https://www.pep.com.cn/xw/zt/cp/zxxbbgsc/xxsgsc112/202204/t20220406_1976041.html';

const main = document.querySelector('main');
const storageKey = 'shici-school-v1';
function restore() {
  try { return JSON.parse(localStorage.getItem(storageKey)) || {read:[], attempts:[]}; }
  catch { return {read:[], attempts:[]}; }
}
const progress = restore();
function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
  catch { document.querySelector('#storage-note')?.remove(); main.insertAdjacentHTML('afterbegin','<p id="storage-note" role="status">浏览器无法保存记录，本次学习记录将在关闭页面后清除。</p>'); }
}
function heading(title, subtitle) {
  return '<div class="page"><h1 tabindex="-1">'+title+'</h1><p>'+subtitle+'</p></div>';
}
const illustrations = {
  moon: {alt:'月光穿过木窗，照在旅人身前的地面上', caption:'举头望明月，低头思故乡。'},
  sea: {alt:'披着长袍的人立在礁石上，远望海浪与山岛', caption:'水何澹澹，山岛竦峙。'},
  'small-pond': {alt:'一只蜻蜓立在初出水面的尖尖荷叶上', caption:'小荷才露尖尖角，早有蜻蜓立上头。'},
  jianjia: {alt:'秋水岸边的芦苇沾着白露，薄雾笼罩对岸', caption:'蒹葭苍苍，白露为霜。'},
  'spring-river-moon': {alt:'明月从春江与海相接的远处升起，江面泛着月光', caption:'春江潮水连海平，海上明月共潮生。'},
  'red-cliff': {alt:'夕阳下的赤壁江岸，白浪撞向峭壁，远处一叶舟', caption:'乱石穿空，惊涛拍岸，卷起千堆雪。'},
  goose: {alt:'白鹅拨动清水，其中一只伸长脖子仰天鸣叫', caption:'白毛浮绿水，红掌拨清波。'},
  spring: {alt:'春日清晨，两只鸟站在雨后的枝头，花瓣落了一地', caption:'夜来风雨声，花落知多少。'},
  'river-snow': {alt:'雪山之间，一位戴斗笠的渔翁坐在小船上独钓', caption:'孤舟蓑笠翁，独钓寒江雪。'},
  maple: {alt:'霜红的枫叶掩映一条盘山石径，远处云间有人家', caption:'停车坐爱枫林晚，霜叶红于二月花。'},
  beigu: {alt:'初升的太阳照亮宽阔的江面，一叶帆船驶过，远处有飞雁', caption:'潮平两岸阔，风正一帆悬。'},
  'frontier-envoy': {alt:'边塞长河映着圆圆的落日，远处有一道直直升起的孤烟', caption:'大漠孤烟直，长河落日圆。'},
  'shanxi-village': {alt:'山间曲折的小路通往被绿柳和花枝环绕的村落', caption:'山重水复疑无路，柳暗花明又一村。'},
  ascending: {alt:'登高者站在石崖边，落叶飘下，长江滚滚而来', caption:'无边落木萧萧下，不尽长江滚滚来。'},
  'yu-beauty': {alt:'月夜楼台上，一个人远望向东流去的春江', caption:'问君能有几多愁？恰似一江春水向东流。'},
  'slow-song': {alt:'暮色里细雨打在梧桐上，窗边的女子望向雨中，身旁是低垂的黄花', caption:'梧桐更兼细雨，到黄昏、点点滴滴。'},
  willow: {alt:'春水边垂柳初绿，细长柳枝像丝带一样低垂', caption:'碧玉妆成一树高，万条垂下绿丝绦。'},
  waterfall: {alt:'庐山瀑布从紫色山雾间飞流而下，如一道白练', caption:'飞流直下三千尺，疑是银河落九天。'},
  lake: {alt:'月下洞庭湖平静如盘，青翠小岛静卧在湖面', caption:'遥望洞庭山水翠，白银盘里一青螺。'},
  'dusk-river': {alt:'斜阳染红半边江水，岸上草叶凝露，暮空有一弯新月', caption:'一道残阳铺水中，半江瑟瑟半江红。'},
  taishan: {alt:'层云环绕泰山，群鸟飞向高耸的山峰', caption:'荡胸生曾云，决眦入归鸟。'},
  qiantang: {alt:'初春西湖边花草刚长，燕子在水边衔泥，黄莺立在枝头', caption:'几处早莺争暖树，谁家新燕啄春泥。'},
  'autumn-thought': {alt:'黄昏古道上一人牵着瘦马，枯藤老树外有小桥与人家', caption:'枯藤老树昏鸦，小桥流水人家。'},
  'short-song': {alt:'明月与疏星下，诗人执酒杯远望飞过树梢的乌鹊', caption:'月明星稀，乌鹊南飞。'},
  'autumn-mountain': {alt:'月光照进雨后的松林，清泉从石上流过，荷叶间有小船', caption:'明月松间照，清泉石上流。'},
  lantern: {alt:'元宵街上灯火热闹，稍远处灯火渐疏，独立一人', caption:'蓦然回首，那人却在，灯火阑珊处。'},
  tower: {alt:'旅人在楼上远望，夕阳贴着山脊，黄河向远方流去', caption:'白日依山尽，黄河入海流。'},
  plum: {alt:'旧墙角有几枝白梅，在寒冷的冬日开花', caption:'墙角数枝梅，凌寒独自开。'},
  'village-kite': {alt:'春日的杨柳堤边，两个孩子迎着风放纸鸢', caption:'儿童散学归来早，忙趁东风放纸鸢。'},
  'spring-rain': {alt:'春夜落着细雨，小路暗下去，江上的船灯仍亮着', caption:'野径云俱黑，江船火独明。'},
  guanju: {alt:'河中小洲上有一对水鸟，近处漂着一片片荇菜', caption:'关关雎鸠，在河之洲。'},
  'spring-view': {alt:'诗人站在长安城头，眼前草木深密，春花旁有鸟惊飞', caption:'国破山河在，城春草木深。'},
  'crossing-lingding': {alt:'零丁洋风浪中，小船上的人背对画面望向远处山影', caption:'山河破碎风飘絮，身世浮沉雨打萍。'},
  'return-garden': {alt:'诗人回到榆柳掩映的草屋，远处村里飘着炊烟', caption:'暧暧远人村，依依墟里烟。'},
  yueyang: {alt:'诗人倚着岳阳楼栏杆，远望洞庭湖上漂着的一叶小船', caption:'吴楚东南坼，乾坤日夜浮。'},
  'magpie-bridge': {alt:'夜空中的鹊鸟连成一座桥，两个人隔着银河相会', caption:'金风玉露一相逢，便胜却人间无数。'},
  "jiangnan": {"alt": "《江南》的水墨插画", "caption": "江南可采莲，莲叶何田田，"},
  "painting": {"alt": "《画》的水墨插画", "caption": "远看山有色，近听水无声。"},
  "farm-two": {"alt": "《悯农（其二）》的水墨插画", "caption": "锄禾日当午，汗滴禾下土。"},
  "jade-moon": {"alt": "《古朗月行（节选）》的水墨插画", "caption": "小时不识月，呼作白玉盘。"},
  "wind": {"alt": "《风》的水墨插画", "caption": "解落三秋叶，能开二月花。"},
  "wanglun": {"alt": "《赠汪伦》的水墨插画", "caption": "李白乘舟将欲行，忽闻岸上踏歌声。"},
  "hermit": {"alt": "《寻隐者不遇》的水墨插画", "caption": "松下问童子，言师采药去。"},
  "pond-child": {"alt": "《池上》的水墨插画", "caption": "小娃撑小艇，偷采白莲回。"},
  "rooster": {"alt": "《画鸡》的水墨插画", "caption": "头上红冠不用裁，满身雪白走将来。"},
  "fishing-child": {"alt": "《小儿垂钓》的水墨插画", "caption": "蓬头稚子学垂纶，侧坐莓苔草映身。"},
  "night-temple": {"alt": "《夜宿山寺》的水墨插画", "caption": "危楼高百尺，手可摘星辰。"},
  "chile": {"alt": "《敕勒歌》的水墨插画", "caption": "敕勒川，阴山下。"},
  "grass": {"alt": "《赋得古原草送别（节选）》的水墨插画", "caption": "离离原上草，一岁一枯荣。"},
  "lotus-june": {"alt": "《晓出净慈寺送林子方》的水墨插画", "caption": "毕竟西湖六月中，风光不与四时同。"},
  "oriole": {"alt": "《绝句（两个黄鹂鸣翠柳）》的水墨插画", "caption": "两个黄鹂鸣翠柳，一行白鹭上青天。"},
  "farm-one": {"alt": "《悯农（其一）》的水墨插画", "caption": "春种一粒粟，秋收万颗子。"},
  "boat-lamp": {"alt": "《舟夜书所见》的水墨插画", "caption": "月黑见渔灯，孤光一点萤。"},
  "cicada-child": {"alt": "《所见》的水墨插画", "caption": "牧童骑黄牛，歌声振林樾。"},
  "jingwen": {"alt": "《赠刘景文》的水墨插画", "caption": "荷尽已无擎雨盖，菊残犹有傲霜枝。"},
  "night-leaves": {"alt": "《夜书所见》的水墨插画", "caption": "萧萧梧叶送寒声，江上秋风动客情。"},
  "tianmen": {"alt": "《望天门山》的水墨插画", "caption": "天门中断楚江开，碧水东流至此回。"},
  "west-lake": {"alt": "《饮湖上初晴后雨》的水墨插画", "caption": "水光潋滟晴方好，山色空蒙雨亦奇。"},
  "baidi": {"alt": "《早发白帝城》的水墨插画", "caption": "朝辞白帝彩云间，千里江陵一日还。"},
  "lotus-song": {"alt": "《采莲曲》的水墨插画", "caption": "荷叶罗裙一色裁，芙蓉向脸两边开。"},
  "spring-birds": {"alt": "《绝句（迟日江山丽）》的水墨插画", "caption": "迟日江山丽，春风花草香。"},
  "huichong": {"alt": "《惠崇春江晚景》的水墨插画", "caption": "竹外桃花三两枝，春江水暖鸭先知。"},
  "sanqu": {"alt": "《三衢道中》的水墨插画", "caption": "梅子黄时日日晴，小溪泛尽却山行。"},
  "jiangnan-memory": {"alt": "《忆江南》的水墨插画", "caption": "江南好，风景旧曾谙。"},
  "new-year": {"alt": "《元日》的水墨插画", "caption": "爆竹声中一岁除，春风送暖入屠苏。"},
  "qingming": {"alt": "《清明》的水墨插画", "caption": "清明时节雨纷纷，路上行人欲断魂。"},
  "double-nine": {"alt": "《九月九日忆山东兄弟》的水墨插画", "caption": "独在异乡为异客，每逢佳节倍思亲。"},
  "chuzhou": {"alt": "《滁州西涧》的水墨插画", "caption": "独怜幽草涧边生，上有黄鹂深树鸣。"},
  "dalin": {"alt": "《大林寺桃花》的水墨插画", "caption": "人间四月芳菲尽，山寺桃花始盛开。"},
  "tide": {"alt": "《浪淘沙（其七）》的水墨插画", "caption": "八月涛声吼地来，头高数丈触山回。"},
  "deer": {"alt": "《鹿柴》的水墨插画", "caption": "空山不见人，但闻人语响。"},
  "mountain": {"alt": "《题西林壁》的水墨插画", "caption": "横看成岭侧成峰，远近高低各不同。"},
  "snow-plum": {"alt": "《雪梅》的水墨插画", "caption": "梅雪争春未肯降，骚人阁笔费评章。"},
  "change": {"alt": "《嫦娥》的水墨插画", "caption": "云母屏风烛影深，长河渐落晓星沉。"},
  "frontier": {"alt": "《出塞》的水墨插画", "caption": "秦时明月汉时关，万里长征人未还。"},
  "wine": {"alt": "《凉州词（葡萄美酒夜光杯）》的水墨插画", "caption": "葡萄美酒夜光杯，欲饮琵琶马上催。"},
  "summer-hero": {"alt": "《夏日绝句》的水墨插画", "caption": "生当作人杰，死亦为鬼雄。"},
  "dongda": {"alt": "《别董大》的水墨插画", "caption": "千里黄云白日曛，北风吹雁雪纷纷。"},
  "farm-plum": {"alt": "《四时田园杂兴（其二十五）》的水墨插画", "caption": "梅子金黄杏子肥，麦花雪白菜花稀。"},
  "inn": {"alt": "《宿新市徐公店》的水墨插画", "caption": "篱落疏疏一径深，树头新绿未成阴。"},
  "village-family": {"alt": "《清平乐·村居》的水墨插画", "caption": "茅檐低小，溪上青青草。"},
  "flowers-river": {"alt": "《江畔独步寻花》的水墨插画", "caption": "黄师塔前江水东，春光懒困倚微风。"},
  "plum-ode": {"alt": "《卜算子·咏梅》的水墨插画", "caption": "卜算子·咏梅"},
  "bee": {"alt": "《蜂》的水墨插画", "caption": "不论平地与山尖，无限风光尽被占。"},
  "jingting": {"alt": "《独坐敬亭山》的水墨插画", "caption": "众鸟高飞尽，孤云独去闲。"},
  "xinjian": {"alt": "《芙蓉楼送辛渐》的水墨插画", "caption": "寒雨连江夜入吴，平明送客楚山孤。"},
  "border-song": {"alt": "《塞下曲》的水墨插画", "caption": "月黑雁飞高，单于夜遁逃。"},
  "ink-plum": {"alt": "《墨梅》的水墨插画", "caption": "我家洗砚池头树，朵朵花开淡墨痕。"},
  "cicada": {"alt": "《蝉》的水墨插画", "caption": "垂緌饮清露，流响出疏桐。"},
  "qixi": {"alt": "《乞巧》的水墨插画", "caption": "七夕今宵看碧霄，牵牛织女渡河桥。"},
  "show-son": {"alt": "《示儿》的水墨插画", "caption": "死去元知万事空，但悲不见九州同。"},
  "linan": {"alt": "《题临安邸》的水墨插画", "caption": "山外青山楼外楼，西湖歌舞几时休。"},
  "jihai": {"alt": "《己亥杂诗》的水墨插画", "caption": "九州生气恃风雷，万马齐喑究可哀。"},
  "maple-bridge": {"alt": "《枫桥夜泊》的水墨插画", "caption": "月落乌啼霜满天，江枫渔火对愁眠。"},
  "changxiangsi": {"alt": "《长相思·山一程》的水墨插画", "caption": "山一程，水一程。"},
  "fishing-song": {"alt": "《渔歌子》的水墨插画", "caption": "西塞山前白鹭飞，桃花流水鳜鱼肥。"},
  "reading-pond": {"alt": "《观书有感（其一）》的水墨插画", "caption": "半亩方塘一鉴开，天光云影共徘徊。"},
  "reading-boat": {"alt": "《观书有感（其二）》的水墨插画", "caption": "昨夜江边春水生，蒙冲巨舰一毛轻。"},
  "farm-work": {"alt": "《四时田园杂兴（其三十一）》的水墨插画", "caption": "昼出耘田夜绩麻，村庄儿女各当家。"},
  "ice-child": {"alt": "《稚子弄冰》的水墨插画", "caption": "稚子金盆脱晓冰，彩丝穿取当银钲。"},
  "village-evening": {"alt": "《村晚》的水墨插画", "caption": "草满池塘水满陂，山衔落日浸寒漪。"},
  "mother-thread": {"alt": "《游子吟》的水墨插画", "caption": "慈母手中线，游子身上衣。"},
  "bird-stream": {"alt": "《鸟鸣涧》的水墨插画", "caption": "人闲桂花落，夜静春山空。"},
  "army": {"alt": "《从军行》的水墨插画", "caption": "青海长云暗雪山，孤城遥望玉门关。"},
  "autumn-dawn": {"alt": "《秋夜将晓出篱门迎凉有感》的水墨插画", "caption": "三万里河东入海，五千仞岳上摩天。"},
  "victory": {"alt": "《闻官军收河南河北》的水墨插画", "caption": "剑外忽传收蓟北，初闻涕泪满衣裳。"},
  "yellow-river-pass": {"alt": "《凉州词（黄河远上白云间）》的水墨插画", "caption": "黄河远上白云间，一片孤城万仞山。"},
  "yellow-crane": {"alt": "《黄鹤楼送孟浩然之广陵》的水墨插画", "caption": "故人西辞黄鹤楼，烟花三月下扬州。"},
  "april": {"alt": "《乡村四月》的水墨插画", "caption": "绿遍山原白满川，子规声里雨如烟。"},
  "river": {"alt": "《宿建德江》的水墨插画", "caption": "移舟泊烟渚，日暮客愁新。"},
  "lake-storm": {"alt": "《六月二十七日望湖楼醉书》的水墨插画", "caption": "黑云翻墨未遮山，白雨跳珠乱入船。"},
  "night-road": {"alt": "《西江月·夜行黄沙道中》的水墨插画", "caption": "明月别枝惊鹊，清风半夜鸣蝉。"},
  "old-friend": {"alt": "《过故人庄》的水墨插画", "caption": "故人具鸡黍，邀我至田家。"},
  "long-march": {"alt": "《七律·长征》的水墨插画", "caption": "七律·长征"},
  "spring-day": {"alt": "《春日》的水墨插画", "caption": "胜日寻芳泗水滨，无边光景一时新。"},
  "return-home": {"alt": "《回乡偶书》的水墨插画", "caption": "少小离家老大回，乡音无改鬓毛衰。"},
  "sand-river": {"alt": "《浪淘沙（其一）》的水墨插画", "caption": "九曲黄河万里沙，浪淘风簸自天涯。"},
  "jiangnan-spring": {"alt": "《江南春》的水墨插画", "caption": "千里莺啼绿映红，水村山郭酒旗风。"},
  "huyin": {"alt": "《书湖阴先生壁》的水墨插画", "caption": "茅檐长扫净无苔，花木成畦手自栽。"},
  "cold-food": {"alt": "《寒食》的水墨插画", "caption": "春城无处不飞花，寒食东风御柳斜。"},
  "cowherd-star": {"alt": "《迢迢牵牛星》的水墨插画", "caption": "迢迢牵牛星，皎皎河汉女。"},
  "full-moon": {"alt": "《十五夜望月》的水墨插画", "caption": "中庭地白树栖鸦，冷露无声湿桂花。"},
  "long-song": {"alt": "《长歌行》的水墨插画", "caption": "青青园中葵，朝露待日晞。"},
  "horse": {"alt": "《马诗》的水墨插画", "caption": "大漠沙如雪，燕山月似钩。"},
  "lime": {"alt": "《石灰吟》的水墨插画", "caption": "千锤万凿出深山，烈火焚烧若等闲。"},
  "bamboo": {"alt": "《竹石》的水墨插画", "caption": "咬定青山不放松，立根原在破岩中。"},
  "caiwei": {"alt": "《采薇（节选）》的水墨插画", "caption": "昔我往矣，杨柳依依。"},
  "yuaner": {"alt": "《送元二使安西》的水墨插画", "caption": "渭城朝雨浥轻尘，客舍青青柳色新。"},
  "early-spring": {"alt": "《早春呈水部张十八员外》的水墨插画", "caption": "天街小雨润如酥，草色遥看近却无。"},
  "fish": {"alt": "《江上渔者》的水墨插画", "caption": "江上往来人，但爱鲈鱼美。"},
  "guazhou": {"alt": "《泊船瓜洲》的水墨插画", "caption": "京口瓜洲一水间，钟山只隔数重山。"},
  "garden": {"alt": "《游园不值》的水墨插画", "caption": "应怜屐齿印苍苔，小扣柴扉久不开。"},
  "bao": {"alt": "《卜算子·送鲍浩然之浙东》的水墨插画", "caption": "水是眼波横，山是眉峰聚。"},
  "huanxisha": {"alt": "《浣溪沙（山下兰芽短浸溪）》的水墨插画", "caption": "山下兰芽短浸溪，松间沙路净无泥，"},
  "spring-return": {"alt": "《清平乐·春归何处》的水墨插画", "caption": "春归何处？寂寞无行路。"},
  "wang-changling": {"alt": "《闻王昌龄左迁龙标遥有此寄》的水墨插画", "caption": "杨花落尽子规啼，闻道龙标过五溪。"},
  "rain-night": {"alt": "《夜雨寄北》的水墨插画", "caption": "君问归期未有期，巴山夜雨涨秋池。"},
  "bamboo-house": {"alt": "《竹里馆》的水墨插画", "caption": "独坐幽篁里，弹琴复长啸。"},
  "youzhou": {"alt": "《登幽州台歌》的水墨插画", "caption": "前不见古人，后不见来者。"},
  "flying-peak": {"alt": "《登飞来峰》的水墨插画", "caption": "飞来山上千寻塔，闻说鸡鸣见日升。"},
  "yellow-crane-junior": {"alt": "《黄鹤楼》的水墨插画", "caption": "昔人已乘黄鹤去，此地空余黄鹤楼。"},
  "dinner-hedge": {"alt": "《饮酒（其五）》的水墨插画", "caption": "结庐在人境，而无车马喧。"},
  "du-shao": {"alt": "《送杜少府之任蜀州》的水墨插画", "caption": "城阙辅三秦，风烟望五津。"},
  "dongting-premier": {"alt": "《望洞庭湖赠张丞相》的水墨插画", "caption": "八月湖水平，涵虚混太清。"},
  "charcoal": {"alt": "《卖炭翁》的水墨插画", "caption": "卖炭翁，伐薪烧炭南山中。"},
  "hard-road": {"alt": "《行路难（其一）》的水墨插画", "caption": "金樽清酒斗十千，玉盘珍羞直万钱。"},
  "yangzhou-reunion": {"alt": "《酬乐天扬州初逢席上见赠》的水墨插画", "caption": "巴山楚水凄凉地，二十三年弃置身。"},
  "moon-festival": {"alt": "《水调歌头·明月几时有》的水墨插画", "caption": "明月几时有？把酒问青天。"},
  "homesick-moon": {"alt": "《月夜忆舍弟》的水墨插画", "caption": "戍鼓断人行，边秋一雁声。"},
  "untitled": {"alt": "《无题（相见时难别亦难）》的水墨插画", "caption": "相见时难别亦难，东风无力百花残。"},
  "border-autumn": {"alt": "《渔家傲·秋思》的水墨插画", "caption": "塞下秋来风景异，衡阳雁去无留意。"},
  "michigan-hunt": {"alt": "《江城子·密州出猎》的水墨插画", "caption": "老夫聊发少年狂，左牵黄，"},
  "battle-dream": {"alt": "《破阵子·为陈同甫赋壮词以寄之》的水墨插画", "caption": "醉里挑灯看剑，梦回吹角连营。"},
  "tongguan": {"alt": "《山坡羊·潼关怀古》的水墨插画", "caption": "峰峦如聚，波涛如怒，"},
  "quiet-girl": {"alt": "《静女》的水墨插画", "caption": "静女其姝，俟我于城隅。"},
  "no-robes": {"alt": "《无衣》的水墨插画", "caption": "岂曰无衣？与子同袍。"}
};
function illustration(p, detail=false) {
  const artId = p.id==='autumn-mountain-senior' ? 'autumn-mountain' : p.id;
  const art = illustrations[artId];
  if (!art) return '';
  const image = '<img src="art/'+artId+'.webp" alt="'+art.alt+'" width="960" height="640" loading="lazy" decoding="async">';
  return detail ? '<figure class="poem-art">'+image+'<figcaption>'+art.caption+'</figcaption></figure>' : image;
}
function card(p) {
  const preview = p.lines.length ? p.lines.slice(0,2).map((line,i)=>line+verseMark(p,i)).join('') : '课内近现代诗词';
  return '<article class="card">'+illustration(p)+'<span class="pill">'+volumeName(p.grade,p.term)+'</span><h3>'+p.title+'</h3><p>'+p.by+'</p><p>'+preview+'</p><a href="#poem/'+p.id+'">'+(progress.read.includes(p.id)?'复习这首诗':'学习这首诗')+'</a></article>';
}
function gradeOptions(stage) {
  const grades = [...new Set(volumes.map(([grade])=>grade))];
  return '<option value="">全部</option>'+grades.filter(grade=>!stage || stageOf(grade)===stage)
    .map(grade=>'<option value="'+grade+'">'+gradeName(grade)+'</option>').join('');
}
function rangeFields(withSearch=false, initialStage='') {
  return '<div class="filters"><label>学段<select id="stage"><option value="">全部学段</option>'+
    Object.entries(stages).map(([id,label])=>'<option value="'+id+'" '+(id===initialStage?'selected':'')+'>'+label+'</option>').join('')+
    '</select></label><label>年级或体裁<select id="grade">'+gradeOptions(initialStage)+'</select></label>'+
    '<label id="term-label" '+(initialStage==='senior'?'hidden':'')+'>册次<select id="term"><option value="">上、下册</option><option value="上">上册</option><option value="下">下册</option></select></label>'+
    (withSearch ? '<label>搜索篇目<input id="search" type="search" placeholder="诗题、作者或诗句" maxlength="80"></label>' : '')+'</div>';
}
function bindStage(update) {
  const stage = document.querySelector('#stage');
  stage.addEventListener('change',()=>{
    document.querySelector('#grade').innerHTML = gradeOptions(stage.value);
    document.querySelector('#term').value = '';
    document.querySelector('#term-label').hidden = stage.value==='senior';
    update();
  });
}
function selection() {
  const stage = document.querySelector('#stage').value;
  const grade = Number(document.querySelector('#grade').value);
  const term = document.querySelector('#term').value;
  const search = document.querySelector('#search')?.value.trim().toLowerCase() || '';
  return poems.filter(p=>(!stage || stageOf(p.grade)===stage) && (!grade || p.grade===grade) && (!term || p.term===term) &&
    (!search || [p.title,p.by,...p.lines].some(text=>text.toLowerCase().includes(search))));
}
function library(stage) {
  main.innerHTML = heading('古诗书库','小学、初中、高中 · 共 '+poems.length+' 篇')+
    rangeFields(true,stage)+'<p id="count" class="muted" role="status"></p><div id="cards"></div>'+
    '<p class="catalog-note">小学按统编语文参考篇目分册；初中精选七至九年级上下册诗词曲；高中参考课程标准推荐篇目，按诗、词、曲分类。</p>'+
    '<p class="catalog-note"><a href="'+catalogLink+'">小学编排参考</a> <a href="https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582344386456.pdf">义务教育语文课标</a> <a href="https://hudong.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html">高中语文课标</a></p>';
  const update = ()=>{
    const results = selection();
    document.querySelector('#count').textContent = '找到 '+results.length+' 篇';
    const groups = volumes.map(([grade,term])=>{
      const group = results.filter(p=>p.grade===grade && p.term===term);
      return group.length ? '<section class="book-group"><h2>'+volumeName(grade,term)+' <span class="muted">'+group.length+' 篇</span></h2><div class="grid">'+group.map(card).join('')+'</div></section>' : '';
    }).join('');
    document.querySelector('#cards').innerHTML = groups || '<p>没有找到匹配的篇目，试试换个关键词或调整学习范围。</p>';
  };
  bindStage(update);
  for (const field of ['#grade','#term','#search']) document.querySelector(field).addEventListener('input',update);
  update();
}
function verseText(p, hide=false) {
  return p.lines.map((line,i)=>{
    const content = hide && i%2===1
      ? '<span aria-label="待背诵的诗句">'+'□'.repeat([...line.replace(/\p{P}/gu,'')].length)+'</span>'
      : line;
    return content+verseMark(p,i);
  }).join('<br>');
}
// Keep authors' prefaces separate from the verses used in recitation and quiz answers.
const prefaces = {
  'moon-festival':'丙辰中秋，欢饮达旦，大醉，作此篇，兼怀子由。',
  huanxisha:'游蕲水清泉寺，寺临兰溪，溪水西流。',
  'yangzhou-slow':'淳熙丙申至日，予过维扬。夜雪初霁，荠麦弥望。入其城，则四顾萧条，寒水自碧。暮色渐起，戍角悲吟。予怀怆然，感慨今昔，因自度此曲。千岩老人以为有黍离之悲也。'
};
function poem(p) {
  const guide = p.translation
    ? '<dl>'+p.lines.map((line,i)=>'<dt>'+line+verseMark(p,i)+'</dt><dd>'+p.translation[i]+'</dd>').join('')+'</dl>'
    : '<p>'+p.summary+'</p>';
  const text = p.source
    ? '<p>请对照教材或打开阅读来源诵读。</p><a class="button secondary" href="'+p.source+'">打开阅读来源</a>'
    : (prefaces[p.id] ? '<details class="preface"><summary>小序</summary><p>'+prefaces[p.id]+'</p></details>' : '')+
      '<div class="verse" id="verse">'+verseText(p)+'</div><button id="recite" class="secondary" aria-pressed="false">开启挖空背诵</button>';
  main.innerHTML = '<div class="breadcrumb"><a href="#library/'+stageOf(p.grade)+'">返回'+stages[stageOf(p.grade)]+'书库</a></div>'+
    heading(p.title,p.by+' · '+volumeName(p.grade,p.term))+
    '<div class="reading"><section class="panel poetry"><h2>原诗</h2>'+text+'</section>'+
    '<div class="reading-side"><section class="panel"><h2>'+(p.translation?'逐句读懂':'读懂诗意')+'</h2>'+
    '<div id="guide">'+guide+'<p><strong>词语小注</strong>　'+p.note+'</p></div>'+
    '<div class="actions"><button id="learned" '+(progress.read.includes(p.id)?'disabled':'')+'>'+(progress.read.includes(p.id)?'已标记学过':'标记为已学')+
    '</button><a href="#quiz/'+p.id+'" class="button secondary">测一测这首诗（5 题）</a></div><p id="learn-status" role="status"></p></section>'+illustration(p,true)+'</div></div>';
  const recite = document.querySelector('#recite');
  if (recite) recite.onclick = ()=>{
    const hide = recite.getAttribute('aria-pressed')==='false';
    recite.setAttribute('aria-pressed', String(hide));
    recite.textContent = hide ? '显示完整原诗' : '开启挖空背诵';
    document.querySelector('#verse').innerHTML = verseText(p,hide);
    document.querySelector('#guide').hidden = hide;
  };
  document.querySelector('#learned').onclick = ()=>{
    progress.read.push(p.id);
    const button = document.querySelector('#learned');
    button.textContent='已标记学过';
    button.disabled=true;
    document.querySelector('#learn-status').textContent='已更新学习进度。';
    save();
  };
}
function shuffle(items) {
  const copy=[...items];
  for (let i=copy.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}
function quizPeers(p) {
  return poems.filter(other=>other.id!==p.id &&
    (p.grade<10 ? other.grade===p.grade : stageOf(other.grade)==='senior'));
}
function questions(p) {
  const wrongSummaries = shuffle(quizPeers(p).filter(other=>other.summary))
    .slice(0,2).map(other=>other.summary);
  const meaning = p.choices
    ? {id:p.id,prompt:p.prompt,correct:p.choices[0],options:p.choices,why:p.translation.join('')}
    : {id:p.id,prompt:'哪一项最符合《'+p.title+'》的内容？',correct:p.summary,options:[p.summary,...wrongSummaries],why:p.note};
  if (!p.lines.length) return [meaning];
  const uniqueTransitions = p.lines.flatMap((line,i)=>i>0 && p.lines.indexOf(p.lines[i-1])===p.lines.lastIndexOf(p.lines[i-1]) ? [i] : []);
  const blank = p.blank ?? shuffle(uniqueTransitions)[0];
  const line=p.lines[blank];
  const distractors = [...new Set(p.lines)].filter(value=>value!==line && value!==p.lines[blank-1]);
  return [
    {id:p.id,prompt:'“'+p.lines[blank-1]+'”的下一句是什么？',correct:line,options:[line,...shuffle(distractors).slice(0,2)],why:'原诗：'+p.lines[blank-1]+verseMark(p,blank-1)+line+verseMark(p,blank)},
    meaning
  ];
}
const modernPractice = {
  'plum-ode': [
    ['这首词借哪种花来表达坚韧和乐观？','梅花','荷花','桂花','冰雪里开放的梅花报来春讯。'],
    ['词中花儿最初在怎样的环境中开放？','寒冷的冰雪中','炎热的夏日里','温暖的秋阳下','词中用寒冷的冰雪衬托梅花的坚韧。'],
    ['“烂漫”在这首词中形容什么？','山花开得鲜明繁盛','雪花落得又密又急','山路走起来很平坦','“烂漫”在这里描写春天百花盛开的样子。']
  ],
  'long-march': [
    ['按体裁来看，这首作品属于哪一种？','七言律诗','五言绝句','宋词','题目中的“七律”是七言律诗的简称。'],
    ['“逶迤”形容怎样的样子？','弯弯曲曲地延伸','笔直地通向远方','平坦得没有起伏','“逶迤”写出了山岭曲折绵延的样子。'],
    ['诗歌主要写出了长征将士怎样的精神？','面对艰险仍保持乐观','遇见困难便停下脚步','一路上只顾欣赏风景','诗歌用翻山渡河等经历写出了将士不畏艰险的精神。']
  ]
};
function practiceQuestions(p) {
  const core = questions(p);
  const peers = quizPeers(p);
  const author = p.by.split(' · ').at(-1);
  const comparableAuthors = peers.map(other=>other.by.split(' · ')).filter(parts=>parts.length===2).map(parts=>parts[1]);
  const authorOptions = [...new Set(comparableAuthors)].filter(name=>name!==author);
  const authorQuestion = {
    id:p.id,
    prompt:'《'+p.title+'》的作者或作品出处是哪一项？',
    correct:author,
    options:[author,...shuffle(authorOptions).slice(0,2)],
    why:'本篇署名或出处为“'+p.by+'”。'
  };
  if (p.source) {
    const extras = modernPractice[p.id].map(([prompt,correct,wrongA,wrongB,why])=>({
      id:p.id,prompt,correct,options:[correct,wrongA,wrongB],why
    }));
    return [...core,authorQuestion,...extras];
  }
  const first = p.lines[0];
  const last = p.lines.at(-1);
  const nearbyLines = [...new Set(peers.flatMap(other=>other.lines))].filter(line=>!p.lines.includes(line));
  return [
    ...core,
    authorQuestion,
    {id:p.id,prompt:'《'+p.title+'》的开头一句是什么？',correct:first,
      options:[first,...shuffle([...new Set(p.lines.slice(1))].filter(line=>line!==first)).slice(0,2)],why:'原诗从“'+first+'”写起。'},
    {id:p.id,prompt:'下面哪一句出自《'+p.title+'》？',correct:last,
      options:[last,...shuffle(nearbyLines).slice(0,2)],why:'“'+last+'”是本篇最后一句。'}
  ];
}
function quizSetup() {
  main.innerHTML=heading('闯关测验','练习诗句接龙和诗意理解，提交后查看答案与解析。')+
    '<section class="panel question"><h2>选择考核范围</h2>'+rangeFields(false,'primary')+
    '<p class="muted">每次抽取最多 3 篇，按所选范围考查诗句接龙与诗意理解。</p><button id="start">开始答题</button></section>';
  const start = document.querySelector('#start');
  const update = ()=>{ start.disabled = selection().length===0; };
  bindStage(update);
  for (const field of ['#grade','#term']) document.querySelector(field).addEventListener('input',update);
  start.onclick=()=>{
    const chosen=selection();
    begin(shuffle(chosen).slice(0,3).flatMap(questions),'古诗闯关');
  };
}
function begin(items,label,retry) {
  const queue=shuffle(items);
  const wrong=[];
  let index=0;
  function next() {
    if(index===queue.length) {
      const score=queue.length-wrong.length;
      progress.attempts.unshift({label,score,total:queue.length,wrong,date:new Date().toISOString()});
      progress.attempts=progress.attempts.slice(0,30);
      main.innerHTML=heading('测验完成','本次答对 '+score+' / '+queue.length+' 题。')+
        '<section class="panel question"><h2>答题回顾</h2>'+review(wrong)+'<a class="button" href="#progress">查看学习记录</a>'+
        '<button class="secondary" id="retry">'+(retry?'再测一次':'重新选题')+'</button></section>';
      document.querySelector('#retry').onclick=()=>{
        if(retry) retry();
        else if(location.hash==='#quiz') quizSetup();
        focusTitle();
      };
      save();
      focusTitle();
      return;
    }
    const q=queue[index];
    const p=poems.find(item=>item.id===q.id);
    const options=shuffle(q.options);
    main.innerHTML=heading(label,'第 '+(index+1)+' / '+queue.length+' 题 · '+p.title)+
      '<section class="panel question"><h2 id="prompt">'+q.prompt+'</h2><div aria-labelledby="prompt" role="group">'+options.map((value,i)=>'<button class="choice" aria-pressed="false" data-choice="'+i+'">'+value+'</button>').join('')+
      '</div><div id="feedback" class="feedback" role="status" aria-atomic="true"></div><button id="check" disabled>提交答案</button><button id="next" hidden>'+(index+1===queue.length?'查看成绩':'下一题')+'</button></section>';
    let selected=null;
    const check=document.querySelector('#check');
    const buttons=[...document.querySelectorAll('.choice')];
    buttons.forEach((button,i)=>button.onclick=()=>{
      selected=options[i];
      buttons.forEach((choice,j)=>choice.setAttribute('aria-pressed',String(i===j)));
      check.disabled=false;
    });
    check.onclick=()=>{
      const correct=selected===q.correct;
      if(!correct) wrong.push({...q,selected});
      const feedback=document.querySelector('#feedback');
      feedback.classList.add(correct?'feedback-correct':'feedback-incorrect');
      feedback.innerHTML='<span class="feedback-icon" aria-hidden="true">'+(correct?'✓':'×')+'</span>'+
        '<div><strong>'+(correct?'回答正确':'回答错误')+'</strong>'+
        (correct?'':'<p class="feedback-answer"></p>')+'<p class="feedback-explanation"></p></div>';
      if(!correct) feedback.querySelector('.feedback-answer').textContent='正确答案：'+q.correct;
      feedback.querySelector('.feedback-explanation').textContent=q.why;
      buttons.forEach(button=>button.disabled=true);
      check.hidden=true;
      document.querySelector('#next').hidden=false;
      document.querySelector('#next').focus();
    };
    document.querySelector('#next').onclick=()=>{index++;next();};
    focusTitle();
  }
  next();
}
function review(wrong) {
  if(!wrong.length) return '<p>全部答对。</p>';
  return '<ol class="history">'+wrong.map(q=>{
    const p=poems.find(item=>item.id===q.id);
    return '<li><strong>'+q.prompt+'</strong><br>你的答案：'+q.selected+'<br>正确答案：'+q.correct+'<br>'+q.why+'<br><a href="#poem/'+p.id+'">复习《'+p.title+'》</a></li>';
  }).join('')+'</ol>';
}
function records() {
  main.innerHTML=heading('学习记录','本浏览器已学 '+progress.read.length+' / '+poems.length+' 首。学习进度与最近 30 次测验成绩保存在当前浏览器。')+
    '<section class="panel"><h2>测验与错题</h2>'+
    (progress.attempts.length?progress.attempts.map(a=>'<details><summary>'+new Date(a.date).toLocaleString('zh-CN')+' · '+a.label+' · '+a.score+' / '+a.total+'</summary>'+review(a.wrong)+'</details>').join(''):
    '<p>完成一次测验后，就能在这里查看成绩与错题。</p><a class="button" href="#quiz">去做测验</a>')+'</section>';
}
function focusTitle() {
  const heading=main.querySelector('h1');
  heading.setAttribute('tabindex','-1');
  heading.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function render() {
  const [view,id]=(location.hash.slice(1)||'home').split('/');
  const p=poems.find(item=>item.id===id);
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+(view==='poem'?'library':view)) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  if(view==='library') library(Object.hasOwn(stages,id) ? id : '');
  else if(view==='poem' && p) poem(p);
  else if(view==='quiz' && p) {
    const start = ()=>begin(practiceQuestions(p),p.title+' · 随堂测验',start);
    start();
  }
  else if(view==='quiz') quizSetup();
  else if(view==='progress') records();
  else {
    main.replaceChildren(document.querySelector('#home').content.cloneNode(true));
    document.querySelector('#recommended').innerHTML=['moon','sea','red-cliff','small-pond','jianjia','spring-river-moon'].map(key=>card(poems.find(item=>item.id===key))).join('');
  }
  if(location.hash) focusTitle();
}
window.addEventListener('hashchange',render);
render();
