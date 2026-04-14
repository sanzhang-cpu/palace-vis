/**
 * 历代宫殿建筑群时间卷轴核心逻辑
 * 包含：基础数据、拖拽控制、弹窗交互、以及高级视觉舞台(Cinematic Stage)动画
 */

const timelineData = [
    { 
        id: 'xia', name: '夏', era: '先秦', period: 'BC2070—BC1600', palace: '二里头遗址', 
        img: 'assets/dynasty/xia.png',
        intro: '中国历史上最早的宫殿建筑群遗迹。开创了中国古代宫殿建筑的先河，被誉为"最早的中国"。', 
        tech: '首次采用夯土技术筑成高台基址，确立"廊庑庭院"基本形制。', 
        tags: ['夯土台基', '廊庑庭院', '中轴雏形'], 
        stats: { '占地面积': '约10.8万㎡', '夯土台基高': '约0.5米' } 
    },
    { 
        id: 'shang', name: '商', era: '先秦', period: 'BC1600—BC1046', palace: '殷墟遗址', 
        img: 'assets/dynasty/shang.png',
        intro: '位于洹河南岸，是商代晚期约250年间的政治中心。分为宫殿区、宗庙区和祭祀区。', 
        tech: '商代主殿位于院子北端，与围墙合一。晚期出现打磨平整的石质柱础防潮。', 
        tags: ['殿墙合一', '石质柱础', '擎檐柱'], 
        stats: { '占地面积': '约41万㎡', '基址数量': '近百处' } 
    },
    { 
        id: 'zhou', name: '周', era: '先秦', period: 'BC1046—BC256', palace: '凤雏遗址', 
        img: 'assets/dynasty/zhou.png',
        intro: '西周早期典型的宫殿建筑群，整体呈"日"字形，是第一座格局清晰的两进四合院。', 
        tech: '浮柱础石，榫卯精工，板瓦陶瓦告别茅草。确立前朝后寝。', 
        tags: ['板瓦陶瓦', '两进四合院', '前朝后寝'], 
        stats: { '占地面积': '约10万㎡', '使用君王': '12位' } 
    },
    { 
        id: 'qin', name: '秦', era: '秦代', period: 'BC350—BC206', palace: '咸阳宫', 
        img: 'assets/dynasty/qin.png',
        intro: '秦始皇每破一国便仿建其宫室，形成"六国宫殿"群聚奇观。项羽入咸阳后焚毁。', 
        tech: '开创复道、甬道连接宫殿的立体交通体系，采用"象天设都"法天思想。', 
        tags: ['立体交通', '法天规划', '砖瓦标准化'], 
        stats: { '占地面积': '约372万㎡', '台基高度': '约6—8米' } 
    },
    { 
        id: 'han', name: '汉', era: '汉代', period: 'BC202—220年', palace: '未央宫', 
        img: 'assets/dynasty/han.png',
        intro: '西汉政治中心。前殿台基高15米，以"非壮丽无以重威"为设计理念。建章宫首创中轴线。', 
        tech: '抬梁、穿斗、井干三大构架体系出现。斗栱普遍使用。', 
        tags: ['斗栱成熟', '中轴线首创', '瓦当艺术'], 
        stats: { '占地面积': '约484万㎡', '前殿台基高': '15米' } 
    },
    { 
        id: 'sui', name: '隋', era: '隋代', period: '581—618年', palace: '紫微城', 
        img: 'assets/dynasty/sui.png',
        intro: '宇文恺设计，10个月建成，号称"万宫之宫"。是当时世界上最为辉煌的建筑群之一。', 
        tech: '宇文恺创立"材份制"，以"材"为基本模数统一构件尺寸，实现标准化预制。', 
        tags: ['材份制', '预制建造', '七城北斗'], 
        stats: { '宫城面积': '约420万㎡', '营建时间': '10个月' } 
    },
    { 
        id: 'tang', name: '唐', era: '唐代', period: '618—907年', palace: '大明宫', 
        img: 'assets/dynasty/tang.png',
        intro: '大唐帝国统治中心，含元殿、麟德殿规模宏大，被称为"千宫之宫"。', 
        tech: '完善材份制为制度，实现"设计—预制—装配"流水作业。含元殿采用减柱法。', 
        tags: ['减柱法', '装配预制', '中轴强化'], 
        stats: { '大明宫面积': '约320万㎡', '中轴线长': '约2.2km' } 
    },
    { 
        id: 'song', name: '宋', era: '宋代', period: '960—1279年', palace: '东京宫城', 
        img: 'assets/dynasty/song.png',
        intro: '北宋东京不存在严格分区，直接临街。南宋临安"因山为城"，顺应自然。', 
        tech: '颁布《营造法式》，将材份制法典化。大量使用假山园林，风格趋向秀丽精巧。', 
        tags: ['营造法式', '因山为城', '防火体系'], 
        stats: { '使用皇帝': '14位', '遗址埋深': '地下8—10米' } 
    },
    { 
        id: 'yuan', name: '元', era: '元代', period: '1271—1368年', palace: '大都宫城', 
        img: 'assets/dynasty/yuan.png',
        intro: '位于大都城中轴线南部，以太液池为中心。奠定了北京城的中轴线格局。', 
        tech: '继承宋制趋于简化，减柱法广泛应用。"中轴突出、水系环绕"布局为明清继承。', 
        tags: ['中轴定型', '水系环绕', '北京奠基'], 
        stats: { '占地面积': '约84万㎡', '使用皇帝': '11位' } 
    },
    { 
        id: 'mingnanjing', name: '明(南京)', era: '明代', period: '1366—1392年', palace: '南京故宫', 
        img: 'assets/dynasty/mingnanjing.png',
        intro: '作为明朝宫殿建筑群使用54年，1421年迁都北京。总占地面积超过101.25万平方米，约为北京故宫的1.4倍。', 
        tech: '大规模运用精密的榫卯结构和“标准化预制”建造方法，形成“墙倒屋不塌”的抗震性能。', 
        tags: ['北京故宫“母本”', '复合地基技术', '官式建材'], 
        stats: { '历时': '26年', '宫城面积': '1.16 km²', '皇帝': '3位' } 
    },
    { 
        id: 'mingqing', name: '明清', era: '明清', period: '1368—1912年', palace: '北京紫禁城', 
        img: 'assets/dynasty/mingqing.png',
        intro: '现存世界最大、最完整的木质结构古建筑群。严格遵循"五门三朝"礼制。', 
        tech: '一块玉地基工艺，糯米灰浆，榫卯数十种。样式雷图档程式化巅峰。', 
        tags: ['一块玉地基', '螭首排水', '样式雷图档'], 
        stats: { '紫禁城面积': '72.4万㎡', '中轴线长': '约0.96km' } 
    }
];

