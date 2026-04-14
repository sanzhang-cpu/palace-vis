const geoDataMap = {
    '北京':   { palaces: ['金中都宫城 (金)', '元大都宫城 (元)', '紫禁城 (明、清)'], count: 3, note: '金、元、明、清四朝都城所在，紫禁城为中国现存规模最大、保存最完整的古代宫殿建筑群。' },
    '河北':   { palaces: ['赵王城 (战国·赵)', '金代泰和宫 (金)'], count: 2, note: '战国赵国都城邯郸与金代离宫均坐落于此，是华北地区重要的古代宫殿遗址分布区。' },
    '山西':   { palaces: ['晋阳宫 (北齐)', '大明宫 (北齐)'], count: 2, note: '北齐晋阳为北方重镇，晋阳宫与大明宫均建于此，见证了南北朝时期的政权更迭。' },
    '内蒙古': { palaces: ['元上都宫城 (元)', '元中都宫城 (元)'], count: 2, note: '元代草原都城遗址，上都与中都展现了蒙古帝国独特的游牧与农耕融合宫殿文化。' },
    '辽宁':   { palaces: ['盛京皇宫 (清)'], count: 1, note: '清朝入关前都城，建筑特色融合了满、汉、蒙、藏多元文化，现为沈阳故宫博物院。' },
    '黑龙江': { palaces: ['渤海国土京龙泉府宫城 (唐·渤海国)', '金上京会宁府宫城 (金)'], count: 2, note: '渤海国与女真金朝的早期都城相继建于此地，是东北地区古代文明的重要见证。' },
    '江苏':   { palaces: ['建康宫 (东吴、东晋、南朝)', '明故宫 (明)'], count: 2, note: '六朝古都南京的核心所在，建康宫历经东吴至南朝数百年；明故宫为朱元璋所建，奠定了后世北京紫禁城的规划范本。' },
    '浙江':   { palaces: ['吴越国王宫 (五代·吴越国)', '南宋皇城 (南宋)'], count: 2, note: '江南地区重要的古代都城遗址，南宋皇城依凤凰山而建，吴越国王宫则体现了五代时期独特的江南宫苑风格。' },
    '安徽':   { palaces: ['明中都宫城 (明)'], count: 1, note: '朱元璋在故乡凤阳营建的明中都，规制宏大，虽未建成即告停工，仍是研究明代宫殿建筑的重要遗址。' },
    '福建':   { palaces: ['闽越国王都宫城 (汉·闽越国)'], count: 1, note: '汉代闽越国都城遗址，是华南地区保存较好的汉代王国宫殿遗存。' },
    '河南':   { palaces: ['二里头夏都宫殿 (夏)', '洹北商城宫城 (商)', '殷墟宫殿区 (商)', '东周王城宫殿区 (东周)', '南宫 (东汉)', '北宫 (东汉)', '紫微宫 (隋)', '洛阳宫 (唐)', '上阳宫 (唐)', '建昌宫 (后梁)', '大宁宫 (后晋、后汉、后周)'], count: 11, note: '河洛地区与中原腹地，华夏文明核心发祥地，历经夏商东周、东汉、隋唐、五代等朝代，收录皇宫遗址数量居全国之首。' },
    '广东':   { palaces: ['南越国王宫 (南越国)', '南汉国宫殿 (南汉)'], count: 2, note: '岭南地区古代宫殿遗址集中分布于广州，南越国宫苑为中国现存最早的宫苑实例之一。' },
    '重庆':   { palaces: ['大夏国皇宫 (元末明初·大夏)'], count: 1, note: '元末明初明玉珍在重庆建立大夏国并营建皇宫，是西南地区少见的地方政权宫殿遗址。' },
    '四川':   { palaces: ['古蜀王宫 (古蜀)', '蜀汉皇宫 (蜀汉)', '前蜀皇宫 (五代·前蜀)', '蜀王府 (明)'], count: 4, note: '天府之国历朝皆有宫殿营建，从古蜀文明到蜀汉、五代前蜀，直至明代蜀王府，展现了西南地区连绵不断的宫殿文化传承。' },
    '贵州':   { palaces: ['永历皇宫 (南明)'], count: 1, note: '南明永历帝流亡西南时于贵州建立的行宫，是明代皇权在西南地区最后的历史印记。' },
    '云南':   { palaces: ['南诏王宫 (唐·南诏)', '大理王宫 (宋·大理国)'], count: 2, note: '西南边疆的古代地方政权宫殿遗址，南诏与大理国先后在此建都，展现了云南独特的多元民族宫殿建筑文化。' },
    '西藏':   { palaces: ['雍布拉康 (吐蕃)', '青瓦达孜六宫 (吐蕃)', '古格王宫 (古格王朝)', '嘎朗王宫 (嘎朗王朝)'], count: 4, note: '西藏高原上的古代王朝宫殿遗址，从吐蕃王朝到古格、嘎朗等地方政权，形成了独特的藏式宫殿建筑体系。' },
    '陕西':   { palaces: ['咸阳宫 (秦)', '阿房宫 (秦)', '未央宫 (西汉等)', '长乐宫 (西汉)', '太极宫 (隋、唐)', '大明宫 (唐)'], count: 6, note: '关中地区，中国历史上建都时间最长、宫殿遗址最为密集的区域，秦、汉、隋、唐四大帝国的都城皆在于此。' },
    '宁夏':   { palaces: ['西夏王宫 (西夏)'], count: 1, note: '党项族建立的西夏王朝都城遗址，王宫遗存是研究西夏文明的重要实物资料。' },
    '新疆':   { palaces: ['高昌王宫 (唐·高昌)', '喀喇汗王宫 (宋·喀喇汗朝)', '叶尔羌汗王宫 (明·叶尔羌汗国)'], count: 3, note: '西域丝绸之路沿线的古代地方政权宫殿遗址，高昌、喀喇汗、叶尔羌汗国先后在此建都，见证了中西文明交汇的历史。' }
};

