const chartData = [
    { name: '秦咸阳宫', area: 372, axis: 0, kings: 7, build: 143 },
    { name: '汉未央宫', area: 484, axis: 1800, kings: 34, build: 5 },
    { name: '隋紫微城', area: 420, axis: 2500, kings: 45, build: 1 },
    { name: '唐大明宫', area: 320, axis: 2200, kings: 17, build: 29 },
    { name: '北宋东京宫', area: 53, axis: 1100, kings: 9, build: 4 },
    { name: '南宋临安宫', area: 30, axis: 800, kings: 9, build: 9 },
    { name: '元大都宫', area: 84, axis: 1200, kings: 11, build: 18 },
    { name: '明南京故宫', area: 116, axis: 1500, kings: 3, build: 26 },
    { name: '明清紫禁城', area: 72.4, axis: 960, kings: 24, build: 14 }
];

const instances = {};

function initCharts() {
    initAreaRoseChart();
    initAxisRadarChart();
    initKingsBarChart();
    initBuildLineChart();

    window.addEventListener('resize', () => {
        Object.values(instances).forEach(chart => {
            if(chart) chart.resize();
        });
    });
}


function initAreaRoseChart() {
    const dom = document.getElementById('chart-area');
    if (!dom || instances.area) return;
    instances.area = echarts.init(dom);

    const option = {
        title: { text: '占地面积对比 (万㎡)', textStyle: { color: '#A67C00', fontSize: 16, fontFamily: 'Noto Serif SC' } },
        tooltip: { trigger: 'item', formatter: '{b} : {c}万㎡ ({d}%)' },
        series: [{
            type: 'pie',
            radius: ['20%', '75%'],
            center: ['50%', '55%'],
            roseType: 'area', // 玫瑰图模式
            itemStyle: { borderRadius: 4 },
            color: ['#59024f9d', '#efec329c', '#044696a0', '#985a03cb', '#8B1A1A', '#039e72c3', '#ec780ca0', '#6d04c995', '#f0c031ad'],
            // 根据面积大小排序，使玫瑰图呈现阶梯式的螺旋美感
            data: chartData.map(item => ({ value: item.area, name: item.name })).sort((a, b) => a.value - b.value)
        }]
    };
    instances.area.setOption(option);
}

/**
 * 2. 中轴线长度：雷达图
 */
function initAxisRadarChart() {
    const dom = document.getElementById('chart-axis');
    if (!dom || instances.axis) return;
    instances.axis = echarts.init(dom);

    const option = {
        title: { text: '中轴线长度尺度 (米)', textStyle: { color: '#A67C00', fontSize: 16, fontFamily: 'Noto Serif SC' } },
        tooltip: {
            formatter: function(params) {
                // 自定义提示框，让“秦咸阳宫”的0米显示得更直观
                return params.name + '的各项指标<br/>' + chartData.map((item, index) => 
                    item.name + ': ' + (item.axis === 0 ? '无明确中轴线' : item.axis + ' 米')
                ).join('<br/>');
            }
        },
        radar: {
            // 【重点优化】因为隋紫微城达到了 2500 米，将雷达图半径 max 拓宽至 2600
            indicator: chartData.map(item => ({ name: item.name, max: 2600 })),
            splitArea: { areaStyle: { color: ['rgba(166,124,0,0.05)', 'rgba(166,124,0,0.02)'] } },
            axisLine: { lineStyle: { color: 'rgba(166,124,0,0.2)' } },
            splitLine: { lineStyle: { color: 'rgba(166,124,0,0.3)' } },
            name: { textStyle: { color: '#1A1A1A' } }
        },
        series: [{
            type: 'radar',
            data: [{
                value: chartData.map(item => item.axis),
                name: '中轴线长度',
                itemStyle: { color: '#A67C00' },
                areaStyle: { color: 'rgba(200,151,26,0.3)' }
            }]
        }]
    };
    instances.axis.setOption(option);
}

/**
 * 3. 居住帝王数：带圆角的渐变柱状图
 */
function initKingsBarChart() {
    const dom = document.getElementById('chart-kings');
    if (!dom || instances.kings) return;
    instances.kings = echarts.init(dom);

    const option = {
        title: { text: '使用君王数量 (位)', textStyle: { color: '#A67C00', fontSize: 16, fontFamily: 'Noto Serif SC' } },
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
        // X 轴文字旋转角度增加到 40 度，防止 9 个宫殿名字挤压重叠
        xAxis: { type: 'category', data: chartData.map(item => item.name), axisLabel: { interval: 0, rotate: 40, color: '#1A1A1A' } },
        yAxis: { type: 'value', splitLine: { lineStyle: { type: 'dashed', color: 'rgba(166,124,0,0.2)' } } },
        series: [{
            type: 'bar',
            barWidth: '40%',
            itemStyle: {
                borderRadius: [4, 4, 0, 0],
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#C8971A' },
                    { offset: 1, color: '#A67C00' }
                ])
            },
            data: chartData.map(item => item.kings)
        }]
    };
    instances.kings.setOption(option);
}

/**
 * 4. 营建时长：散点连线图
 */
function initBuildLineChart() {
    const dom = document.getElementById('chart-build');
    if (!dom || instances.build) return;
    instances.build = echarts.init(dom);

    const option = {
        title: { text: '初始营建耗时跨度 (年)', textStyle: { color: '#A67C00', fontSize: 16, fontFamily: 'Noto Serif SC' } },
        tooltip: { trigger: 'axis' },
        grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
        xAxis: { type: 'category', data: chartData.map(item => item.name), axisLabel: { interval: 0, rotate: 40, color: '#1A1A1A' } },
        yAxis: { type: 'value', splitLine: { lineStyle: { type: 'dashed', color: 'rgba(166,124,0,0.2)' } } },
        series: [{
            type: 'line',
            smooth: true,
            symbol: 'emptyCircle',
            symbolSize: 10,
            itemStyle: { color: '#8B1A1A' }, 
            lineStyle: { width: 3, shadowColor: 'rgba(0,0,0,0.2)', shadowBlur: 10 },
            areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: 'rgba(139,26,26,0.3)' },
                    { offset: 1, color: 'rgba(139,26,26,0.01)' }
                ])
            },
            data: chartData.map(item => item.build)
        }]
    };
    instances.build.setOption(option);
}