const cultureData = [
    { num: '01', img: 'assets/icons/axis.png', title: '中轴对称', text: '从秦汉到明清，中轴对称布局贯穿始终，体现皇权至上的等级观念。东西两侧严格对称，主要殿宇均位于中轴线上，彰显天子居中御极的政治理念。' },
    { num: '02', img: 'assets/icons/sleep.png', title: '前朝后寝', text: '前朝处理政务，后寝生活起居，功能分区明确。起源于西周丰镐宫殿，历经汉未央宫、唐大明宫，至明清紫禁城发展至极致，外朝三大殿与内廷后三宫体现这一理念。' },
    { num: '03', img: 'assets/icons/ancestor.png', title: '左祖右社', text: '左设太庙祭祖，右设社稷坛祭天地，体现礼制思想。自周代确立以来，历代宫殿均遵循此制，明清北京故宫左侧东有太庙，右侧西有社稷坛。' },
    { num: '04', img: 'assets/icons/gates.png', title: '三朝五门', text: '外朝、治朝、燕朝三朝制度，五重门阙彰显威严。隋代大兴宫以承天门、太极殿、两仪殿确立三朝制度，明清以午门、太和门等五门体现五门之制。' }
];

let funcChartInstance = null;

function initCulture() {
    renderCultureCorridor();
    initFuncEvolutionChart();

    window.addEventListener('resize', () => {
        if(funcChartInstance) funcChartInstance.resize();
    });
}

/**
 * 动态生成左右交替的图文卡片（已适配图片模式）
 */
function renderCultureCorridor() {
    const container = document.getElementById('culture-corridor');
    if (!container || container.innerHTML.trim() !== '') return;

    const html = cultureData.map(item => `
        <div class="culture-row">
            <div class="culture-img-box">
                <img src="${item.img}" alt="${item.title}" class="culture-inner-img"
                     style="width:100%;height:100%;object-fit:contain;border-radius:8px;display:block;">
            </div>
            
            <div class="culture-text-box">
                <div class="culture-num">${item.num}</div>
                <h4>${item.title}</h4>
                <p>${item.text}</p>
            </div>
        </div>
    `).join('');

    container.innerHTML = html;
}

/**
 * 渲染功能分区演变的层叠柱状图 (堆叠至 100%)
 */
function initFuncEvolutionChart() {
    const dom = document.getElementById('chart-func');
    if (!dom || funcChartInstance) return;
    
    funcChartInstance = echarts.init(dom);

    const option = {
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, formatter: '{b}时期<br/>{a0}: {c0}%<br/>{a1}: {c1}%<br/>{a2}: {c2}%<br/>{a3}: {c3}%<br/>{a4}: {c4}%' },
        legend: { textStyle: { color: '#1A1A1A' }, bottom: 0 },
        grid: { left: '3%', right: '4%', bottom: '15%', top: '5%', containLabel: true },
        xAxis: { type: 'category', data: ['秦汉', '隋唐', '宋元', '明清'], axisLabel: { color: '#1A1A1A', fontWeight: 'bold' } },
        yAxis: { type: 'value', max: 100, splitLine: { show: false }, axisLabel: { formatter: '{value} %' } },
        color: ['#ff990075', '#ee00007f', '#8eaadbb4', '#ff747474', '#993300b5'], 
        series: [
            { name: '朝区 (政务)', type: 'bar', stack: 'total', barWidth: '40%', data: [40, 30, 32, 25] },
            { name: '寝区 (起居)', type: 'bar', stack: 'total', data: [25, 28, 19, 22] },
            { name: '园林 (休闲)', type: 'bar', stack: 'total', data: [12, 30, 27, 35] },
            { name: '衙署 (办公)', type: 'bar', stack: 'total', data: [7, 7, 11, 7] },
            { name: '服务区 (后勤)', type: 'bar', stack: 'total', itemStyle: { borderRadius: [4, 4, 0, 0] }, data: [16, 5, 11, 11] }
        ]
    };
    
    funcChartInstance.setOption(option);
}