let mapChartInstance = null;

function initMap() {
    const mapDom = document.getElementById('china-map-container');
    if (!mapDom) return;
    if (mapChartInstance != null) { mapChartInstance.resize(); return; }

    mapChartInstance = echarts.init(mapDom);
    const mapData = Object.keys(geoDataMap).map(key => ({ name: key, value: geoDataMap[key].count }));

    const option = {
        tooltip: {
            trigger: 'item',
            backgroundColor: 'rgba(255, 255, 255, 0.9)', // 浅色提示框
            borderColor: '#A67C00', // 深金边框
            textStyle: { color: '#1A1A1A' }, // 墨色文字
            formatter: function (params) {
                if (params.value) {
                    return `<div style="font-family: 'Noto Serif SC';"><b style="color: #A67C00; font-size: 1.1rem;">${params.name}</b><br/>历史皇宫：${params.value} 处</div>`;
                }
                return params.name + '<br/><span style="opacity:0.6">暂无收录数据</span>';
            }
        },
        visualMap: {
            min: 0, max: 11, left: '30', bottom: '30',
            text: ['多', '少'], calculable: true,
            inRange: {
                // 【核心修改】浅色主题的渐变色：从透明淡金到深金
                color: ['rgba(166,124,0,0.05)', 'rgba(166,124,0,0.4)', '#A67C00'] 
            },
            textStyle: { color: '#1A1A1A' }
        },
        series: [{
            name: '历代皇宫', type: 'map', mapType: 'china', roam: true, scaleLimit: { min: 1, max: 4 },
            label: {
                normal: { show: false },
                emphasis: { show: true, color: '#1A1A1A', fontWeight: 'bold' } // 悬浮显示墨色地名
            },
            itemStyle: {
                normal: {
                    borderColor: 'rgba(166,124,0,0.3)', // 淡金边界
                    borderWidth: 1,
                    areaColor: 'rgba(250, 245, 228, 0.5)' // 宣纸底色
                },
                emphasis: {
                    areaColor: '#E8B84B', // 悬浮高亮：亮金色
                    shadowOffsetX: 0, shadowOffsetY: 0, shadowBlur: 10, borderWidth: 0,
                    shadowColor: 'rgba(166,124,0,0.5)'
                }
            },
            data: mapData
        }]
    };
    mapChartInstance.setOption(option);
    mapChartInstance.on('click', function (params) { updateInfoPanel(params.name); });
    window.addEventListener('resize', () => { if(mapChartInstance) mapChartInstance.resize(); });
}

function updateInfoPanel(regionName) {
    const info = geoDataMap[regionName];
    const titleEl = document.getElementById('geo-region-name');
    const listEl = document.getElementById('geo-palaces-list');
    const noteEl = document.getElementById('geo-note');

    if (info) {
        titleEl.innerHTML = `${regionName} <span style="font-size: 1rem; color: #A67C00; opacity: 0.8;">(共 ${info.count} 处)</span>`;
        listEl.innerHTML = info.palaces.map(p => `<span class="palace-item">${p}</span>`).join('');
        noteEl.innerHTML = `<b>【区域简述】</b><br/>${info.note}`;
    } else {
        titleEl.textContent = regionName;
        listEl.innerHTML = '<span style="opacity: 0.5;">浩瀚神州，此区域暂未收录核心皇宫数据。</span>';
        noteEl.innerHTML = '';
    }
}