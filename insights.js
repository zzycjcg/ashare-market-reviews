window.reviewArchive={"2026-12-25": true, "2026-12-24": true, "2026-12-23": true, "2026-12-22": true, "2026-12-21": true, "2026-12-18": true, "2026-12-17": true, "2026-12-16": true, "2026-12-15": true, "2026-12-14": true, "2026-12-11": true, "2026-12-10": true, "2026-12-09": true, "2026-12-08": true, "2026-12-07": true, "2026-12-04": true, "2026-12-03": true, "2026-12-02": true, "2026-12-01": true, "2026-11-30": true, "2026-11-27": true, "2026-11-26": true, "2026-11-25": true, "2026-11-24": true, "2026-11-23": true, "2026-11-20": true, "2026-11-19": true, "2026-11-18": true, "2026-11-17": true, "2026-11-16": true, "2026-11-13": true, "2026-11-12": true, "2026-11-11": true, "2026-11-10": true, "2026-11-09": true, "2026-11-06": true, "2026-11-05": true, "2026-11-04": true, "2026-11-03": true, "2026-11-02": true, "2026-10-30": true, "2026-10-29": true, "2026-10-28": true, "2026-10-27": true, "2026-10-26": true, "2026-10-23": true, "2026-10-22": true, "2026-10-21": true, "2026-10-20": true, "2026-10-19": true, "2026-10-16": true, "2026-10-15": true, "2026-10-14": true, "2026-10-13": true, "2026-10-12": true, "2026-10-09": true, "2026-10-08": true, "2026-09-30": true, "2026-09-29": true, "2026-09-28": true, "2026-09-24": true, "2026-09-23": true, "2026-09-22": true, "2026-09-21": true, "2026-09-18": true, "2026-09-17": true, "2026-09-16": true, "2026-09-15": true, "2026-09-14": true, "2026-09-11": true, "2026-09-10": true, "2026-09-09": true, "2026-09-08": true, "2026-09-07": true, "2026-09-04": true, "2026-09-03": true, "2026-09-02": true, "2026-09-01": true, "2026-08-31": true, "2026-08-28": true, "2026-08-27": true, "2026-08-26": true, "2026-08-25": true, "2026-08-24": true, "2026-08-21": true, "2026-08-20": true, "2026-08-19": true, "2026-08-18": true, "2026-08-17": true, "2026-08-14": true, "2026-08-13": true, "2026-08-12": true, "2026-08-11": true, "2026-08-10": true, "2026-08-07": true, "2026-08-06": true, "2026-08-05": true, "2026-08-04": true, "2026-08-03": true, "2026-07-31": true, "2026-07-30": true, "2026-07-29": true, "2026-07-28": true, "2026-07-27": true, "2026-07-24": true, "2026-07-23": true, "2026-07-22": true, "2026-07-21": true, "2026-07-20": true, "2026-07-17": true, "2026-07-16": true, "2026-07-15": true, "2026-07-14": true, "2026-07-13": true, "2026-07-10": true, "2026-07-09": true, "2026-07-08": true, "2026-07-07": true, "2026-07-06": true, "2026-07-03": true};
(() => {
  const data = window.reviewEvidence;
  if (!data) return;
  const r = data.current, m = r.market, prev = r.previous;
  const page = (location.pathname.split('/').pop() || 'index.html').replace(/^(close|repair)-/,'');
  const root = document.querySelector('main');
  const article = document.querySelector('#article');
  const $ = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const btn = (text, click) => {
    const el = $('button',text,'desk-button');
    el.type='button';
    el.onclick=click;
    return el;
  };
  const decimal=(n,signed=false) => n==null?'—': (signed&&n>0?'+':'')+n.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
  const pct=(v,signed=false) => v==null?'—':decimal(v*100,signed)+'%';
  const pp=v=>v==null?'—':decimal(v,true)+' 个百分点';
  const money=v=>v==null?'—':decimal(v/1e8,true)+' 亿元';
  const table=(headers, rows) => {
    const box=$('div',null,'table-scroll'), t=$('table');
    box.tabIndex=0;
    const head=t.createTHead().insertRow();
    for(const label of headers) head.append($('th',label));
    const body=t.createTBody();
    for(const row of rows) {
      const tr=body.insertRow();
      for(const v of row) {
        const td=tr.insertCell();
        if(v instanceof Node) td.append(v);
        else td.textContent=v??'—';
      }
    }
    box.append(t);
    return box;
  };
  function fold(title,...nodes) {
    const el=$('details',null,'desk-fold');
    el.append($('summary',title),...nodes);
    return el;
  }
  const panel=$('section',null,'desk');
  panel.id='insights';
  const header=root.querySelector('.report-header');
  header.after(panel);
  const line=$('div',null,'desk-meta');
  const titles={current:'当前复盘',close:'收盘冻结',repair:'早间补全快照'};
  if(data.versions?.length && page!=='risk-watch.html'){
    const choices=$('nav',null,'desk-filters');
    choices.setAttribute('aria-label','报告版本');
    for(const key of ['current',...data.versions]){
      if(key!=='current'&&data.editionPages&&!data.editionPages[key]?.includes(page.slice(0,-5)))continue;
      const a=$('a',titles[key],'desk-button');
      const base=location.pathname==='/'?r.day+'/':'';
      a.href=base+(key==='current'?'':key+'-')+page;
      if(key===data.edition)a.setAttribute('aria-current','page');
      choices.append(a);
    }
    if(choices.childElementCount>1)line.append(choices);
  }
  const wide=['sectors.html','strong-stocks.html'].includes(page);
  if(wide){
    const ws=root.closest('.workspace');
    ws.classList.add('wide-review');
    const expand=btn('显示全部列',()=>{
      const open=ws.classList.toggle('full-columns');
      expand.textContent=open?'仅看关键列':'显示全部列';
      expand.setAttribute('aria-pressed',String(open));
      window.dispatchEvent(new Event('resize'));
    });
    expand.setAttribute('aria-pressed','false');
    line.append(expand);
  }
  if(line.childElementCount)header.append(line);
  const caption=(text)=>$('p',text,'desk-note');
  const targets=Object.fromEntries([...document.querySelectorAll('.topics a')].map(a=>[a.getAttribute('href').split('/').pop().replace(/^(close|repair)-/,''),a.href]));
  const watch=r.riskWatch;
  if(watch && page==='price-limits.html' && targets['risk-watch.html']){
    const highs=watch.events.filter(x=>x.level>=3 && x.sealed);
    if(highs.length){
      const alert=$('a','避雷针 · '+highs.map(x=>x.name+' R'+x.level).join('、')+'　查看风险依据 ›','risk-alert');
      alert.href=targets['risk-watch.html'];
      header.append(alert);
    }
  }
  if(page==='risk-watch.html' && watch){
    const trading=watch.trading;
    panel.classList.add('risk-watch');
    const levels=['已解除','R1 关注','R2 警戒','R3 高危','R4 已公告 ST'];
    const active=watch.events.filter(x=>x.level>0);
    const cleared=watch.events.filter(x=>x.level===0);
    const bar=$('div',null,'desk-bar'), filter=$('div',null,'desk-filters');
    const input=$('input',null,'desk-filter');
    input.type='search';
    input.placeholder='搜索代码、名称或事件';
    input.setAttribute('aria-label',input.placeholder);
    bar.append($('h2',trading?'个股风险':'非 ST 个股风险'),input);
    const sections=[['verified','已核实事件',active],['leads','待核线索',watch.leads],['closed','近期解除',cleared]]
      .map(([id,title,rows])=>{
        const box=$('section'),heading=$('h2',title),list=$('div');
        box.id='risk-'+id;
        box.append(heading,list);
        return {box,heading,list,title,rows};
      });
    const source=(url,text='公告原文')=>{
      const link=$('a',text);
      if(/^https:\/\//.test(url))link.href=url;
      link.target='_blank';
      link.rel='noopener noreferrer';
      return link;
    };
    function eventRow(x){
      const detail=$('details',null,'risk-event');
      const row=$('summary'),name=$('strong',x.name),body=$('div',null,'risk-history');
      name.append($('small',x.code+(x.sealed?' · 涨停':'')));
      const description=$('span',x.text);
      description.append($('small',x.groups.join(' / ')+'　'+x.day));
      row.append($('b',levels[x.level],'risk-level level-'+x.level),name,description);
      if(x.level)body.append($('p',(x.excluded?'已按 ST 同等过滤':x.level>=3?'高危观察 · 保留原复盘':'保留观察')+'　'+x.follow));
      for(const [day,text,url] of x.history){
        const item=$('div');
        item.append($('time',day),$('span',text),source(url,'查看依据 ↗'));
        body.append(item);
      }
      detail.append(row,body);
      return detail;
    }
    function leadRow(x){
      const row=$('div',null,'risk-lead'),name=$('strong',x.name);
      name.append($('small',x.code));
      const desc=$('span');
      desc.append(source(x.source,x.text+' ↗'),$('small',x.groups.join(' / ')+'　'+x.day));
      row.append($('b',x.update?'进展待核':x.priority?'优先核查':'标题命中',x.priority?'risk-level level-2':'risk-level'),name,desc);
      return row;
    }
    const tradeBox=$('section',null,'exit-watch');
    tradeBox.id='risk-trading';
    // Older snapshots have no label or calendar date. Never infer a date from the browser clock.
    const stateTitle=s=>s.label??({
      blocked:'已锁定退市',critical:'若下一交易日收盘低于 '+decimal(s.floor)+' 元，则锁定退市',
      open:'持续观察',reached:'已触及退市指标',unknown:'暂无法测算',reset:'已达标',near:'接近门槛'
    })[s.state];
    const stateOrder=['blocked','critical','reached','open','unknown','near','reset'];
    function showPath(x,kind){
      const s=x[kind], isPrice=kind==='price';
      const facts=[
        caption((isPrice?'股价线 1.00 元':'市值线 '+x.capLimit/1e8+' 亿元')+'　最近交易日 '+x.quoteDay+
          '　收盘 '+decimal(x.close)+' 元'+(x.paused?'　停牌中':'')+(s.since?'　起算 '+s.since:'')),
      ];
      if(s.blockedSince)facts.push(caption('首次测算为“已锁定退市”的日期为 '+s.blockedSince+'。'));
      if(s.path){
        const when=trading.nextDay||'下一交易日';
        facts.push(caption(when+' 预计涨停价 '+decimal(s.path[0])+' 元，临界价 '+decimal(s.floor)+' 元。'+
          (s.state==='blocked'?'即使涨停也低于临界价。':'收盘恰好等于临界价，仍有机会在期限内达标。')));
        facts.push(caption('假设限幅保持 '+Math.round(100*s.ratio)+'%，每个有效交易日涨停价四舍五入到分。'+
          (isPrice?'':'假设总股本不变，恢复所需股价约 '+decimal(s.target)+' 元。')+
          (s.need?'最快第 '+s.need+' 个交易日可恢复。':'余下 '+s.left+' 日全部涨停也无法恢复。')));
        facts.push(table(['后续交易日','累计天数¹','假设涨停价（元）','能否回线'],
          s.path.map((v,i)=>['第 '+(i+1)+' 日',s.count+i+1,decimal(v),v>=s.target?'可回线':'仍低于门槛'])));
        facts.push(caption('¹ 天数按原窗口编号。首次收盘回线即中断连续计数，之后仅展示假设价格路径。'));
      }else if(s.incomplete)facts.push(caption('起点附近有缺失，连续天数仅为已知下限。'));
      if(s.reset)facts.push(caption('最近一次回线 '+s.reset+'。'));
      const notices=watch.leads.filter(a=>a.code===x.code && a.groups.includes('交易类退市'));
      for(const a of notices)facts.push(source(a.source,a.day+'　'+a.text+' ↗'));
      facts.push(caption('按普通 A 股情景估算，未纳入除权、重组及特殊交易安排。以发行人公告和交易所决定为准。'));
      popup(x.name+'（'+x.code+'） · 风险测算',caption(stateTitle(s)),...facts);
    }
    function riskGrid(rows,kind){
      const price=kind==='price';
      rows.sort((a,b)=>stateOrder.indexOf(a[kind].state)-stateOrder.indexOf(b[kind].state) ||
        b[kind].count-a[kind].count || a.close-b.close);
      const grid=table(['个股','风险测算',price?'收盘价':'市值 / 线（亿）','连续日','剩余日','次日临界价','第20日上限','最少涨停数'],
        rows.map(x=>{
          const s=x[kind], stock=btn(x.name,()=>showPath(x,kind));
          stock.append($('small',x.code+(x.paused?' · 停牌':'')));
          const [condition,result]=stateTitle(s).split('，则');
          const label=$('span',condition,'exit-state is-'+s.state);
          if(result)label.append($('span','则'+result));
          label.dataset.sort=String(stateOrder.length-stateOrder.indexOf(s.state));
          if(s.reset)label.append($('small',s.reset.slice(5)));
          return [stock,label,price?decimal(x.close):decimal(x.cap/1e8)+' / '+x.capLimit/1e8,
            s.incomplete?'≥'+s.count:s.count,s.left,decimal(s.floor),decimal(s.ceiling),s.need??(s.state==='blocked'?'超出窗口':'—')];
        }));
      grid.classList.add('exit-grid');
      sortable(grid.querySelector('table'));
      return grid;
    }
    function renderTrading(term,group){
      tradeBox.hidden=group!=='全部' && group!=='交易类退市';
      if(tradeBox.hidden)return;
      const rows=trading.rows.filter(x=>(x.code+x.name+'交易类退市').toLowerCase().includes(term));
      const broken=rows.filter(x=>x.price?.count);
      const normal=broken.filter(x=>!x.st),st=broken.filter(x=>x.st);
      const count=(list,key)=>list.filter(x=>x.price.state===key).length;
      const title=$('h2','交易类退市 · 股价预警');
      const stats=$('div',null,'exit-stats');
      for(const [label,value] of [['非 ST 破元',normal.length],['已锁定退市',count(normal,'blocked')],
                                 ['次日可能锁定',count(normal,'critical')],['已触及退市指标',count(normal,'reached')]]){
        const item=$('div');
        item.append($('span',label),$('b',value+' 只'));
        stats.append(item);
      }
      tradeBox.replaceChildren(title,stats,
        caption('“锁定退市”指按当前涨跌幅限制，即使连续涨停，第 20 个交易日收盘仍低于 1 元。最终以交易所决定为准。点击个股查看测算。'));
      if(normal.length)tradeBox.append(riskGrid(normal,'price'));
      function extra(label,items,kind){
        if(!items.length)return;
        const detail=fold(label+' · '+items.length+' 只',riskGrid(items,kind));
        detail.open=!!term;
        tradeBox.append(detail);
      }
      extra('ST 破元跟踪，其中测算已锁定退市 '+count(st,'blocked')+' 只',st,'price');
      for(const flag of [false,true]){
        const label=flag?'ST':'非 ST';
        extra(label+' 市值低于门槛',rows.filter(x=>x.st===flag && x.market?.count),'market');
      }
      extra('非 ST 低价观察（1.00 至 1.50 元）',rows.filter(x=>!x.st && x.price?.state==='near'),'price');
      extra('近 20 日回到 1 元及以上',rows.filter(x=>x.price?.state==='reset'),'price');
      extra('临近市值线（不超过门槛的 1.5 倍）',rows.filter(x=>x.market?.state==='near'),'market');
      extra('近 20 日市值回线',rows.filter(x=>x.market?.state==='reset'),'market');
      const vol=rows.filter(x=>x.volume);
      if(vol.length)tradeBox.append(fold('成交量预警 · '+vol.length+' 只',
        table(['个股','90 日累计（股）','120 日累计（股）','120 日门槛（股）'],
          vol.map(x=>[x.name+'（'+x.code+'）',x.volume.recent,x.volume.total,x.volume.limit]))));
      const c=trading.coverage;
      tradeBox.append(fold('计算口径与覆盖范围',
        caption('按不复权收盘价计算。停牌暂停计数，收盘达到 1 元即重新计数。收盘价等于临界价时仍有机会达标。“已触及退市指标”表示已连续 20 个交易日低于相应门槛。市值测算假设股本不变，以市值门槛替代 1 元股价门槛。'),
        caption('普通 A 股按当前限幅推演，不含除权或特殊安排。A+B 股须另核 B 股，跨市场股本口径待核。市值按同日总市值初筛，主板 5 亿元、创业板及科创板 3 亿元。均不自动改变 ST 状态。'),
        caption('行情样本 '+c.eligible+' 只，缺报价 '+c.missingPrice+' 只，市值缺失或待核 '+c.missingCap+' 只。90 / 120 日成交量样本 '+c.volume90+' / '+c.volume120+' 只。主板门槛 375 / 500 万股，创业板及科创板 150 / 200 万股。股东人数仅核对公告线索。')));
    }
    let group='全部';
    function render(){
      const term=input.value.trim().toLowerCase();
      if(trading)renderTrading(term,group);
      for(const button of filter.children)button.setAttribute('aria-pressed',button.textContent===group);
      for(const {box,heading,list,title,rows} of sections){
        const hits=rows.filter(x=>(group==='全部'||x.groups.includes(group)) &&
          (x.code+x.name+x.text).toLowerCase().includes(term));
        heading.textContent=title+' · '+hits.length+(rows===watch.leads?' 条':' 只');
        list.replaceChildren();
        if(!hits.length)list.append(caption('当前范围暂无匹配记录。'));
        if(rows===watch.leads){
          list.append(caption('仅依据标题筛查。请核对事件主体、影响和后续进展，未核实前不影响选股。'));
          let offset=0;
          const more=btn('显示更多',()=>{
            more.remove();
            list.append(...hits.slice(offset,offset+10).map(leadRow));
            offset+=10;
            if(offset<hits.length)list.append(more);
          });
          more.click();
        }else list.append(...hits.map(eventRow));
      }
    }
    for(const label of ['全部',...watch.groups]){
      filter.append(btn(label,()=>{group=label;render();}));
    }
    input.oninput=render;
    const feed=watch.feed;
    const scope=caption('非 ST 已核实高危及以上 '+active.filter(x=>x.level>=3).length+' 只。'+(trading?'交易类风险单独测算。':''));
    const scan=feed.length?'巨潮公告覆盖 '+feed.at(-1)[0]+' 至 '+feed[0][0]+' 中的 '+feed.length+' 个自然日，共 '+feed.reduce((n,x)=>n+x[1],0).toLocaleString('zh-CN')+' 条沪深公告。':'本期公告扫描尚无数据。';
    const coverage=fold('数据覆盖与分级规则',
      caption(scan+'按公告日期回看，补录时间 '+watch.generated.slice(0,16).replace('T',' ')+'。待核线索保留近 '+watch.window+' 个自然日。'),
      caption('R1 提醒，R2 跟踪。经人工核实的 R3 高危、R4 已公告 ST 自处置生效日起在强弱股和涨跌停研究中排除。公告列表仅覆盖非 ST，交易类监测另列 ST。'),
      caption('突发事件包括核心人员变动、失联与舆情澄清。当前仅扫描公告标题并补充人工核实记录，未接入实时新闻和社交媒体。未命中不代表没有风险。'));
    panel.append(bar,scope,coverage,filter);
    const missing=Object.keys(watch.errors);
    if(missing.length || !feed.some(x=>x[0]===r.day))panel.append($('p',!feed.length&&!missing.length?'该日没有公告快照，以下为历史复盘。':'公告扫描待补　'+(missing.join('、')||r.day),'field-notice'));
    if(trading)panel.append(tradeBox);
    for(const section of sections)panel.append(section.box);
    render();
    article.replaceChildren(panel);
  }
  function evidence(label,slug,text){
    const el=$('a',null,'desk-source');
    el.href=targets[slug]||'#article';
    el.append($('strong',label),$('span',text));
    panel.append(el);
  }
  function popup(title,...items) {
    const dialog=$('dialog',null,'evidence-dialog'), bar=$('div',null,'desk-bar');
    bar.append($('strong',title),btn('关闭',()=>dialog.close()));
    dialog.append(bar,...items);
    dialog.setAttribute('aria-label',title);
    document.body.append(dialog);
    dialog.onclose=()=>dialog.remove();
    dialog.showModal();
  }
  const research=r.research;
  const signedPct=x=>pct(x,true);
  const point=x=>x==null?'—':decimal(100*x);
  const featureNames=['上涨占比','涨停占涨跌停合计','涨停封板率','连板晋级率','昨日首板收益中位数'];
  function reviewLink(day){
    const link=$('a',day);
    const base=targets['index.html'];
    if(base && (!window.reviewArchive || Object.hasOwn(window.reviewArchive,day)))
      link.href=new URL('../'+day+'/index.html',base).href;
    return link;
  }
  function moodView(q){
    const e=q.emotion, block=$('section',null,'cycle-view');
    const line=$('div',null,'cycle-heading');
    const score=$('div',null,'cycle-score');
    score.append($('span','短线情绪'),$('strong',e.score==null?'待满 20 日':point(e.score)+' 分'));
    if(e.change!=null)score.append($('small','日变 '+decimal(100*e.change,true)+' 分'));
    const strip=$('div',null,'cycle-strip');
    strip.setAttribute('aria-label','最近 20 个交易日情绪分数，点击查看当日复盘');
    for(const [day,value] of q.trend){
      const bar=reviewLink(day);
      bar.textContent='';
      bar.title=day+'　'+(value==null?'暂无评分':point(value)+' 分');
      bar.setAttribute('aria-label',bar.title);
      if(day===r.day)bar.setAttribute('aria-current','date');
      const fill=$('span');
      fill.style.height=Math.max(3,(value??0)*100)+'%';
      fill.style.background=value==null?'var(--line)':value>=.75?'var(--up)':value<=.25?'var(--down)':'var(--accent)';
      bar.append(fill);
      strip.append(bar);
    }
    const chart=$('div',null,'cycle-chart'),axis=$('div',null,'cycle-axis');
    axis.append($('span',q.trend[0][0].slice(5)),$('span','近 '+q.trend.length+' 日 · 0 至 100 分'),$('span',r.day.slice(5)));
    chart.append(strip,axis);
    line.append(score,chart);
    const factors=table(['观察项','当日','相对此前20日分位'],featureNames.map((label,i)=>[label,pct(e.values[i],i===4),pct(e.ranks[i])]));
    block.append(line,fold('查看情绪依据',factors,caption('五项分位等权平均，同值取中间排名。任一项样本不足时暂停评分。')));
    return block;
  }
  function similarView(q){
    const first=q.similar[0], box=fold('历史相似行情 · '+q.similar.length+' 日'+(first?'　最接近 '+first.day:''));
    if(!first)box.append(caption(q.features.includes(null)?'当日指标尚未形成完整窗口。':'暂无距离合格且已到期的历史样本。'));
    const labels=[...featureNames.map(n=>n+'分位'),'20 日线上占比','成交额倍数 ÷ 2（上限 1）'];
    if(first)box.append(table(['复盘日','差距','到期日','5日涨幅','次开至期末','期间最低收益'],q.similar.map(x=>[
      reviewLink(x.day),btn(point(x.distance)+' 分',()=>popup('相似程度 · '+x.day,
        table(['维度',r.day,x.day,'绝对差'],labels.map((label,i)=>[label,point(q.features[i]),point(x.features[i]),point(Math.abs(q.features[i]-x.features[i]))])),
        caption('各项换算至 0 至 100 分。差距为七项绝对差的平均值。'))),
      x.end,signedPct(x.ret),signedPct(x.fromOpen),signedPct(x.adverse)
    ])));
    box.append(caption('在 2026 年已回放的交易日中比较五项情绪分位、20 日线上占比和成交额相对前 20 日均额的倍数。平均差距不超过 15 分，最多取 5 日。点差距看明细。'),
      caption('案例后 5 个交易日必须在本日前结束，各案例区间互不重叠。涨幅和最低收益以沪深300案例日收盘为基准，次开列从次日开盘计至第 5 日收盘。小样本仅供对照。'));
    return box;
  }
  const pre=r.preRank;
  function signalLink(day){
    const a=$('a',day);
    if(targets['strong-stocks.html'] && (!window.reviewArchive || window.reviewArchive[day]))
      a.href=new URL('../'+day+'/strong-stocks.html#pre-rank',targets['strong-stocks.html']).href;
    return a;
  }
  function breakdown(x){
    const rows=[x,...(x.control?[x.control]:[])];
    const detail=table(['样本','个股','当日','5日','20日','成交（亿）','前20日均额（亿）','相对放量'],
      rows.map((v,i)=>[i?'对照':'触发',v.name+' '+v.code,...[v.pct,v.r5,v.r20].map(z=>signedPct(z/100)),
        decimal(v.amount/1e8),decimal(v.prior/1e8),decimal(v.ratio)+' 倍']));
    popup(x.name+' · '+x.code,detail,
      caption(x.peers?x.industry+' · 其余可比成分上涨占比 '+pct(x.peers[0])+'，平均涨幅 '+signedPct(x.peers[1]/100)+'。':'缺当时可用的同行样本，未用后来的分类回填。'),
      caption(x.financeDate?'融资余额截至 '+x.financeDate+'，近 5 个交易日变化 '+decimal(x.financing/1e4,true)+' 万元。':'无可比融资数据。'),
      caption(x.control?'与同日同涨跌幅限制、涨幅及成交额相近的未放量突破股配对。':'未匹配到同日对照，仅计入全样本。'));
  }
  function triggerName(x){
    return btn(x.name+' '+x.code,()=>breakdown(x));
  }
  function rankHistory(code){
    const trace=pre?.traces?.[code];
    if(!trace)return [];
    const rows=trace.events;
    const checks=Object.entries(follow?.traces?.[code]||{});
    const recoveries=Object.entries(r.recovery?.traces?.[code]||{});
    return [$('h3','首次进榜前的提示 · '+trace.first+' 首次进榜'),
      ...(recoveries.length?[table(['突破日','收复日','连续低于突破收盘','最低偏离','收复后20日','最大回撤'],
        recoveries.map(([day,x])=>[signalLink(day),recoveryLink(x.day),x.below+' 日',signedPct(x.bottom),x.end?signedPct(x.ret):'未到期',signedPct(x.dd)]))]:[]),
      ...(checks.length?[table(['提示日','确认日','确认依据','等待期涨幅','确认后20日','最大回撤'],
        checks.map(([day,x])=>[signalLink(day),confirmLink(x.day),reasons(x.flags),signedPct(x.waiting),x.end?signedPct(x.ret):'未到期',signedPct(x.dd)]))]:[]),
      ...(rows.length?[table(['提示日','相对放量','封板','提前日','20日到期','收盘收益','最大回撤','次开收益'],
        rows.map(x=>[signalLink(x.day),decimal(x.ratio)+' 倍',x.sealed?'是':'否',x.lead??(x.end?'未进榜':'待核'),
          x.end||'未到期',signedPct(x.ret),signedPct(x.dd),signedPct(x.openRet)])),
        caption('只列本年首次进榜前的提示，保留没有在 20 日内进榜的记录。次日开在涨停价或数据不可比时，次开收益留空。')]:
        [caption('当前历史范围内没有符合条件的进榜前提示。')])];
  }
  function triggerRules(){
    return fold('筛选口径与限制',
      caption('沪深当日正常交易、有涨跌幅限制的非 ST、非退市股票，排除一字涨停。要求 2026 年以来未进过强榜前 20，当日上涨、成交不少于 5,000 万元、收盘达到含当日的 20 日最高价（含并列）、近 5 日累计涨幅至少 5%。'),
      caption('个股当日成交额除以前 20 日均额，再除以市场对应倍数，达到 2 倍记一次。随后 20 日不重复计数。行业剔除个股自身，融资使用前一交易日相对再前 5 日的余额变化。两项只辅助观察。'),
      caption('首次进榜按本年已记录的强榜前 20 计算，区别于进入底层观察池。按复盘日滚动回算，行情和融资可能包含事后修订。'));
  }
  const follow=r.continuation;
  const criteria={held:'守住突破位',active:'成交活跃',pullback:'缩量回升',second:'二次放量',seal:'封板后承接',industry:'持续强于同行'};
  const reasons=flags=>['pullback','second','seal'].filter(k=>flags[k]).map(k=>criteria[k]).join('、');
  function confirmLink(day){
    const a=signalLink(day);
    if(a.hasAttribute('href'))a.hash='confirmation';
    return a;
  }
  function confirmRules(){
    return fold('确认条件与对照口径',
      caption('从首次放量突破后的第 2 至第 5 个交易日逐日检查，确认时仍未进强榜。每次触发最多确认一次，确认日排除一字涨停。'),
      caption('等待期间收盘均守住触发前 19 日最高收盘价，确认日收盘至少回到触发日收盘，期间每日成交额的中位数至少为触发前 20 日均额的 1.5 倍。另需满足以下任一项。'),
      caption('缩量回升要求期间有下跌，每个下跌日成交额不超过触发日的 75%，当日收涨。二次放量要求收盘突破触发以来高点，成交额不低于触发日且较昨日增加至少 20%。封板后承接要求触发日封板且之后各日收盘均不低于触发日。'),
      caption('相对同行比较同一时点行业内其他可比股票的每日等权复合表现。要求累计跑赢且超过一半交易日跑赢，仅作辅助观察。缺可用快照时留空。'));
  }
  function confirmDetails(x){
    popup(x.name+' · '+x.code+'　突破后第 '+x.days+' 日',
      caption('触发日 '+x.origin+'　确认日 '+x.day+'　'+reasons(x.flags)),
      caption('以触发日收盘为基准，前高 '+signedPct(x.floor)+'，含触发日的最低收盘相对变化 '+signedPct(x.low)+'。等待期涨幅 '+signedPct(x.waiting)+' 不计入确认后收益。'),
      table(['日期','当日涨幅','相对触发日','成交额 / 触发日','成交额 / 前20日均额'],x.bars.map(([d,a,b,c,v])=>[d,signedPct(a),signedPct(b),decimal(c)+' 倍',decimal(v)+' 倍'])),
      caption('均额固定取触发前 20 个交易日。'+(x.relative==null?'暂无同口径行业数据。':'等待期相对同行 '+pp(x.relative*100)+'。')+(x.control?'同日对照代码 '+x.control+'。':'未找到可用的同日对照。')));
  }
  function showFive(section,box,placeholder){
      const controls=$('div',null,'desk-filters');
      const search=filterInput(box,placeholder);
      let expanded=false;
      const toggle=btn('',()=>{expanded=!expanded;render();});
      function render(){
        let n=0;
        for(const tr of box.querySelectorAll('tbody tr')){
          const match=tr.textContent.includes(search.value.trim());
          if(match)n++;
          tr.hidden=!match||(!expanded&&n>5);
        }
        toggle.hidden=n<=5;
        toggle.textContent=expanded?'收起至 5 只':'查看全部 '+n+' 只';
        toggle.setAttribute('aria-expanded',String(expanded));
        window.dispatchEvent(new Event('resize'));
      }
      search.oninput=render;
      box.querySelector('thead').addEventListener('click',render);
      controls.append(search,toggle);
      section.append(controls,box);
      render();
  }
  if(follow&&page==='strong-stocks.html'){
    const section=$('section',null,'pre-rank');
    section.id='confirmation';
    section.append($('h2','突破后持续性确认'),caption('今日首次确认 '+follow.new.length+' 只 · 仍在观察 '+follow.watching+' 只。按等待天数、代码排列，点击股票查看逐日依据。'));
    if(follow.new.length){
      const box=table(['股票','确认依据','等待','触发日','等待期涨幅','成交额中位数 / 前20日均额','相对同行'],
        follow.new.map(x=>[btn(x.name+' '+x.code,()=>confirmDetails(x)),reasons(x.flags),x.days+' 日',signalLink(x.origin),
          signedPct(x.waiting),decimal(x.turn)+' 倍',pp(x.relative==null?null:x.relative*100)]));
      showFive(section,box,'搜索股票或确认依据');
    }
    section.append(confirmRules());
    panel.append(section);
  }
  const recovery=r.recovery;
  function recoveryLink(day){
    const a=signalLink(day);
    if(a.hasAttribute('href'))a.hash='recovery';
    return a;
  }
  function recoveryRules(){
    return fold('回调与收复口径',
      caption('放量突破后第 3 至 15 个交易日，收盘连续至少 2 日低于突破日收盘，期间最低偏离达到 −3% 或更低，随后首次收回突破日收盘价。按前收参考价衔接，排除收复日一字涨停、已进强榜及资格中断的样本。'),
      caption('成交额倍数以本轮连续回调期间的成交额中位数为基准。持续性确认只看截至收复日的记录。两个观察组可能重叠，未改变强榜排名。'));
  }
  if(recovery&&page==='strong-stocks.html'){
    const section=$('section',null,'pre-rank');
    section.id='recovery';
    section.append($('h2','回调后收复突破价'),caption('今日收复 '+recovery.new.length+' 只 · 点击个股查看突破以来的逐日变化。'));
    if(recovery.new.length){
      const box=table(['个股','突破日','等待','连续回调','最低偏离','收复日涨幅','成交额倍数','已通过持续性确认'],
        recovery.new.map(x=>[btn(x.name+' '+x.code,()=>popup(x.name+' · '+x.code,
          caption('突破日 '+x.origin+'，收复时相对突破日收盘 '+signedPct(x.waiting)+'。'+(x.control?'同日对照 '+x.control+'。':'无同日对照。')),
          table(['交易日','涨跌幅','相对突破日收盘','成交额 / 突破日'],x.bars.map(([d,v,g,a])=>[d,signedPct(v),signedPct(g),decimal(a)+' 倍'])))),
          signalLink(x.origin),x.days+' 日',x.below+' 日',signedPct(x.bottom),signedPct(x.bars.at(-1)[1]),decimal(x.turnover)+' 倍',x.confirmed?'是':'否']));
      showFive(section,box,'搜索股票名称或代码');
    }
    section.append(recoveryRules());
    panel.append(section);
  }
  if(pre&&page==='strong-stocks.html'){
    const section=$('section',null,'pre-rank');
    section.id='pre-rank';
    const n=pre.signals.length;
    section.append($('h2','强股进榜前观察'),caption('今日新增 '+n+' 只 · '+pre.pending+' 条尚未满 20 日。按相对放量倍数排列。点击个股核对同日对照，点击下方强榜个股可回看此前提示。'));
    if(pre.arrivals.length){
      section.append($('h3','今日首次进榜 · '+pre.arrivals.length+' 只'),
        table(['个股','此前触发','提前交易日','相对放量'],pre.arrivals.map(x=>[btn(x.name+' '+x.code,()=>popup(x.name+' · '+x.code,...rankHistory(x.code))),
          x.hit?signalLink(x.hit.origin):'未检出',x.hit?.lead,x.hit?decimal(x.hit.evidence.ratio)+' 倍':'—'])));
    }
    if(n){
      const box=table(['个股','相对放量','当日','近5日','近20日','行业','同行上涨占比','上日融资5日变化（万）'],
        pre.signals.map(x=>[triggerName(x),decimal(x.ratio)+' 倍',...[x.pct,x.r5,x.r20].map(z=>signedPct(z/100)),
          x.industry,pct(x.peers?.[0]),x.financing==null?'—':decimal(x.financing/1e4,true)]));
      const controls=$('div',null,'desk-filters');
      const search=filterInput(box,'搜索名称、代码或行业');
      let all=false;
      const toggle=btn('',()=>{all=!all;render();});
      function render(){
        const query=search.value.trim();
        const matches=Array.from(box.querySelectorAll('tbody tr')).filter(tr=>tr.textContent.includes(query));
        const shown=new Set(all?matches:matches.slice(0,5));
        for(const tr of box.querySelectorAll('tbody tr'))tr.hidden=!shown.has(tr);
        toggle.textContent=all?'收起至 5 只':'查看全部 '+matches.length+' 只';
        toggle.hidden=matches.length<=5;
        toggle.setAttribute('aria-expanded',String(all));
        window.dispatchEvent(new Event('resize'));
      }
      search.oninput=render;
      box.querySelector('thead').addEventListener('click',render);
      controls.append(search,toggle);
      section.append(controls,box);
      render();
    }
    section.append(triggerRules());
    panel.append(section);
  }
  if(page==='index.html'){
    const strip=$('section',null,'market-pulse');
    strip.id='market-overview';
    strip.setAttribute('aria-label','今日概览');
    const turnover=(label,value,comparison,base)=>{
      const metric=$('div',null,'turnover');
      const delta=m.total_amount!=null && base>0 ? (m.total_amount-base)/1e8 : null;
      const change=delta==null?'—':Math.abs(delta)<0.005?'持平':
        (delta>0?'增加 ':'减少 ')+decimal(Math.abs(delta))+' 亿';
      const line=$('small',comparison+' ');
      line.append($('span',change,delta>=0.005?'rise':delta<=-0.005?'fall':''));
      metric.append($('span',label+'（亿元）'),$('strong',value==null?'—':decimal(value/1e8)),line);
      strip.append(metric);
    };
    turnover('沪深成交额',m.total_amount,'较上日',data.priorTurnover);
    turnover('前5日均额',data.priorTurnoverMean5,'较均额',data.priorTurnoverMean5);
    // Keep the published breadth counts, including flat stocks. A rounded ratio
    // cannot reconstruct them, particularly on days with suspended securities.
    const marketList=article.querySelector('#市场层 + ul');
    // The overview replaces the original percentage-based turnover line.
    for(const item of marketList?.children || []){
      if(item.textContent.trim().startsWith('沪深逐股成交额')) item.hidden=true;
    }
    const counts=marketList?.textContent.match(/上涨\/下跌\/平盘[：:]\s*(\d+)\/(\d+)\/(\d+)/);
    if(counts){
      const breadth=$('div',null,'breadth');
      const labels=$('div'), bar=$('div',null,'breadth-bar');
      bar.setAttribute('aria-hidden','true');
      for(const [i,name] of ['上涨','平盘','下跌'].entries()){
        const count=Number(counts[[1,3,2][i]]);
        const label=$('span',name+' ',['rise','','fall'][i]);
        label.append($('b',count.toLocaleString('zh-CN')));
        labels.append(label);
        const part=$('i');
        part.style.flexGrow=count;
        bar.append(part);
      }
      breadth.append(labels,bar,$('small','上涨占比 '+pct(m.up_ratio)+(prev?.up_ratio!=null?'　上日 '+pct(prev.up_ratio):'')));
      strip.append(breadth);
    }
    const last=r.limits.history?.at(-1);
    if(last && targets['price-limits.html']){
      const limit=$('a',null,'pulse-limits');
      limit.href=targets['price-limits.html'];
      limit.append($('span','涨停 / 跌停（非 ST）'),$('strong',last[0]??'—','rise'), ' / ', $('strong',last[1]??'—','fall'),
        $('small','涨停封板率 '+pct(last[4])));
      strip.append(limit);
    }
    panel.append(strip);
    const indices=root.querySelector('.index-summary');
    if(indices)panel.append(indices);
    if(research)panel.append(moodView(research));
    const archive=fold('更多观察与历史对照');
    if(research)archive.append(similarView(research));
    evidence('指数与均线','indices.html','沪深300 近60日 '+pct(m.r60==null?null:m.r60/100,true)+'。站上20日均线的个股占比 '+pct(m.p20)+'，五日前 '+pct(m.p20old)+'。站上60日均线的个股占比 '+pct(m.p60)+'。');
    const breadthNote=counts?'':'上涨占比 '+(prev?pct(prev.up_ratio)+' → ':'')+pct(m.up_ratio)+'。';
    evidence('首板收益','price-limits.html',breadthNote+'昨日首板打板样本中，亏损至少 5% 的占 '+pct(m.loss)+'。');
    evidence('成交与融资','margin.html','成交额近 250 日分位 '+pct(m.amount_percentile_250)+'。融资余额截至 '+(m.financeDate||'待补')+'，单日 '+money(m.financing?.[1])+'，5日 '+money(m.financing?.[5])+'。');
    const lead=(r.comparableRotation||r.rotation)[0], heavy=[...r.rotation].sort((a,b)=>b[5]-a[5])[0];
    if(lead) evidence('行业排名','sectors.html',lead[0]+(r.comparableRotation?' 可比涨幅居首 ':' 涨幅居首 ')+pct(lead[4]/100,true)+'。成交占比最高为'+heavy[0]+'，占比 '+pct(heavy[5])+'，涨跌幅 '+pct(heavy[4]/100,true)+'。'+(r.snapshot.reconstructed?'行业按固定成分回算。':''));
    if(research){
      const f=research.finance.windows.find(x=>x.n===5);
      if(f)evidence('融资与量价','margin.html','截至 '+research.finance.anchor+'，近 5 日融资余额变化 '+money(f.change)+'，沪深300 '+signedPct(f.ret)+'，成交额环比 '+signedPct(f.volume)+'。');
    }
    const alerts=r.deviationPool?.alerts;
    if(alerts) evidence('次日边界','strong-stocks.html',['+','-'].map(s=>(s==='+'?'上行':'下行')+' '+alerts[s].filter(x=>x.flat.length).length+' 只').join('，')+'。假设分类指数持平，仅统计价格可达的严重异动条件。');
    if(pre)evidence('进榜前观察','strong-stocks.html','今日放量突破 '+pre.signals.length+' 只。'+(follow?'此前突破股中今日确认 '+follow.new.length+' 只。':'')+'首次进榜 '+pre.arrivals.length+' 只，其中 '+pre.arrivals.filter(x=>x.hit).length+' 只在前 20 日内触发过。');
    for(const link of panel.querySelectorAll(':scope > .desk-source')){
      if(['融资与量价','次日边界','进榜前观察'].includes(link.firstChild.textContent))archive.append(link);
    }
    const checks=Object.values(m.check);
    if(prev) archive.append(fold('昨日观察 · '+checks.filter(x=>x===true).length+' 项成立，'+checks.filter(x=>x===false).length+' 项未成立，'+checks.filter(x=>x==null).length+' 项待核',
        table(['观察项','今日对照'],prev.testNext.map((t,i)=>[t,checks[i]==null?'待核':checks[i]?'成立':'未成立'])),
        caption('昨日领涨前五今日等权超额 '+pp(m.winnerExcess)+'。涉及固定成分的历史观察仅供复盘。')));
    if(m.testNext?.length)archive.append(fold('下一日核对',caption(m.testNext.join('、')+'。')));
    panel.append(archive);
    if(r.zeroEtf?.length) panel.append(caption('交易所明确披露份额为零的产品 '+r.zeroEtf.join('、')+'。保留官方零值，不据此推断资金流向。'));
    if(m.etf.length) panel.append(fold('ETF 份额方向 · 按交易所核对',table(['市场','增加','减少','不变','不可比'],m.etf.map(([k,...v])=>[k==='SSE'?'上交所':'深交所',...v]))));
    const coverage=r.coverage;
    const quality=fold('来源与原始校验日志');
    quality.append(caption((r.gaps.length?'待补 · ':'')+(m.report_version==='final'?'定稿':'初版')+' · '+(data.edition==='repair'?'早间补数':data.edition==='close'?'收盘冻结':r.mode==='close'?'含冻结信号':'历史重算')+' · '+r.generated.slice(0,16).replace('T',' ')),
      $('p','行情 '+coverage[0]+' 只，估值 '+coverage[1]+' 只，已公告盈利状态 '+coverage[2]+' 只。ETF 原始与派生 '+coverage[3]+' / '+coverage[4]+'，宽基代表 '+coverage[5]+'/10。有效市值 '+m.cap+' 只。'+(m.derivedCap?'其中 '+m.derivedCap+' 只按历史股本和当日收盘价计算。':'')),
      $('p','ETF 数据日　上交所 '+(m.lastEtf.SSE||'未取得')+'　深交所 '+(m.lastEtf.SZSE||'未取得')+'。'+(r.gaps.length?'缺失专题待补。':'')+'时间为上海本地生成时间，重算结果不作为当时的前瞻记录。'));
    const issues=[];
    if(r.limits.untimed) issues.push('缺最后封板时间 '+r.limits.untimed+' 只');
    if(m.derivedCap) issues.push('推算市值 '+m.derivedCap+' 只');
    if(r.snapshot.reconstructed) issues.push('行业固定成分回算');
    if(r.deviationPool?.feed===false) issues.push('异动披露待补');
    const delays=new Set();
    for(const risk of r.riskExclusions||[]){
      const note=$('p',risk.name+'（'+risk.code+'）自 '+risk.effective+' 起在复盘选股中按 ST 同等排除。'+risk.reason+'。');
      const source=$('a','风险依据');
      source.href=risk.notice;
      note.append(source);
      if(risk.delayed){
        delays.add(risk.code);
        const period=r.olderReports?.find(([code])=>code===risk.code)?.[2];
        note.append('　公司已公告 '+risk.delayed+' 期财报延期，当前可用报告期为 '+period+'。');
      }
      quality.append(note);
    }
    const pending=(r.olderReports||[]).filter(([code])=>!delays.has(code));
    if(pending.length){
      issues.push('财报期次待核 '+pending.length+' 只');
      quality.append($('p','报告期早于 '+r.reportBaseline+'，可能为披露推迟或采集缺口。'),
        table(['代码','个股','当前报告期'],pending));
    }
    if(issues.length) quality.append(caption(issues.join(' · ')));
    if(r.gaps.length) quality.append($('p',r.gaps.join('、')));
    if(r.revisions?.length) quality.append($('h3','已保存的原始版本摘要'),
      table(['上海时间','版本','记录性质','成交（亿）','涨 / 跌'],r.revisions.map(([ts,v,source,amount,u,d])=>
        [ts,v==='final'?'首次定稿':'初版',source==='prospective_observation'?'真实观察':'历史重建',decimal(amount==null?null:amount/1e8),u+' / '+d])));
    const h=[...article.querySelectorAll('h2')].find(t=>t.textContent==='数据质量');
    if(h?.nextElementSibling){
      quality.append(h.nextElementSibling);
      h.after(quality);
    }
  }
  if(page==='indices.html'){
    const n=r.index.rows.filter(x=>x[1]!=null);
    panel.append($('h2',n.filter(x=>x[1]>0).length+' / '+n.length+' 个有效指数站上60日均线'),
      caption('同一周期对照 · 全市场 '+pct(m.p60)+' 的个股站上 60 日均线。'),
      caption('涨幅差 = 中证2000 涨幅 − 沪深300 涨幅。滑动任一走势图可同步对照日期。'),
      table(['今日','5日','10日','20日','60日'],[r.index.spread.map(pp)]),
      fold('各指数距均线和高点的距离',table(['指数','距60日均线','距60日最高收盘'],r.index.rows.map(([name,v,w])=>[name,pct(v,true),pct(w,true)]))));
  }
  if(page==='margin.html'){
    const a=r.margin;
    if(research){
      const f=research.finance;
      panel.append($('h2','融资余额与量价对照'),
        caption('共同数据日 '+(f.anchor||'待披露')+(f.anchor&&f.anchor!==r.day?' · 早于复盘日，以下价格和成交额同步回退。':'。')));
      if(f.windows.length)panel.append(table(['周期','融资增减（亿）','沪深300','成交额环比','基准日'],
        f.windows.map(x=>[x.n+' 日',x.change==null?'—':decimal(x.change/1e8,true),signedPct(x.ret),signedPct(x.volume),x.base])),
        caption('成交额比较沪深 A 股本期与紧邻前一期同长度交易日的总额。'));
      else panel.append(caption('暂缺可对齐的两市余额和行情。'));
    }
    panel.append(caption('融资数据日　上交所 '+(a.dates.SSE||'待披露')+'　深交所 '+(a.dates.SZSE||'待披露')+'　两市共同数据日 '+(a.asof||'待披露')));
    for(const [key,label] of [['leaders','融资余额前20'],['plus','近5日融资增额前20'],['minus','近5日融资减额前20']]) {
      if(a[key].length) panel.append(fold(label+' · 资金变化',table(['代码','个股','行业','余额（亿）','5日增减（亿）','融资买入占成交额','提示'],
        a[key].map(([k,name,b,x,y,z,w])=>[k,name,b,decimal(x),decimal(y,true),pct(z),w]))));
    }
    panel.append(caption(a.leaders.length?'低成交指当日不足 5,000 万元。无成交或融资买入超过成交额时不计算占比。':'个股融资增减等待两市明细与可比数据。'));
  }
  function promotionLadder(table, tiers, scope) {
    if (!tiers?.length) return;
    const wrap=table.closest('.table-scroll');
    const heading=article.querySelector(scope ? 'h3[id^="20-厘米"]' : '#涨停分析');
    if (!wrap || !heading) return;
    // Keep the original table (including its dialogs) as the accessible fallback.
    const note=heading.nextElementSibling?.nextElementSibling;
    const tableHelp=!scope && note?.textContent.includes('名单默认显示') ? note : null;
    const view=$('section',null,'promotion');
    view.setAttribute('aria-label',scope?'20 厘米晋级天梯':'全市场晋级天梯');
    const controls=$('div',null,'promo-switch');
    const cardButton=btn('天梯',()=>switchView(true)), tableButton=btn('表格',()=>switchView(false));
    controls.append(cardButton,tableButton);
    function switchView(cards) {
      wrap.hidden=cards;
      if (tableHelp) tableHelp.hidden=cards;
      view.hidden=!cards;
      cardButton.setAttribute('aria-pressed',String(cards));
      tableButton.setAttribute('aria-pressed',String(!cards));
      window.dispatchEvent(new Event('resize'));
    }

    const all=tiers.flatMap(t=>t.cards);
    const industryMode=all.some(s=>s.industry);
    const unknown=industryMode?'未分类':'未明确';
    const topic=s=>s.industry
      ? s.industry.detail || (s.industry.primary ? '二级·'+s.industry.primary : unknown)
      : s.theme||unknown;
    const counts=new Map();
    for(const s of all) counts.set(topic(s),(counts.get(topic(s))||0)+1);
    const topics=[...counts].sort(([a,x],[b,y])=>
      Number(a===unknown)-Number(b===unknown) || y-x || a.localeCompare(b,'zh-CN'));
    const colors=new Map(topics.map(([t],index)=>[t,t===unknown?'neutral':String(index%7)]));
    const filters=$('div',null,'promo-filters'), buttons=new Map();
    const more=$('select'), list=$('div',null,'promo-lanes');
    const label=$('div',null,'promo-head');
    const status=$('span');
    status.setAttribute('aria-live','polite');
    label.append($('span','目标梯队'),status);
    const moreLabel=industryMode?'更多行业':'更多题材';
    more.setAttribute('aria-label',moreLabel);
    more.append(new Option(moreLabel,''));
    function filter(t) {
      for (const [name,button] of buttons) button.setAttribute('aria-pressed',String(t===name));
      more.value=buttons.has(t)?'':t;
      for(const lane of list.children) {
        let n=0;
        for(const card of lane.querySelectorAll('.promo-stock')) {
          card.hidden=Boolean(t && card.dataset.topic!==t);
          if (!card.hidden) n++;
        }
        lane.hidden=!n;
      }
      status.textContent=t ? t+' · '+counts.get(t)+' 只，左侧统计为完整梯队' : '晋级在前，断板在后';
    }
    for (const [i,[t,n]] of [['',all.length],...topics].entries()) {
      if(i>6) {
        more.append(new Option(t+'（'+n+'）',t));
        continue;
      }
      const button=btn((t||'全部')+' '+n,()=>filter(t));
      if(t)button.dataset.tint=colors.get(t);
      buttons.set(t,button);
      filters.append(button);
    }
    more.onchange=()=>filter(more.value);
    if(more.length>1)filters.append(more);
    // Frozen pages from before industry cards retain their original evidence links.
    const evidence=new Map();
    for (const h of document.querySelectorAll('#classification-stock-lists h3[id^="题材依据-"]')) {
      const title=h.nextElementSibling?.textContent.trim();
      const items=h.nextElementSibling?.nextElementSibling;
      const match=title?.match(/（(\d{6})）\s*·\s*(\d{4}-\d{2}-\d{2})$/);
      if(match && items?.localName==='ul') evidence.set(match[1]+'@'+match[2],{title,items});
    }
    function showIndustry(s) {
      const item=s.industry;
      const lines=$('ul');
      for(const [key,label] of [['primary','二级行业'],['detail','三级行业']]) {
        const date=item[key+'Date'];
        const source=date ? '（快照 '+date+(item[key+'Rebuilt']?'，固定成分回算':'')+'）' : '';
        lines.append($('li',label+'　'+(item[key]||'—')+source));
      }
      popup(s.name+'（'+s.code+'） · '+item.day,lines);
    }
    function stockCard(s) {
      const won=s.state==='晋级'||s.state==='首板';
      const entry=evidence.get(s.code+'@'+s.themeDay);
      const cell=$(s.industry||entry?'button':'div',null,'promo-stock '+(won?'sealed':'missed'));
      if(s.industry||entry) {
        cell.type='button';
        cell.setAttribute('aria-haspopup','dialog');
        cell.onclick=()=>s.industry?showIndustry(s):popup(entry.title,entry.items.cloneNode(true));
      }
      cell.dataset.topic=topic(s);
      cell.title=s.name+'（'+s.code+'） · '+(s.one?'一字板':s.state)+' · '+topic(s);
      const name=$('strong',s.name);
      cell.append(name);
      if(won){
        const clock=(label,value)=> {
          const time=$('span',null,'promo-clock');
          time.append($('small',label),$('span',value||'—'));
          return time;
        };
        cell.append(clock('首',s.first),clock('末',s.last));
      } else {
        cell.append($('span',s.state,'promo-state'),
          $('b',s.change==null?'—':signedPct(s.change/100),s.change>0?'gain':s.change<0?'loss':''));
      }
      const tag=$('span',topic(s),'promo-tag');
      tag.dataset.tint=won?colors.get(topic(s)):'neutral';
      cell.append(tag);
      return cell;
    }
    for (const row of tiers) {
      const lane=$('div',null,'promo-lane'), summary=$('div',null,'promo-tier');
      const body=$('div',null,'promo-grid');
      const first=row.height===1;
      summary.append($('strong',first?'首板':row.height+'板'));
      if(first)summary.append($('span',row.up+' 只'));
      else {
        summary.append($('span',row.up+' 晋 · '+row.broken+' 断'));
        const other=row.cards.length-row.up-row.broken;
        if(other)summary.append($('span',other+' 只另列'));
        summary.append($('b',pct(row.rate)));
      }
      summary.append($('small','封板 '+pct(row.seal)));
      for (const s of row.cards) body.append(stockCard(s));
      const aside=$('div',null,'promo-aside');
      aside.append(summary);
      lane.append(aside,body);
      list.append(lane);
    }
    const hint=$('div','红底显示今日封板股的首次、末次封板时间。灰底显示未晋级股的今日涨跌幅，断板含炸板。','promo-help');
    const themes=$('div',industryMode
      ? '按同花顺三级行业筛选。缺少三级分类时标注「二级·」。点击个股查看行业和快照日期，未晋级股沿用上一交易日分类。'
      : all.some(s=>s.themeDay)
      ? '点击个股查看同花顺涨停原因和全部概念。首板、晋级取今日，未晋级沿用上一交易日。「行业·」为行业兜底，题材仅供复盘。'
      : '题材为推测，晋级和首板用今日题材，未晋级沿用昨日题材。','promo-help');
    view.append(filters,fold('天梯说明',hint,themes),label,list);
    filter('');
    heading.classList.add('promo-heading');
    heading.append(controls);
    wrap.before(view);
    switchView(true);
  }

  if(page==='price-limits.html'){
    const p=r.limits, h=p.history, last=h.at(-1);
    article.querySelectorAll('table.limit-up-ladder').forEach((el,i)=>promotionLadder(el,p.ladders?.[i],i));
    const overview=root.querySelector('.limit-summary');
    const strategy=article.querySelector('#打板分析');
    if(strategy)strategy.after(panel);
    else if(overview)overview.after(panel);
    if(p.exit){
      const e=p.exit;
      const label=b=>b===1?'首板':b?b+'板':'待核';
      const detail=fold('退出跟踪 · 仍受限 '+e.pending.length+' 笔　今日延后计价 '+e.resolved.length+' 笔'+(e.unknown.length?'　中断 '+e.unknown.length+' 笔':''),
        caption('昨日触板样本按今日状态分组。普通跌停仅提示流动性风险。一字跌停、停牌延至首个正常交易且非一字跌停日，按收盘模拟计价。遇缺失行情中断。'),
        table(['梯队','样本','普通跌停','一字跌停','停牌','缺数据'],e.groups.map(([b,...xs])=>[label(b),...xs])));
      for(const [title,items] of [['今日延后计价',e.resolved],['仍受限',e.pending],['缺数据中断',e.unknown]]){
        if(items.length) detail.append($('h3',title),table(['个股','原计价日','梯队','原因','原收益','延后交易日','延后收益'],
          items.map(x=>[x.name+' '+x.code,x.day,label(x.boards),x.reason,pct(x.mark,true),x.delay,items===e.resolved?pct(x.wealth-1,true):'—'])));
      }
      panel.append(detail);
      detail.append(caption('仅用日线模拟，无法确认排队成交。封板、炸板是昨日收盘后分组。'));
    }
    const risks=[];
    const breakdown=[];
    for(const [b,all,yes,no,excluded,trapped,halted] of p.groups){
      for(const [tag,[n,med,win,tail,loss]] of [['全部',all],['封板',yes],['炸板',no]]){
        if(n)breakdown.push([b===1?'首板':b?b+'板':'待核',tag,n,pct(med,true),pct(win),pct(tail,true),pct(loss)]);
      }
      if(trapped.length||halted.length) risks.push(caption((b||'待核')+'板 · 今日跌停 '+(trapped.join('、')||'无')+'，停牌 '+(halted.join('、')||'无')));
    }
    if(risks.length)panel.append(fold('昨日打板后今日跌停或停牌的个股',...risks));
    if(breakdown.length) panel.append(fold('按梯队查看收益分布与退出风险',table(['梯队','昨日状态','有效','中位数','正收益占比','P10','亏损≥5%'],breakdown),
        caption('封板和炸板按昨日收盘事后分组，触板时尚未知。P10 为收益第 10 百分位。')));
    const metrics=['涨停','跌停','涨停高度','跌停高度','涨停封板率','跌停封板率','连板晋级率','首板收益率','首板亏损≥5%','首板炸板收益率'];
    const rows=metrics.map((name,i)=>{
      const series=h.map(x=>x[i]),v=last[i], yesterday=h.at(-2)?.[i];
      const vals=series.filter(x=>x!=null), low=Math.min(...vals), high=Math.max(...vals);
      const fmt=x=>i<4?x:pct(x);
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 122 32');svg.setAttribute('width',122);svg.setAttribute('height',32);
      const path=document.createElementNS(svg.namespaceURI,'path');
      path.setAttribute('d',series.map((x,j)=>x==null?'':(series[j-1]==null?'M':'L')+(j+1)+' '+(29-26*(x-low)/(high-low||1))).join(' '));
      path.setAttribute('stroke','#254ebc');path.setAttribute('stroke-width',1.25);path.setAttribute('fill','none');svg.append(path);
      return [name,fmt(v),fmt(yesterday),svg,...[20,60,120].map(n=>{
        const xs=series.slice(-n).filter(x=>x!=null);
        return xs.length===n?pct((xs.filter(x=>x<v).length+.5*xs.filter(x=>x===v).length)/n):'—';
      })];
    });
    const comparison=fold('昨日对照与近120日走势',table(['指标','今日','昨日','最近120日','20日分位','60日分位','120日分位'],rows),caption('窗口含当日，相同值取中间排名，样本不足或中途缺失不计算。'));
    (overview||panel).append(comparison);
    comparison.append(caption('封板率分母为今日触板 '+(p.touched??'—')+' 家，晋级率分母为昨日涨停 '+(p.denominator??'—')+' 家。最后封板时间覆盖 '+p.timed+'/'+last[0]+'。'+(!p.timed?'未取得时间，按代码展示。':p.timed<last[0]?'缺少时间的 '+(last[0]-p.timed)+' 只排在各梯队末尾，仍计入涨停家数。':'')));
    if(!p.timed) {
      for(const e of article.querySelectorAll('a')) if(e.textContent==='查看时间') e.textContent='查看行业';
      for(const row of document.querySelectorAll('#classification-stock-lists table')) {
        if(row.tHead?.textContent.includes('最后封板时间')) row.classList.add('untimed');
      }
    }
  }
  function filterInput(box,placeholder){
    const input=$('input',null,'desk-filter');
    input.size=24;
    input.type='search';input.placeholder=placeholder;input.setAttribute('aria-label',placeholder);
    input.oninput=()=>{for(const tr of box.querySelectorAll('tbody tr')) tr.hidden=!tr.textContent.includes(input.value.trim());};
    return input;
  }
  if(page==='sectors.html'){
    const s=r.snapshot;
    const rankings=JSON.parse(document.getElementById('sector-ranks')?.textContent||'null');
    const boardGroup='板块与二级行业';
    function stockRanks(name,group,clean=false){
      const rawLists=rankings?.groups[group]?.[name];
      if(!rawLists)return [];
      const lists=(clean && rankings.comparable[name])||rawLists;
      const layout=$('div',null,'sector-ranks');
      for(const [index,title] of ['涨幅前 10','成交额前 10'].entries()){
        const block=$('section'), codes=lists[index];
        block.append($('h3',title));
        if(!codes.length){
          block.append(caption('暂无有效数据'));
        }else{
          const grid=table(['股票','代码','涨幅','成交额（亿）','量比'],codes.map((code,i)=>{
            const [stock,change,amount,ratio]=rankings.quotes[code];
            const label=$('span',null,'sector-stock');
            label.append($('small',String(i+1)),stock);
            const codeText=$('span',code,'sector-code');
            const move=$('span',pct(change==null?null:change/100,true),change>0?'rise':change<0?'fall':'');
            return [label,codeText,move,decimal(amount==null?null:amount/1e8),decimal(ratio)];
          }));
          grid.querySelector('table').setAttribute('aria-label',name+' '+title);
          block.append(grid);
        }
        layout.append(block);
      }
      const scope=group===boardGroup?'二级行业':group;
      return [caption(r.day+'　'+scope+' · '+(clean?'可比成分':'原始成分')),layout,
        caption('量比 = 当日成交量 ÷ 前 5 个交易日平均成交量。停牌或样本不足时显示 —。同值按代码排序。')];
    }
    panel.append(caption('二级行业 · '+(s.snapshot_date||'暂无快照')+(s.reconstructed?' 固定成分回算，不纳入行业信号。':' 当时可用快照。')+'概念共享成分，成交额不可叠加。'));
    const tags=['前十','新进入','持续','掉队','全部'];
    const raw=new Map(r.rotation.map(x=>[x[12],x])), hasClean=!!r.comparableRotation;
    const modes=$('div',null,'desk-filters'), filters=$('div',null,'desk-filters');
    const lists=[];
    let mode=0, selected='前十';
    function choose(){
      [...modes.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===mode)));
      for(const b of filters.children) b.setAttribute('aria-pressed',String(b.textContent===selected));
      lists.forEach((list,i)=>{
        list.hidden=i!==mode;
        for(const tr of list.querySelectorAll('tbody tr')) tr.hidden=selected==='前十'?Number(tr.cells[2].textContent)>10:selected!=='全部'&&tr.cells[4].textContent!==selected;
      });
      window.dispatchEvent(new Event('resize'));
    }
    for(const tag of tags) filters.append(btn(tag,()=>{selected=tag;choose();}));
    for(const [i,rows] of (hasClean?[r.comparableRotation,r.rotation]:[r.rotation]).entries()){
      const clean=hasClean&&i===0;
      if(hasClean)modes.append(btn(clean?'可比涨幅':'原始涨幅',()=>{mode=i;choose();}));
      const list=table(['行业',clean?'可比涨幅':'涨幅','排名','昨日','变化',...(clean&&research?['近5日前十天数','近5日跑赢天数']:[]),...(clean?['原始涨幅','原排名','中位数']:[]),'上涨占比','连续前十','成交占比','占比日变','超额'],
        rows.map(([name,rank,old,tag,ret,share,delta,up,ex,days,leader,rest,id])=>{
          const run=research?.sectors[id];
          const info=r.sectorDetails?.[id],original=raw.get(id),excluded=info?.excluded||[];
          return [btn(name+(excluded.length?' *':''),()=>popup(name,
            ...stockRanks(name,boardGroup,clean),
            caption('等权涨幅 '+pct(ret/100,true)+'，以下按当前口径剔除领涨成分。'),
            table(['领涨成分','剔除后','连续前十'],[[leader,rest==null?'—':pct(rest/100,true),days+' 天']]),
            ...(clean&&run?[caption('近 5 日排名 '+run.rank.join(' → ')+'，日均超额 '+pp(run.excess)+'。')]:[]),
            ...(info?[caption('原始领涨股 '+(original[10]||'—')+' 对原始涨幅贡献 '+pp(info.contribution)+'。可比样本 '+info.n+' 只。')]:[]),
            ...(excluded.length?[table(['可比口径排除','涨幅'],excluded.map(([stock,v])=>[stock,pct(v/100,true)]))]:[]))),
            pct(ret/100,true),rank,old,tag,...(clean&&research?[run?.top,run?.wins]:[]),...(clean?[pct(original[4]/100,true),original[1],pct(info.median/100,true)]:[]),
            pct(up),days,share!=null&&share<.0001?'小于0.01%':pct(share),pp(delta==null?null:delta*100),pp(ex)];
        }));
      list.classList.add('rotation-table');
      const essential=['行业','可比涨幅','涨幅','排名','昨日','变化','上涨占比','成交占比','超额'];
      for(const th of list.querySelectorAll('th')){
        if(essential.includes(th.textContent))continue;
        for(const row of list.firstChild.rows) row.cells[th.cellIndex].classList.add('extra-col');
      }
      lists.push(list);
    }
    if(hasClean){
      if(research)panel.append(caption(Object.keys(research.sectors).length?'近 5 日跑赢天数按行业涨幅高于全市场等权涨幅统计。点击行业查看排名变化。':'同口径数据不足 5 日。'));
      panel.append(caption('可比榜剔除无涨跌幅限制或限制状态未知的个股。* 表示有剔除，点击行业查看贡献。成交额及下方原始榜保留全部成分。'));
    }
    const tools=$('div',null,'rotation-tools');
    tools.append(modes,filters);
    const boardNotes=[...article.querySelectorAll(':scope > p')].filter(p=>/^(沪深 A 股全市场成交额|前 5／10／20 日均额)/.test(p.textContent));
    const rules=fold('排名口径与分类日期',...panel.querySelectorAll(':scope > .desk-note'),...boardNotes,
      caption('昨日排名、连续前十和市场等权超额跟随所选口径。'));
    const title=$('h2','行业排名');
    title.id='industry-ranking';
    panel.prepend(title);
    panel.append(tools,...lists,rules);
    choose();
    if(r.unmatched.length) panel.append(fold('未分类 '+r.unmatched.length+' 只 · 成交 '+decimal(r.unmatched.reduce((a,x)=>a+(x[2]||0),0)/1e8)+' 亿元',
        table(['代码','个股','成交额（亿元）'],r.unmatched.map(([k,n,v])=>[k,n,v==null?'—':decimal(v/1e8)]))));
    for(const t of article.querySelectorAll('.sector-table')){
      const header=t.tHead.rows[0].cells[0].textContent.trim();
      const group=header==='板块'?boardGroup:header;
      for(const tr of t.tBodies[0].rows){
        const cell=tr.cells[0],name=cell.textContent.trim();
        if(rankings?.groups[group]?.[name]){
          cell.replaceChildren(btn(name,()=>popup(name,...stockRanks(name,group))));
        }
      }
      if(t.tBodies[0].rows.length<=5)continue;
      const box=t.parentNode;
      const details=fold('展开 '+t.tBodies[0].rows.length+' 条明细');
      box.before(details);
      details.append(filterInput(box,'搜索板块'),box);
    }
  }
  if(page==='strong-stocks.html'){
    const pool=r.deviationPool;
    if(pool&&pool.eligible!=null){
      const scope=$('section',null,'deviation-pool');
      scope.id='deviation-pool';
      const codes={399107:'深证 A 指',399102:'创业板综','000002':'上证 A 股指数','000688':'科创 50'};
      const labels=['全部','临近','移出','越线','回落'];
      const group=x=>x.phase.includes('移出')?'移出':x.phase.includes('越线')?'越线':x.phase.includes('回落')?'回落':'临近';
      const precise=v=>v==null?'—':v.toFixed(4);
      const amt=v=>v==null?'—':decimal(v/1e8);
      const title=$('div',null,'desk-meta');
      title.append($('h2','异动窗口观察池'),caption('沪深 '+pool.eligible.toLocaleString('zh-CN')+' 只可计算 · 在池 '+new Set(pool.rows.map(x=>x.code)).size+' 只'));
      scope.append(title);
      if(pool.missing.length)scope.append(caption('分类指数缺失，暂停对应市场观察 · '+pool.missing.map(b=>codes[b]).join('、')));
      const rules=fold('计算口径与限制',
        caption('排除 ST、退市整理、停牌和无涨跌幅限制日。按连续有效交易日，在最近 10 日、30 日内分别取以当日收盘为终点的最大累计偏离。偏离 = 个股区间涨幅 − 对应分类指数区间涨幅，逐日参考价衔接除权除息。'),
        caption('达到 90 / 180 个百分点进入观察，达到 95 / 190 标记贴近。贴近且最强区间用满窗口时，记为临近换窗，同一轮只统计首次。昨日贴近且最大偏离用满窗口，今日基期移出、股价不跌且偏离下降，记为窗口移出。达到 100 / 200 标记收盘越线。其余跌出观察区的记录为回落。事件后继续跟踪 5 日，仍在区内则保留。回落后重新进入观察区按新一轮统计，期间越线单列。'),
        caption(pool.checks?'滚动观察保留原始区间。次日测算另按披露重算，主板 3 日内 ±20、创业板和科创板 ±30，10 日内同向分别 4 次和 3 次。严重偏离看 10 日 +100 / −50 和 30 日 +200 / −70。单位为百分点。':'旧版只模拟上行，未计入重算与多次异动。'),
        caption('移出仅描述滚动区间变化。日线无法判定控价意图，模型不能确认监管解除。'));
      const names={'3+':'普通↑','3-':'普通↓','10+':'10日↑','10-':'10日↓','30+':'30日↑','30-':'30日↓','repeat+':'同向多次↑','repeat-':'同向多次↓',turn:'换手异常'};
      const labelOf=(ks,empty='—')=>ks==null?'待补':ks.map(k=>names[k]||k).join('、')||empty;
      const state=a=>a.observed==null?'披露待补':a.observed.join()!==a.model.join()?'需复核':'一致';
      const atLimit=(a,sign)=>a?.next?labelOf(a.next[sign].atLimit,'未达价格线'):'—';
      function ruleDetail(a){
        if(!a)return [];
        const alarm=a.observed?.join()!==a.model.join();
        const note=$('div',null,'rule-reading');
        note.append($('strong','今日披露　'+labelOf(a.observed,'未见记录')),caption('收盘测算　'+labelOf(a.model,'未达线')+(alarm?'　·　'+state(a):'')));
        if(a.follow)note.append(caption(a.follow.day+' 严重异动后第 '+a.follow.age+' 日　累计 '+pct(a.follow.change,true)+'　相对指数 '+pp(100*a.follow.excess)));
        if(alarm&&a.observed)note.append(caption('两种结果有差异。请核对行情精度、停牌缺口和原始披露。后续按公开记录重算。'));
        const rows=[3,10,30].map((w,i)=>{
          const v=a.values[w],last=[a.normal,...a.severe][i];
          const t=[a.threshold,100,200][i],b=[-a.threshold,-50,-70][i];
          return [w+' 日',precise(v?.up[0]),precise(v?.down[0]),'+'+t+' / '+b,last||'—'];
        });
        const parts=[note,$('h3','按披露重算的偏离（百分点）'),
          table(['窗口','最高偏离','最低偏离','上 / 下界','此前重算依据日'],rows),
          caption('10 日内同向普通异动　上行 '+a.todayUp+' / '+a.count+' 次，下行 '+a.todayDown+' / '+a.count+' 次。下一交易日保留上行 '+a.up+' 次、下行 '+a.down+' 次。')];
        if(a.count===4)parts.push(caption(a.turn?'主板 3 日累计换手 '+decimal(a.turn.total)+'%，日均为此前 5 日的 '+decimal(a.turn.ratio)+' 倍。门槛为 20% 且 30 倍。':'换手率样本不足或窗口已重算。'));
        if(a.next){
          const directions=['+','-'].map(sign=>{
            const scen=a.next[sign];
            const heading=$('h3',(sign==='+'?'次日涨停':'次日跌停')+'　'+decimal(scen.limit)+' 元　'+atLimit(a,sign));
            const grid=table(['触发条件','指数 −1%','指数持平','指数 +1%','持平触线价','较收盘'],
              scen.details.map(x=>[labelOf(x.kinds),precise(x.minus),precise(x.dev),precise(x.plus),decimal(x.price),pct(x.change,true)]));
            return [heading,grid];
          });
          parts.push(...directions.flat(),caption('情景表显示涨跌停时的偏离值。触线价按指数持平逐分测算，横线表示在价格限制内不可达。假设正常交易、无除权除息、涨跌幅限制不变。未预测换手及其他认定。'));
        }
        if(a.notices.length){
          parts.push($('h3','截至当日的公司公告'));
          for(const [day,title,url] of a.notices.slice().reverse()){
            const link=$('a',day+'　'+title,'rule-notice');
            if(url.startsWith('https://static.cninfo.com.cn/finalpage/')){link.href=url;link.target='_blank';link.rel='noopener noreferrer';}
            parts.push(link);
          }
        }
        return parts;
      }
      if(pool.alerts){
        scope.append($('h3','次日严重异动边界'),caption('指数持平时，按距触线所需涨跌幅的绝对值从小到大排列。压力情景额外假设上行时分类指数跌 1%，下行时涨 1%。仅表示触线可能。'));
        for(const sign of ['+','-']){
          const items=pool.alerts[sign], flat=items.filter(x=>x.flat.length), industries=new Map();
          for(const x of flat){
            const sector=pool.checks[x.code].industry||'未分类';
            industries.set(sector,(industries.get(sector)||0)+1);
          }
          const leaders=[...industries].sort((a,b)=>b[1]-a[1]).slice(0,3).map(([s,n])=>s+' '+n).join('　');
          const heading=(sign==='+'?'上行':'下行')+'可达 '+flat.length+' 只　仅压力情景 '+(items.length-flat.length)+' 只';
          if(!items.length){scope.append(caption(heading));continue;}
          const box=table(['个股','距触线','触线价','持平可达','压力新增','二级行业'],items.map(x=>{
            const a=pool.checks[x.code];
            return [btn(a.name+' '+x.code,()=>popup(a.name+' · '+x.code,...ruleDetail(a))),
                    pct(x.change,true),decimal(x.price),labelOf(x.flat),labelOf(x.extra),a.industry];
          }));
          const section=fold(heading+(leaders?'　·　'+leaders:''),filterInput(box,'搜索代码、名称或行业'),box);
          section.open=items.length<=5;
          scope.append(section);
        }
        const v=pool.verification;
        if(v)scope.append(fold('昨日边界核对 · 今日严重披露 '+v.results.length+' 项　未覆盖 '+v.results.filter(x=>x[3]==='未覆盖').length+' 项',
          table(['股票','今日披露','上日情景'],v.results.map(([k,n,ks,state])=>[n+' '+k,labelOf(ks),state]))));
      }
      if(pool.checks){
        const all=Object.values(pool.checks);
        const events=all.filter(a=>a.model.length||a.observed?.length);
        const pending=all.filter(a=>a.up>=a.count-1||a.down>=a.count-1);
        const list=Array.from(new Set([...events,...pending]));
        const count=events.filter(a=>a.observed?.length).length;
        const mismatch=events.filter(a=>state(a)==='需复核').length;
        const headline='全市场异动核对　'+(pool.feed?'披露 '+count+' 只　待复核 '+mismatch+' 只':'公开数据待补')+'　同向差一次 '+pending.length+' 只';
        const rows=list.map(a=>[btn(a.name+' '+a.code,()=>popup(a.name+' · '+a.code,...ruleDetail(a))),
          labelOf(a.observed),labelOf(a.model),state(a),a.up+' / '+a.down,atLimit(a,'+'),atLimit(a,'-')]);
        scope.append(fold(headline,caption('仅统计可计算的非 ST 沪深股票。↑ 为上行，↓ 为下行。差一次按次日窗口保留次数判断。'),
          table(['个股','公开记录','收盘测算','比对','次日保留 ↑ / ↓','次日涨停','次日跌停'],rows)));
        const tracked=all.filter(a=>a.follow).sort((a,b)=>a.follow.age-b.follow.age||b.follow.excess-a.follow.excess);
        if(tracked.length){
          const ongoing=tracked.map(a=>{
            const f=a.follow;
            return [btn(a.name+' '+a.code,()=>popup(a.name+' · '+a.code,...ruleDetail(a))),f.day,labelOf(f.kinds),f.age,
              pct(f.change,true),pp(100*f.excess),atLimit(a,'+'),atLimit(a,'-')];
          });
          scope.append(fold('严重异动后 10 日跟踪 · '+tracked.length+' 只',
            caption('以最近一次严重异动披露日收盘为起点。停牌或行情中断停止跟踪。'),
            table(['个股','异动日','披露原因','第几日','累计涨跌','相对指数','次日涨停','次日跌停'],ongoing)));
        }
        if(!pool.feed)scope.append(caption('今日交易公开信息待补。次日重算暂用模型触发结果，补齐后再核对。'));
        rules.append(caption('东方财富转录的交易公开信息按交易日核对，巨潮公告按公告日展示。沪市分指标重算，深市严重异动暂按共同重算估计。主板换手使用行情换手率。仅供核对，最终以交易所披露为准。'));
      }
      if(pool.rows.length){
        const projected=x=>x.nextSession?.windows[x.window];
        const scenario=x=>{
          const next=x.nextSession;
          if(!next)return [];
          return [
            $('h3','下一交易日涨停情景'),
            caption('若收于涨停价 '+decimal(next.limitPrice)+' 元，'+codes[x.benchmark]+' 涨跌不同时的最大偏离如下，单位为百分点。'),
            table(['窗口','指数 −1%','指数持平','指数 +1%','持平时距阈值','持平时触线价'],
              [10,30].map(w=>{
                const v=next.windows[w];
                const price=v.triggerPrice==null?'涨停仍未达':decimal(v.triggerPrice)+' 元（'+pct(v.triggerReturn,true)+'）';
                return [w+' 日',precise(v.indexDown1),precise(v.deviation),precise(v.indexUp1),precise(v.gap),price];
              })),
            caption('假设正常交易、无除权除息、涨跌幅限制不变。触线价为可交易价格内首次达到该窗口阈值的收盘价。未模拟公告重算和其他异动认定。'),
            $('h3','近 10 日实际行情')
          ];
        };
        const nextColumns=pool.rows.some(x=>x.nextSession);
        const preview=x=>{
          const v=projected(x);
          if(!v)return ['—','—'];
          const verdict=v.triggerPrice==null?'涨停仍未达':pct(v.triggerReturn,true);
          return [precise(v.deviation),$('span',verdict,v.triggerPrice==null?'':'window-trigger')];
        };
        const summary=x=>{
          const a=pool.checks[x.code],v=a?.next?.['+'];
          const first=v?.first==null?'—':decimal(v.first)+' 元'+(a.close?' ('+pct(v.first/a.close-1,true)+')':'')+' · '+labelOf(v.kinds);
          const trigger=$('span',first,v?.first!=null?'window-trigger':'');
          trigger.dataset.sort=v?.first!=null&&a.close?String(v.first/a.close-1):'—';
          return [trigger,labelOf(a?.observed),atLimit(a,'+')];
        };
        const detail=x=>popup(x.name+' · '+x.code+'　'+x.window+' 日内',
          ...ruleDetail(pool.checks?.[x.code]),
          caption('本轮入池 '+x.since+'　'+(x.eventDay?'事件日 '+x.eventDay:'正在观察')+'　最高偏离 '+precise(x.peak)+' 个百分点'),
          caption('本次最强区间从 '+x.start+' 起算，共 '+x.span+' 日。个股 '+pct(x.stockRet,true)+'，'+codes[x.benchmark]+' '+pct(x.indexRet,true)+'，相差 '+precise(x.deviation)+' 个百分点。'),
          ...(pool.checks?[$('h3','原始滚动观察 · 近 10 日')]:scenario(x)),
          table(['交易日','收盘','涨幅','成交额（亿）','偏离（百分点）','区间天数','区间首日'],x.history.map(([d,p,v,a,dev,n,base])=>[d,decimal(p),pct(v,true),amt(a),precise(dev),n,base])),
          caption('每一行按当日可用行情独立选择起点。区间首日的前收盘价为计算基准。'));
        const grouped=new Map();
        for(const x of pool.rows){
          if(!grouped.has(x.code)) grouped.set(x.code,[]);
          grouped.get(x.code).push(x);
        }
        const list=table(['个股',...(pool.checks?['次日上行首触','今日披露','涨停触及']:[]),'二级行业','状态','窗口','最大偏离','距阈值',...(nextColumns&&!pool.checks?['次日涨停偏离','次日触线涨幅']:[]),'今日涨幅','成交额（亿）','较前5日均额','入池日'],
          pool.rows.map(x=>[
            btn(x.name+' '+x.code+(grouped.get(x.code).length>1?' · 双窗口':''),()=>{
              const windows=grouped.get(x.code);
              if(windows.length===1) return detail(x);
              popup(x.name+' · '+x.code,table(['选择窗口','状态','最大偏离','距阈值'],
                windows.map(v=>[btn(v.window+' 日详情',()=>detail(v)),v.phase,precise(v.deviation),precise(v.gap)])),...ruleDetail(pool.checks?.[x.code]));
            }),...(pool.checks?summary(x):[]),x.industry,
            $('span',x.phase+(x.age?' '+x.age+'日':''),'window-state w'+labels.indexOf(group(x))),
            x.span+'/'+x.window+' 日',precise(x.deviation),precise(x.gap),...(nextColumns&&!pool.checks?preview(x):[]),pct(x.ret,true),amt(x.amount),
            x.ratio==null?'—':decimal(x.ratio)+' 倍',x.since]));
        const trRows=Array.from(list.querySelectorAll('tbody tr'));
        const filters=$('div',null,'desk-filters');
        for(const label of labels){
          const visible=new Map();
          pool.rows.forEach((x,i)=>{
            if((label==='全部'||group(x)===label)&&!visible.has(x.code))visible.set(x.code,i);
          });
          const count=visible.size;
          const button=btn(label+' '+count,()=>{
            for(const el of filters.children)el.setAttribute('aria-pressed',String(el===button));
            trRows.forEach((tr,i)=>tr.hidden=visible.get(pool.rows[i].code)!==i);
            window.dispatchEvent(new Event('resize'));
          });
          button.disabled=!count;
          button.setAttribute('aria-pressed',String(label==='全部'));
          filters.append(button);
        }
        filters.firstChild.click();
        scope.append(filters);
        if(nextColumns)scope.append(caption(pool.checks?'次日首触取普通、同向多次及 10 / 30 日严重异动中最先达到的价格，假设分类指数持平。点击个股查看双向情景与公告。':'次日按本行窗口滚动测算，假设分类指数持平、涨跌幅限制不变且无除权除息。点击个股对照 10 日和 30 日两种情景。'));
        scope.append(list,caption('每股显示一行，双窗口按原观察顺序显示首条，点击个股查看两条记录。窗口显示实际天数 / 上限。偏离和距离的单位为百分点，距离为负表示已越线。触线结果仅适用于所列模型。'));
      }else scope.append(caption('今日暂无符合条件的观察记录。'));
      scope.append(rules);
      if(pool.stats.length){
        const stats=table(['窗口','事件','追踪期','有效样本','上涨占比','收盘收益','相对指数','次开至期末','次日成交倍数','最差收益'],
          pool.stats.map(([w,kind,n,count,up,ret,ex,open,ratio,worst])=>[w+' 日',kind,n+' 日',count,pct(up),pct(ret,true),pct(ex,true),pct(open,true),ratio==null?'—':decimal(ratio)+' 倍',pct(worst,true)]));
        scope.append(fold('事件后表现 · 只统计截至当日已到期样本',stats,
          caption('按窗口和事件分组，观察后 1、3、5 日。临近换窗组在换窗前确认，不要求次日上涨。收益从事件日收盘起算，次开列从次日开盘起算，最差收益为组内最低期末收益。次日成交额对比此前 5 日均额。收益与倍数均取中位数。'),
          caption('回算从 2026 年首个交易日开始。追踪区间内停牌、转为 ST 或数据中断的样本不计入对应期限。同股不同窗口和后续越线可能重叠，未模拟成交和成本。')));
      }
      panel.append(scope);
    }
    if(pool&&pool.eligible==null)panel.append(caption('交易日历或基准数据缺失，暂停异动测算。'));
    const phases={accelerating:'盈利加速',growth_peak_risk:'增速回落',improving:'盈利改善',deteriorating:'盈利恶化',turnaround:'扭亏',loss_narrowing:'亏损收窄',loss_widening:'亏损扩大',turned_loss:'转亏',revenue_only:'收入改善',stable_or_unclear:'平稳或待确认'};
    panel.append(caption('点击股票名称查看入池证据、量价、正式财报与估值分位。首次日期从 2026 年可用观察记录起算。'));
    const reversalCodes=new Set();
    const reversalTable=[...article.querySelectorAll('table')].find(t=>t.tHead?.rows[0].cells[3]?.textContent==='距低点反弹');
    if(reversalTable){
      reversalTable.classList.add('watch-table','reversal-watch');
      const definition=reversalTable.parentElement.previousElementSibling;
      if(definition?.matches('p'))groupNotes('观察范围与入选规则',[definition]);
      for(const row of reversalTable.tBodies[0].rows){
        const [code,name,industry,rebound,five,twenty,since,status,entry,low]=Array.from(row.cells,c=>c.textContent);
        reversalCodes.add(code);
        row.cells[1].replaceChildren(btn(name,()=>popup(name+'　'+code+'　'+industry,
          caption('本轮自 '+since+' 起连续达标，当前较观察低点反弹 '+rebound+'。'),
          table(['近5日','近20日','弱势池状态'],[[five,twenty,status]]),
          caption('进入弱势池 '+entry+'。'+(low==='—'?'入池后未刷新低点，沿用入池时近 60 日最低收盘价。':'最近一次收盘新低 '+low+'。')))));
      }
    }
    for(const t of article.querySelectorAll('table')){
      if(t===reversalTable)continue;
      if(t.tHead?.rows[0].cells[0].textContent!=='代码')continue;
      t.classList.add('watch-table');
      const isWeak=Array.from(t.tHead.rows[0].cells).some(cell=>cell.textContent==='距观察低点');
      const isStrong=research&&[...t.tHead.rows[0].cells].some(cell=>cell.textContent.includes('观察高点'));
      // Stable display order only. Keep the published return ranking within each group.
      const body=t.tBodies[0];
      const priority=row=>{
        const status=r.ranks[row.cells[0].textContent.trim()]?.[0]||'';
        if(isWeak && status.includes('新低'))return 0;
        if(status.startsWith('首次进榜'))return 1;
        if(status.startsWith('回榜'))return 2;
        return 3;
      };
      body.append(...Array.from(body.rows).sort((a,b)=>priority(a)-priority(b)));
      t.tHead.rows[0].append($('th','榜单变化'),$('th','首次进榜'));
      for(const tr of t.tBodies[0].rows){
        const k=tr.cells[0].textContent.trim(),name=tr.cells[1].textContent,x=r.ranks[k];
        const v=r.cards[k]||[];
        const state=isStrong&&research.strong[k];
        if(!x){tr.insertCell().textContent='—';tr.insertCell().textContent='—';continue;}
        if(x[0].includes('停牌')) tr.cells[1].setAttribute('title','停牌中，仅保留在池跟踪');
        const change=tr.insertCell();
        change.textContent=x[0];
        if(isWeak&&reversalCodes.has(k)){
          const link=$('a','反转观察');
          link.href='#弱势反转';
          change.append(' · ',link);
        }
        tr.insertCell().textContent=x[1];
        const open=()=>popup(name+'　'+k+'　'+(x[4]||'未分类'),
          ...(state?[caption('距观察高点 '+signedPct(state.drawdown)+'，未创新高 '+state.age+' 个交易日。')]:[]),
          caption('首次入池 '+x[2][0]+'，入池时近20日 '+pct(x[2][1][20],true)+'，近60日 '+pct(x[2][1][60],true)+'。本次入池 '+x[5]+'，首次进榜 '+x[1]+'。'),
          ...(isStrong?rankHistory(k):[]),
          $('h3','正式财报与估值'),caption((v[10]||'报告期缺失')+'　可得日 '+(v[11]||'—')+'　'+(phases[v[12]]||'样本不足')),
          table(['归母净利润（累计）','扣非归母（累计）','资产负债率'],[[money(v[13]),money(v[14]),pct(v[15])]]),
          ...(v[10]&&v[10]<r.reportBaseline?[caption('财报期次待核，早于 '+r.reportBaseline+'。')]:[]),
          v.length>=28?table(['指标','倍数','窗口','分位','有效交易日','样本起始'],['PE-TTM','PB'].flatMap((l,i)=>[3,5,10].map((n,j)=>{
            const count=v[[8,18,20][j]+i], value=v[2+j*2+i];
            return [l,v[16+i]==='valid'?decimal(v[i]):'无效或缺失',n+' 年',count>1?pct(value):'—',count==null?'—':count+(count<2?' · 不足':count<500?' · 短样本':''),v[22+j*2+i]];
          }))):table(['指标','当日','3年分位','5年分位','10年分位','3年样本'],['PE-TTM','PB'].map((l,i)=>[l,v[16+i]==='valid'?decimal(v[i]):'无效或缺失',pct(v[2+i]),pct(v[4+i]),pct(v[6+i]),v[8+i]])),
          caption('不足 2 条隐藏分位，少于 500 条标注短样本。负值及极端值不参与分位。估值来自日线，财报按当日已可得版本展示。'),
          $('h3','近期量价'),table(['日期','收盘','成交额（亿）','涨幅'],x[3].slice().reverse().map(([d,c,a,f])=>[d,decimal(c),decimal(a==null?null:a/1e8),pct(f==null?null:f/100,true)])));
        tr.cells[1].replaceChildren(btn(name,open));
      }
      const block=t.parentElement, notes=[];
      while(block.previousElementSibling?.tagName==='P') notes.unshift(block.previousElementSibling),block.previousElementSibling.remove();
      const order=isWeak?'新低优先，其次为首次进榜、回榜和其他留榜。':'首次进榜优先，其次为回榜和留榜。';
      block.before(fold('筛选与出池口径',caption(order+'组内保留原涨跌幅排名。'),...notes));
    }
    const box=table(['代码','个股','首次事件','触发值'],r.candidates.map(([k,name,t,v])=>[k,name,t,decimal(v)+(t==='成交占比上升'?' 倍':t==='突破前高'?'%':' 个百分点')]));
    const early=fold('早期异动研究 · '+r.candidates.length+' 个事件，不计入强弱排名',
      caption('仅观察非 ST、非退市、未进强榜的上涨股票，成交至少 5000 万元。行业超额由非正升至 5 个百分点、成交占比达到 20 日基准两倍、首次创 20 日新高分别记录，同一规则冷却 20 个交易日。突破列展示当日涨幅。'),
      filterInput(box,'搜索代码、股票或事件'),box);
    panel.append(early,fold('异动后进榜与失败样本',
      table(['统计期','新增事件','20日到期','期间进榜','有效收益','跌幅≥5%'],r.periods||[]),
      caption('上表仅统计回算事件，按交易周和自然月累计。到期按评价日计，未到期样本不计成功或失败。下表为年初以来按事件分组的结果。'),
      table(['类型','信号','周期','到期','进榜','进榜率','提前日','收益','行业超额','不利变化','有利变化','跌≥5%','有效收益','有效超额'],
      r.early.map(([mode,title,n,total,hit,valid,lead,ret,rel,mae,mfe,loss,peers])=>[mode==='close'?'前瞻':'回算',title,n,total,hit,pct(hit/total),lead,pct(ret,true),pct(rel,true),pct(mae),pct(mfe),loss,valid,peers])),
      caption('从触发日收盘起，提前日、收益和区间有利与不利变化均为中位数。停牌或缺行情时保留事件，不计入收益。行业超额只用当时可用的同一行业。20 日内未出现三类异动的新进榜或回榜共 '+r.missed.join(' / ')+' 次。')));
    for(const p of [...article.querySelectorAll(':scope > p')].slice(0,2)) if(p.querySelector('a'))p.hidden=true;
  }
  // Keep the published tables and their handlers. Put today's observations
  // ahead of historical comparisons, including in keyboard and outline order.
  function moveBefore(id) {
    const boundary=document.getElementById(id);
    if(boundary)boundary.before(panel);
  }
  function groupNotes(title, notes) {
    if(!notes.length)return;
    const detail=fold(title);
    notes[0].before(detail);
    detail.append(...notes);
  }
  if(page==='indices.html'){
    moveBefore([...article.querySelectorAll('h2')].find(el=>el.textContent.includes('指数走势'))?.id);
    const comparison=panel.querySelector('h2');
    if(comparison)comparison.id='index-comparison';
    const note=article.querySelector('#各周期涨跌幅 + p');
    if(note?.textContent.startsWith('以上一交易日'))groupNotes('计算口径',[note]);
  }
  if(page==='margin.html'){
    moveBefore('全市场融资余额前-20');
    const comparison=panel.querySelector('h2');
    if(comparison)comparison.id='finance-comparison';
    const header=article.querySelector('#近期融资余额变化');
    if(header){
      const note=header.nextElementSibling?.nextElementSibling;
      if(note?.textContent.startsWith('单位为亿元')){
        header.append($('small','（亿元）'));
        groupNotes('计算口径',[note]);
      }
    }
  }
  if(page==='strong-stocks.html'){
    article.after(panel);
    for(const t of article.querySelectorAll('.watch-table')){
      const headings=Array.from(t.tHead.rows[0].cells,c=>c.textContent);
      const industry=headings.indexOf('二级行业');
      if(industry<0 || !(headings.includes('近60日') || t.classList.contains('reversal-watch')))continue;
      t.classList.add('watch-compact');
      for(const th of t.tHead.rows[0].cells){
        const label=th.textContent;
        const period=/^近(5|20|40|60)日$/.test(label);
        for(const row of t.rows){
          const cell=row.cells[th.cellIndex];
          if(!period && label!=='名称' && label!=='距低点反弹')cell.classList.add('watch-secondary');
          if(label==='首次进榜')cell.classList.add('extra-col');
          if(label==='名称' && cell.tagName==='TD'){
            cell.append($('small',row.cells[industry].textContent,'mobile-industry'));
          }
        }
      }
    }
    const weak=article.querySelector('#弱势股观察池');
    if(weak?.nextElementSibling?.matches('p')){
      const notes=[];
      for(let el=weak.nextElementSibling;el?.matches('p');el=el.nextElementSibling)notes.push(el);
      groupNotes('弱势股筛选条件',notes);
    }
  }
  if(page==='price-limits.html'){
    const heading=article.querySelector('#当日汇总');
    if(heading){
      const scope=heading.previousElementSibling;
      const definition=heading.nextElementSibling;
      const notes=[scope,definition].filter(p=>p?.matches('p') && /^(统计范围|涨停、跌停封板率)/.test(p.textContent));
      if(notes.length)heading.after(fold('统计口径',...notes));
      const overview=root.querySelector('.limit-summary');
      const leaders=heading.nextElementSibling?.nextElementSibling;
      if(overview && leaders?.matches('ul') && notes.length){
        const compare=overview.querySelector('details');
        leaders.classList.add('limit-leaders');
        compare.before(leaders);
        compare.append(heading.nextElementSibling);
        // Old links still land on the daily summary.
        overview.id=heading.id;
        heading.remove();
      }
    }
    for(const h of article.querySelectorAll(':scope > h2, :scope > h3')){
      if(!/^(上一交易日涨停|当日涨停及连板明细|当日炸板明细|当日跌停及连续跌停明细|二级行业$|三级行业$)/.test(h.textContent))continue;
      let box=h.nextElementSibling;
      while(box?.matches('p'))box=box.nextElementSibling;
      const count=box?.querySelector('table')?.tBodies[0]?.rows.length;
      if(!count||!box.matches('.table-scroll'))continue;
      const detail=fold('查看 '+count+' 条明细');
      detail.id=h.id+'-list';
      h.dataset.listId=detail.id;
      box.before(detail);
      detail.append(box);
      h.classList.add('has-list');
    }
  }
  const back=article.querySelector(':scope > p:first-child');
  if(back?.textContent.trim()==='返回全局看板' && targets['index.html'])back.hidden=true;
  const related=article.querySelector('#市场层 + ul li:last-child');
  if(related?.textContent.startsWith('专题复盘') && related.querySelector('a'))related.hidden=true;
  for(const cell of root.querySelectorAll('.table-scroll td')){
    const val=cell.textContent.trim();
    if(/^[+-][\d,]+(?:\.\d+)?%?$/.test(val) && parseFloat(val.replaceAll(',',''))!==0){
      cell.classList.add(val.startsWith('+')?'rise':'fall');
    }
  }
  const toc=document.getElementById('contents');
  const outlineLabels={'industry-ranking':'行业排名','market-overview':'今日概览','index-comparison':'均线与风格对照','finance-comparison':'融资与量价对照',
    '当日涨停及连板明细':'涨停明细','当日跌停及连续跌停明细':'跌停明细','当日炸板明细':'炸板明细'};
  if(toc){
    const links=[];
    for(const h of root.querySelectorAll('#article > h2[id], #insights > section[id], #insights > h2[id], .limit-summary h2, #article > h3.promo-heading')){
      const label=h.matches('section')?h.querySelector('h2')?.textContent.split(' · ')[0]:h.firstChild?.textContent;
      const link=$('a',outlineLabels[h.id]||label?.split('｜')[0]||h.id);
      link.href='#'+h.id;
      links.push(link);
    }
    if(links.length)toc.replaceChildren(...links);
  }
  function sortable(t){
    if(t.tBodies[0].rows.length<2 || t.tHead.querySelector('.desk-sort')) return;
    Array.from(t.tHead.rows[0].cells).forEach((th,i)=>{
      const title=th.textContent;
      const control=btn(title,()=>{
        const asc=th.getAttribute('aria-sort')==='descending';
        for(const h of th.parentElement.cells) h.removeAttribute('aria-sort');
        th.setAttribute('aria-sort',asc?'ascending':'descending');
        const body=t.tBodies[0], rows=Array.from(body.rows);
        const key=tr=>tr.cells[i].firstElementChild?.dataset.sort??tr.cells[i].textContent.trim().replaceAll(',','').replace('小于0.01%','0.001%');
        rows.sort((a,b)=>{
          const x=key(a),y=key(b);
          if(x==='—'||y==='—')return (x==='—')-(y==='—');
          const diff=parseFloat(x)-parseFloat(y);
          return (asc?1:-1)*(Number.isNaN(diff)||x.includes('-')&&x.length===10?x.localeCompare(y,'zh-CN',{numeric:true}):diff);
        });
        body.append(...rows);
      });
      control.className='desk-sort';
      th.replaceChildren(control);
    });
  }
  document.querySelectorAll('#insights table, .watch-table, .sector-table').forEach(sortable);
})();