let isTimelineInitialized = false;

// 初始化时间轴
function initTimeline() {
    if (isTimelineInitialized) return;
    const track = document.getElementById('tl-track');
    let html = '<div class="track-line"></div>';
    
    timelineData.forEach(d => {
        html += `
            <div class="dynasty-node" 
                 onclick="openDetail('${d.id}')"
                 onmouseenter="hoverStage('${d.id}')"
                 onmouseleave="resetStage()">
                <span class="node-era">${d.era}</span>
                <div class="node-dot"></div>
                <div class="node-name">${d.name}</div>
                <div class="node-palace">${d.palace}</div>
            </div>
        `;
    });
    track.innerHTML = html;
    initDragScroll();
    isTimelineInitialized = true;
}

// 拖拽滚动与进度条
function initDragScroll() {
    const wrap = document.getElementById('tl-wrap');
    const progressBar = document.getElementById('tl-progress');
    let isDown = false;
    let startX;
    let scrollLeft;

    wrap.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - wrap.offsetLeft;
        scrollLeft = wrap.scrollLeft;
    });
    wrap.addEventListener('mouseleave', () => { isDown = false; });
    wrap.addEventListener('mouseup', () => { isDown = false; });
    wrap.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - wrap.offsetLeft;
        const walk = (x - startX) * 1.5;
        wrap.scrollLeft = scrollLeft - walk;
    });
    wrap.addEventListener('scroll', () => {
        const maxScroll = wrap.scrollWidth - wrap.clientWidth;
        if (maxScroll > 0) {
            const pct = (wrap.scrollLeft / maxScroll) * 90 + 10;
            progressBar.style.width = `${pct}%`;
        }
    });
}

// 视觉舞台(Cinematic Stage)悬浮动画
let hoverTimer = null;

function hoverStage(id) {
    const d = timelineData.find(item => item.id === id);
    if (!d) return;

    if(hoverTimer) clearTimeout(hoverTimer);

    const imgEl = document.getElementById('tl-stage-img');
    const defaultText = document.getElementById('tl-stage-default');
    const infoBox = document.getElementById('tl-stage-info');
    
    // 预加载处理：先让旧图淡出
    imgEl.style.transition = 'opacity 0.3s ease';
    imgEl.classList.remove('show');

    // 延迟 100ms 更换图片并淡入
    setTimeout(() => {
        imgEl.src = d.img; 
        document.getElementById('tl-stage-title').textContent = `${d.name} · ${d.palace}`;
        
        // 【已修改】移除了设置 tl-stage-desc 内容的行，避免显示简介文字
        
        imgEl.style.transition = 'opacity 0.8s ease, transform 1.2s ease';
        defaultText.classList.add('hide');
        imgEl.classList.add('show');
        infoBox.classList.add('show');
    }, 100);
}

function resetStage() {
    hoverTimer = setTimeout(() => {
        const imgEl = document.getElementById('tl-stage-img');
        const defaultText = document.getElementById('tl-stage-default');
        const infoBox = document.getElementById('tl-stage-info');

        if(imgEl) imgEl.classList.remove('show');
        if(infoBox) infoBox.classList.remove('show');
        if(defaultText) defaultText.classList.remove('hide');
    }, 150);
}

// 全局数据弹窗逻辑
function openDetail(id) {
    const d = timelineData.find(item => item.id === id);
    if (!d) return;

    const skipList = ['xia', 'shang', 'zhou'];
    const hallLabel = skipList.includes(d.id) ? '' : ' <span style="font-size:0.85rem; color:var(--gold); opacity:0.8;">(插图为该建筑群之正殿)</span>';

    document.getElementById('d-era').innerHTML = d.era + '宫殿建筑群' + hallLabel;
    document.getElementById('d-title').textContent = d.name + ' · ' + d.palace;
    document.getElementById('d-period').textContent = '时期：' + d.period;
    document.getElementById('d-intro').textContent = d.intro;
    
    const statsHtml = Object.keys(d.stats).map(key => `
        <div class="stat-box">
            <div class="stat-key">${key}</div>
            <div class="stat-val">${d.stats[key]}</div>
        </div>
    `).join('');
    document.getElementById('d-stats').innerHTML = statsHtml;
    document.getElementById('d-tech-text').textContent = d.tech;
    const tagsHtml = d.tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('');
    document.getElementById('d-tags').innerHTML = tagsHtml;

    document.getElementById('detail-overlay').classList.add('open');
}

function closeDetail() {
    document.getElementById('detail-overlay').classList.remove('open');
}

window.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('detail-overlay');
    if(overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) closeDetail();
        });
    }
});