/* Tài sản trạm Natcom 202612301630 */
(function(){if(document.getElementById('menu'))return;var s=document.createElement('style');s.textContent="/* Tài sản trạm Natcom: navy + cam Natcom, gọn như tool Tồn kho */\n:root{--nav:#1C1917;--nav2:#292524;--nav-ink:#E7E5E4;--nav-mut:#A8A29E;--acc:#F26F21;--acc2:#CF4709;--acc-soft:#FFF1E6;\n--paper:#F5F5F4;--card:#fff;--line:#E0DEDB;--line2:#F0EFED;--ink:#1C1917;--mut:#57534E;--ok:#0E7C5A;--ok-soft:#E3F3EC;--wa:#A86400;--wa-soft:#FCF0DA;--bad:#C0322B;--bad-soft:#FCE8E6;--bar:#33415C;--bar2:#B9C4D6;\n--f:\"Be Vietnam Pro\",\"Segoe UI\",Roboto,Arial,sans-serif;color-scheme:light}\n*{box-sizing:border-box;min-width:0}\nhtml,body{margin:0;height:100%}\nbody{font:13px/1.5 var(--f);background:var(--paper);color:var(--ink);display:flex}\nbutton,select,input{font:inherit;color:var(--ink)}\n/* menu */\n.nv{width:212px;flex:none;background:var(--nav);color:var(--nav-ink);display:flex;flex-direction:column;height:100vh;position:sticky;top:0}\n.lg{display:flex;gap:10px;align-items:center;padding:14px 14px 10px}\n.lg svg{width:36px;height:36px;flex:none}.lg b{display:block;color:#fff;font-size:14px;font-weight:600;line-height:1.2}.lg small{color:var(--nav-mut);font-size:11px}\n.menu{flex:1;overflow:auto;padding:0 8px}\n.menu h6{margin:12px 8px 4px;font-size:10.5px;font-weight:500;color:var(--nav-mut);letter-spacing:.02em}\n.menu a{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:7px;color:var(--nav-ink);cursor:pointer;font-weight:500;font-size:12.5px;text-decoration:none}\n.menu a:hover{background:var(--nav2)}.menu a.on{background:var(--acc);color:#fff}\n.menu a .bd{margin-left:auto;background:#ffffff22;border-radius:9px;padding:0 6px;font-size:10.5px}.menu a.on .bd{background:#ffffff33}\n.sv{padding:10px 14px 14px;font-size:11px;color:var(--nav-mut);border-top:1px solid #ffffff12}\n.sv .dot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;background:#7F8BA0}\n.sv .dot.ok{background:#3CC98B}.sv .dot.wa{background:#F2B33D}.sv .dot.er{background:#F06A5F}\n.sv button{margin-top:6px;background:transparent;border:1px solid #ffffff2a;color:var(--nav-ink);border-radius:14px;padding:2px 10px;font-size:11px;cursor:pointer}\n/* khung chính */\n.mn{flex:1;display:flex;flex-direction:column;min-height:100vh}\nheader{position:sticky;top:0;z-index:20;background:var(--card);border-bottom:1px solid var(--line);padding:8px 18px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}\nheader h1{font-size:16px;margin:0 auto 0 0;font-weight:600;white-space:nowrap}\nheader h1 small{display:block;font-size:11px;color:var(--mut);font-weight:400}\n.fl{display:flex;gap:6px;flex-wrap:wrap;align-items:center}\n.fl label{font-size:11px;color:var(--mut)}\nselect,input[type=text],input[type=number],input[type=password],input[type=search],input[type=date]{border:1px solid var(--line);border-radius:7px;padding:5px 9px;background:var(--card);font-size:12.5px;height:32px}\nselect:focus,input:focus{outline:2px solid var(--acc);outline-offset:-1px;border-color:var(--acc)}\n.btn{border:1px solid var(--line);background:var(--card);border-radius:16px;padding:5px 13px;cursor:pointer;font-weight:500;font-size:12.5px;height:32px;white-space:nowrap}\n.btn:hover{border-color:var(--mut)}.btn.p{background:var(--acc);border-color:var(--acc);color:#fff}.btn.p:hover{background:var(--acc2)}\n.btn.s{height:26px;padding:2px 10px;font-size:11.5px}.btn:disabled{opacity:.45;cursor:default}\n.seg{display:inline-flex;border:1px solid var(--line);border-radius:16px;overflow:hidden;height:32px}\n.seg button{border:0;background:var(--card);padding:0 11px;cursor:pointer;font-size:12px;font-weight:500}.seg button.on{background:var(--bar);color:#fff}\n.srch{position:relative}.srch input{width:230px;padding-left:28px}\n.srch:before{content:\"\";position:absolute;left:10px;top:10px;width:9px;height:9px;border:2px solid var(--mut);border-radius:50%}\n.sug{position:absolute;top:36px;left:0;right:0;min-width:300px;background:var(--card);border:1px solid var(--line);border-radius:9px;box-shadow:0 10px 28px #0002;z-index:40;max-height:360px;overflow:auto;display:none}\n.sug div{padding:7px 11px;cursor:pointer;display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid var(--line2);font-size:12.5px}\n.sug div:hover,.sug div.on{background:var(--acc-soft)}.sug small{color:var(--mut);white-space:nowrap}\nmain{padding:14px 18px 40px;max-width:1360px;width:100%}\n.pg{display:none}.pg.on{display:block;animation:fi .25s ease-out}\n@keyframes fi{from{opacity:0;transform:translateY(5px)}}\n@media(prefers-reduced-motion:reduce){.pg.on{animation:none}}\n/* thẻ, lưới */\n.card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin-bottom:12px}\n.card h3{margin:0 0 10px;font-size:13.5px;font-weight:600;display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.card h3 small{font-weight:400;color:var(--mut);font-size:11.5px}\n.card h3 .r{margin-left:auto;display:flex;gap:6px;align-items:center}\n.g2{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(380px,1fr))}\n.g3{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}\n.g2>.card,.g3>.card{margin-bottom:0}.gap{height:12px}\n.k{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(178px,1fr));margin-bottom:12px}\n.k>div{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--bar);border-radius:9px;padding:8px 12px;cursor:default}\n.k>div.o{border-left-color:var(--acc)}.k>div.w{border-left-color:var(--bad)}.k>div.g{border-left-color:var(--ok)}\n.k span{font-size:11px;color:var(--mut)}.k b{display:block;font-size:20px;font-weight:600;font-variant-numeric:tabular-nums;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.k small{color:var(--mut);font-size:11px}\n.up{color:var(--ok)}.dn{color:var(--bad)}.mu{color:var(--mut)}.wa{color:var(--wa)}.b{font-weight:600}\n.al{border-radius:10px;padding:9px 12px;margin-bottom:12px;font-size:12.5px;line-height:1.9}.al .chip{margin:0 4px 0 0}\n.al.err{background:var(--bad-soft);border:1px solid #F3C4BF}.al.warn{background:var(--wa-soft);border:1px solid #F1D9A8}.al.info{background:#EAF1FB;border:1px solid #CCDBF1}.al.ok{background:var(--ok-soft);border:1px solid #BFE3D2}\n.al b.t{margin-right:4px}\n.chip{display:inline-flex;gap:6px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:2px 10px;font-size:12px;cursor:pointer;white-space:nowrap}\n.chip:hover{border-color:var(--acc)}\n.tag{display:inline-block;border-radius:9px;padding:1px 8px;font-size:11px;font-weight:600;white-space:nowrap}\n.tag.ok{background:var(--ok-soft);color:var(--ok)}.tag.warn{background:var(--wa-soft);color:var(--wa)}.tag.err{background:var(--bad-soft);color:var(--bad)}.tag.info{background:var(--line2);color:var(--mut)}.tag.acc{background:var(--acc-soft);color:var(--acc2)}\n/* thanh ngang */\n.hb{display:grid;grid-template-columns:92px minmax(0,1fr) 92px 80px;gap:8px;align-items:center;margin:4px 0;font-size:12px;border-radius:6px;padding:1px 4px}\n.hb.c{cursor:pointer}.hb.c:hover{background:var(--line2)}\n.hb .tr{height:12px;background:var(--line2);border-radius:6px;position:relative;overflow:hidden}\n.hb .tr i{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:var(--bar)}\n.hb .tr i.a{background:var(--acc)}.hb .tr i.p{background:var(--bar2);top:0;bottom:6px}.hb .tr i.p+i{top:6px}\n.hb .tr i.r{background:var(--bad)}.hb .tr i.g{background:var(--ok)}\n.hb>span{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.hb>b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n@media(prefers-reduced-motion:no-preference){.hb .tr i{transform-origin:left;animation:gw .7s cubic-bezier(.2,.8,.2,1)}}\n@keyframes gw{from{transform:scaleX(0)}}\n.whb .hb{grid-template-columns:170px minmax(0,1fr) 80px 70px}\n.lgd{display:flex;gap:12px;flex-wrap:wrap;font-size:11px;color:var(--mut);margin-top:6px}.lgd i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}\n/* bảng */\n.tw{overflow:auto;max-height:560px;border:1px solid var(--line);border-radius:8px}\ntable{border-collapse:collapse;width:100%;font-size:12px}\nth,td{padding:5px 9px;border-bottom:1px solid var(--line2);text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}\nth{position:sticky;top:0;background:#F6F7FA;font-weight:600;font-size:11.5px;color:var(--mut);cursor:pointer;user-select:none;z-index:1}\nth.l,td.l{text-align:left}th:hover{color:var(--ink)}th .ar{font-size:9px;margin-left:3px;color:var(--acc)}\ntr.c{cursor:pointer}tr.c:hover td{background:var(--acc-soft)}\ntd.wrap{white-space:normal;min-width:220px}\ntfoot td{font-weight:600;background:#F6F7FA;position:sticky;bottom:0}\ntd.red,span.red{color:var(--bad);font-weight:600}td.redbg{background:var(--bad-soft);color:var(--bad);font-weight:600}\n.more{text-align:center;padding:8px;font-size:12px}\n/* ngăn chi tiết */\n.dr{position:fixed;inset:0;z-index:60;display:none}.dr.on{display:block}\n.dr .ov{position:absolute;inset:0;background:#0F172A66}\n.dr .bx{position:absolute;right:0;top:0;bottom:0;width:min(920px,96vw);background:var(--paper);overflow:auto;padding:16px 18px;box-shadow:-10px 0 30px #0003;animation:sl .22s ease-out}\n@keyframes sl{from{transform:translateX(30px);opacity:.4}}\n.dr .x{float:right}\n.dr h2{margin:0 0 4px;font-size:17px}\n/* hộp thoại */\n.md{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;background:#0F172A66;padding:16px}.md.on{display:flex}\n.md .bx{background:var(--card);border-radius:12px;padding:16px 18px;width:min(560px,100%);max-height:90vh;overflow:auto;box-shadow:0 20px 50px #0004}\n.md h3{margin:0 0 10px;font-size:15px}\n.md .act{display:flex;gap:8px;justify-content:flex-end;margin-top:14px}\n.fm{display:grid;gap:10px}.fm label{font-size:12px;color:var(--mut);display:grid;gap:4px}\n/* tab con */\n.sub{display:flex;gap:2px;border-bottom:1px solid var(--line);margin-bottom:12px;flex-wrap:wrap}\n.sub button{border:0;background:none;border-bottom:3px solid transparent;padding:7px 14px;cursor:pointer;font-weight:500;color:var(--mut)}\n.sub button.on{border-bottom-color:var(--acc);color:var(--ink)}\n.sub button .tag{margin-left:6px}\n/* vùng thả file */\n.dz{border:2px dashed var(--line);border-radius:12px;padding:26px;text-align:center;color:var(--mut);cursor:pointer;background:var(--card);transition:.15s}\n.dz:hover,.dz.on{border-color:var(--acc);background:var(--acc-soft);color:var(--ink)}\n.dz b{display:block;font-size:14px;color:var(--ink);margin-bottom:4px}\n.rp{border:1px solid var(--line);border-radius:9px;margin:8px 0;background:var(--card)}\n.rp>div:first-child{display:flex;gap:8px;align-items:center;padding:8px 12px;border-bottom:1px solid var(--line2);flex-wrap:wrap}\n.rp ul{margin:6px 0;padding:0 12px 4px 30px;font-size:12px}.rp li{margin:2px 0}.rp li.err{color:var(--bad)}.rp li.warn{color:var(--wa)}\n.empty{padding:34px 16px;text-align:center;color:var(--mut)}.empty b{display:block;color:var(--ink);font-size:14px;margin-bottom:4px}\n.fig{position:relative;width:100%}.fig svg{display:block;width:100%}\n.ring{display:flex;gap:14px;align-items:center}\n.ld{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:var(--nav);color:#fff;padding:8px 16px;border-radius:18px;font-size:12.5px;z-index:80;display:none;box-shadow:0 6px 20px #0004}.ld.on{display:block}\n.tt{position:fixed;pointer-events:none;background:var(--nav);color:#fff;font-size:11.5px;padding:5px 9px;border-radius:6px;z-index:90;display:none;white-space:nowrap}\n.hide{display:none!important}\n@media(max-width:900px){body{display:block}.nv{width:auto;height:auto;position:sticky;top:0;z-index:30;flex-direction:row;align-items:center}\n.lg{padding:8px 10px}.lg div{display:none}.menu{display:flex;overflow-x:auto;padding:6px;gap:2px}.menu a{flex:none}.menu h6{display:none}.menu a{white-space:nowrap}.sv{display:none}\nheader{top:52px}.srch input{width:160px}main{padding:10px}.g2,.g3{grid-template-columns:minmax(0,1fr)}.hb{grid-template-columns:70px minmax(0,1fr) 76px 64px}}\n@media print{.nv,header .fl,.btn{display:none}main{max-width:none}}\n\n/* báo cáo điều hành */\n.cst{display:flex;height:16px;border-radius:5px;overflow:hidden;flex:1;background:var(--line2)}.cst i{display:block;height:100%}.bcc .cst{height:10px;margin:8px 0;flex:none}\n.csb{display:flex;align-items:center;gap:10px;margin:7px 0;cursor:pointer}.csb b{width:58px}.csb span{width:120px;font-size:12px;color:var(--mut);text-align:right}\n.clg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:11.5px;color:var(--mut);margin-top:10px}.clg i,.cdot{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}\n.rpb{position:relative;height:15px;background:var(--line2);border-radius:8px;min-width:100px}.rpb i{position:absolute;left:0;top:0;bottom:0;border-radius:8px}.rpb span{position:absolute;right:6px;top:0;font-size:11px;font-weight:600;line-height:15px}\n.bcs{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}.bcc{border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--card,#fff)}.bcc>div:first-child{display:flex;justify-content:space-between}.bb{display:flex;gap:6px;flex-wrap:wrap}\n.bcbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}\n.bcw{display:grid;grid-template-columns:340px minmax(0,1fr);gap:12px}.bcf label{display:block;font-size:12px;color:var(--mut);margin:7px 0 0}.bcf input,.bcf textarea{display:block;width:100%;box-sizing:border-box;margin-top:3px;font:12.5px/1.4 inherit;border:1px solid var(--line);border-radius:6px;padding:6px}\n.bcr{background:#E9EBEF;border-radius:10px;padding:10px;min-width:0}.bct{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px}.bct button{border:1px solid var(--line);background:#fff;border-radius:6px;padding:3px 8px;font-size:12px;cursor:pointer}\n.bcv{max-height:78vh;overflow:auto;position:relative}.bcp{background:#fff;color:#000;max-width:794px;margin:0 auto;padding:40px 50px;box-shadow:0 2px 12px rgba(0,0,0,.15);font:13pt/1.45 'Times New Roman',serif}\n.bcp table[border=\"1\"]>tbody>tr>td,.bcp table[border=\"1\"]>tbody>tr>th{border:1px solid #555}.bcp td,.bcp th{color:#000}\n@media(max-width:900px){.bcw{grid-template-columns:1fr}.bcp{padding:20px 16px;font-size:11pt}}\n\n.bcp td,.bcp th{text-align:left;white-space:normal;padding:2px 4px;height:auto;vertical-align:middle;font-size:inherit;background-clip:padding-box}.bcp th{text-align:center;font-weight:700}.bcp td[align=right]{text-align:right}.bcp td[align=center]{text-align:center}.bcp table{table-layout:auto}\n.bcf label.ck{display:flex;gap:8px;align-items:center;color:var(--ink);font-size:13px;margin:6px 0}.bcf label.ck input{width:auto;display:inline-block;margin:0}\n\n.bcchips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.bcchips button{border:1px solid var(--line);background:#fff;border-radius:8px;padding:5px 10px;cursor:pointer;display:flex;gap:8px;align-items:center;font-size:13px}.bcchips button.on{border-color:var(--acc);background:var(--acc-soft)}.bcchips span{font-weight:600;font-size:12px}\n.srin{display:grid;grid-template-columns:1fr 1fr;gap:12px}.srin textarea{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:8px;padding:8px;font:13px/1.4 inherit}\n.srin .drop{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:2px dashed var(--line);border-radius:10px;min-height:120px;cursor:pointer}.srin .drop.on{border-color:var(--acc);background:var(--acc-soft)}\n@media(max-width:700px){.srin{grid-template-columns:1fr}}\n\n.btn.wa{background:#25D366;border-color:#25D366;color:#fff}.btn.wa:hover{filter:brightness(.95)}\n.bcf select{display:block;width:100%;margin-top:3px;padding:6px;border:1px solid var(--line);border-radius:6px}\n.dlg select{margin-left:4px;padding:3px 6px;border:1px solid var(--line);border-radius:6px}\n\n.pv{flex:1 0 100%;order:-1;text-align:center;font-size:13.5px;color:var(--ink);cursor:pointer;padding:2px 8px 6px;border-bottom:1px dashed var(--line);margin-bottom:2px;opacity:0;transition:opacity .25s;line-height:1.35;user-select:none}\n.pv.on{opacity:1}.pv .pt{font-style:italic;font-weight:500}.pv .pq{color:var(--acc,#F26F21);font-size:16px;margin:0 5px;font-weight:700}.pv small{display:block;font-size:11px;color:var(--mut);font-style:italic}\n@media(max-width:700px){.pv{font-size:12.5px}}\nheader h1{flex:1 0 100%;margin:0}\n.pv .pl{color:var(--acc,#F26F21);font-weight:600;font-size:12.5px;margin-right:2px;letter-spacing:.2px}\n.sub .r{margin-left:auto;align-self:center;padding-bottom:4px}\n.kkf{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;padding:10px 12px;margin-bottom:12px}.kkf label{display:flex;flex-direction:column;font-size:11.5px;color:var(--mut);gap:3px}.kkf label.g{flex:1;min-width:220px}\n.kkf input,.kkf select{padding:6px 8px;border:1px solid var(--line);border-radius:7px;font:inherit;font-size:13px;color:var(--ink);background:#fff}\na.kkl{color:inherit;text-decoration:none;border-bottom:1px dashed #9AA3B2;cursor:pointer}a.kkl:hover{color:var(--acc);border-bottom-color:var(--acc)}a.kkl.red{color:#C2361F}\n.kkk b a.kkl{border-bottom-width:2px}.kkleg{display:flex;flex-wrap:wrap;gap:12px;font-size:11.5px;color:var(--mut);margin-top:4px}.kkleg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:middle}\n/* tab kiểm kê nhấp nháy cho nổi bật */\n@keyframes kkBlink{0%,100%{background:transparent;color:var(--nav-ink);box-shadow:none}50%{background:#F26F21;color:#fff;box-shadow:0 0 10px 2px rgba(242,111,33,.65)}}\n@keyframes kkGlow{0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,0)}50%{box-shadow:0 0 12px 3px rgba(242,111,33,.85)}}\n.menu a[data-tab=\"kk\"],.menu a[data-tab=\"kkbc\"]{animation:kkBlink 1.2s ease-in-out infinite;font-weight:700}\n.menu a[data-tab=\"kk\"]::after,.menu a[data-tab=\"kkbc\"]::after{content:'MỚI';margin-left:auto;font-size:9.5px;font-weight:700;background:#E0533D;color:#fff;border-radius:8px;padding:1px 6px;letter-spacing:.03em}\nhtml[lang=\"en\"] .menu a[data-tab=\"kk\"]::after,html[lang=\"en\"] .menu a[data-tab=\"kkbc\"]::after{content:'NEW'}\nhtml[lang=\"ht\"] .menu a[data-tab=\"kk\"]::after,html[lang=\"ht\"] .menu a[data-tab=\"kkbc\"]::after{content:'NOUVO'}\n.menu a.on[data-tab=\"kk\"],.menu a.on[data-tab=\"kkbc\"]{animation:kkGlow 1.2s ease-in-out infinite;background:var(--acc);color:#fff}\n@media (prefers-reduced-motion:reduce){.menu a[data-tab=\"kk\"],.menu a[data-tab=\"kkbc\"]{animation:none;background:#F26F2133}}\n.bcp .bcpb{height:26px;margin:34px -50px;background:#E9EBEF;border-top:1px dashed #9AA3B2;border-bottom:1px dashed #9AA3B2;position:relative}.bcp .bcpb::after{content:'— trang mới —';position:absolute;left:50%;top:5px;transform:translateX(-50%);font:11px Arial;color:#7A8699}\n/* tab kiểm kê: bỏ chọn kỳ và chi nhánh chung (không liên quan) */\nbody[data-tab=\"kk\"] #gfl>label[for=\"fA\"],body[data-tab=\"kk\"] #fA,body[data-tab=\"kk\"] #gfl>label[for=\"fB\"],body[data-tab=\"kk\"] #fB,body[data-tab=\"kk\"] #fBr,\nbody[data-tab=\"kkbc\"] #gfl>label[for=\"fA\"],body[data-tab=\"kkbc\"] #fA,body[data-tab=\"kkbc\"] #gfl>label[for=\"fB\"],body[data-tab=\"kkbc\"] #fB,body[data-tab=\"kkbc\"] #fBr{display:none}\nbody[data-tab=\"on\"] #gfl>label[for=\"fA\"],body[data-tab=\"on\"] #fA,body[data-tab=\"on\"] #gfl>label[for=\"fB\"],body[data-tab=\"on\"] #fB,body[data-tab=\"on\"] #fBr{display:none}\nbody[data-tab=\"plan\"] #gfl>label[for=\"fA\"],body[data-tab=\"plan\"] #fA,body[data-tab=\"plan\"] #gfl>label[for=\"fB\"],body[data-tab=\"plan\"] #fB,body[data-tab=\"plan\"] #fBr,body[data-tab=\"plw\"] #gfl>label[for=\"fA\"],body[data-tab=\"plw\"] #fA,body[data-tab=\"plw\"] #gfl>label[for=\"fB\"],body[data-tab=\"plw\"] #fB,body[data-tab=\"plw\"] #fBr{display:none}\n.plck{display:flex;flex-wrap:wrap;gap:8px}.plb{display:flex;flex-direction:column;align-items:flex-start;min-width:118px;padding:8px 12px;border:1px solid var(--line);border-left:4px solid var(--line);border-radius:9px;background:#fff;cursor:pointer;font:inherit;text-align:left}\n.plb b{font-size:20px;line-height:1.2}.plb span{font-size:12px;color:var(--mut)}.plb:hover{box-shadow:0 2px 8px rgba(0,0,0,.08)}.plb.on{outline:2px solid var(--pri,#F26F21)}\n.plb.g{border-left-color:var(--ok)}.plb.w{border-left-color:var(--wa)}.plb.r{border-left-color:var(--bad)}\n.plb{min-width:190px;max-width:260px;flex:1 1 190px}.plb i{font-style:normal;font-weight:600;font-size:13px;margin-top:2px}.plb span{font-size:11.5px;line-height:1.35;margin-top:2px}.plh{margin:12px 0 6px;font-size:12.5px;color:var(--mut);text-transform:uppercase;letter-spacing:.03em}\n/* ===== Khung giao diện chung QLTS (mẫu 1) ===== */\n/* dong bo mau */:root{--bar:#57534E;--bar2:#D6D3D1}\n.btn.p{background:var(--acc2);border-color:var(--acc2)}.btn.p:hover{background:#A83C08}.menu a.on{background:var(--acc2)}.seg button.on{background:#1C1917}\na{color:var(--acc2)}\n.lg{padding:16px 16px 10px;display:block}.lg svg{width:104px;height:auto;display:block;margin-bottom:8px}.lg b{font-size:15px}.lg small{font-size:12px}\n.menu h6{font-size:11.5px}.menu a{font-size:13.5px;min-height:34px;padding:6px 10px}\n.sv{font-size:12px}.sv button{font-size:12px;min-height:30px;padding:3px 12px}\nheader{padding:10px 18px;gap:8px 12px;border-top:3px solid var(--acc)}\nheader .h1r{display:flex;align-items:center;gap:10px;flex:1 0 100%;flex-wrap:wrap}\nheader h1{flex:1 1 170px;font-size:20px;line-height:1.25;overflow:hidden;text-overflow:ellipsis}header h1 small{font-size:12.5px;margin-top:2px;overflow:hidden;text-overflow:ellipsis}.srch input{width:190px}\n.fl{flex:0 1 auto}.fl label{font-size:12.5px}\nselect,input[type=text],input[type=number],input[type=password],input[type=search],input[type=date],.btn,.seg{height:36px;font-size:13px}.btn.s{height:30px;font-size:12.5px}\n.btn{border-radius:8px}.seg{border-radius:8px}.seg button{font-size:13px}.chip{min-height:28px;font-size:12.5px;border-radius:8px}\n.srch:before{top:12px}.sug{top:40px}\n.btn:focus-visible,.seg button:focus-visible,.menu a:focus-visible,summary:focus-visible,.chip:focus-visible{outline:2px solid var(--acc);outline-offset:2px}\n.fresh{display:inline-flex;align-items:center;gap:6px;border-radius:8px;padding:5px 10px;font-size:12.5px;font-weight:500;background:var(--ok-soft);color:var(--ok);white-space:nowrap}.fresh.old{background:var(--bad-soft);color:var(--bad)}.fresh:empty{display:none}\n.cfg{position:relative}.cfg summary{list-style:none;display:flex;align-items:center;gap:6px}.cfg summary::-webkit-details-marker{display:none}\n.cfg>div{position:absolute;right:0;top:42px;z-index:50;background:var(--card);border:1px solid var(--line);border-radius:10px;box-shadow:0 12px 30px #0002;padding:12px;display:grid;gap:10px;min-width:210px}.cfg>div label{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:13px}\nheader .pv{order:0;flex:1 1 220px;border:0;margin:0;padding:0;text-align:right;font-size:12.5px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}header .pv small{display:none}header .pv .pq{font-size:13px;margin:0 2px}\n.k{grid-template-columns:repeat(6,minmax(0,1fr))}.k>div{border-left:1px solid var(--line);border-radius:10px;padding:12px 14px}.k span{font-size:12.5px}.k small{font-size:12.5px}.k b{font-size:23px}.k b span{font-size:inherit}\n.k>div.o{border-left-color:var(--line)}.k>div.w{border-left-color:var(--line)}.k>div.g{border-left-color:var(--line)}\n@media(max-width:1250px){.k{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:700px){.k{grid-template-columns:repeat(2,minmax(0,1fr))}.k b{font-size:19px}}\n.als{padding:4px 14px}.als .al{background:none;border:0;border-bottom:1px solid var(--line2);border-radius:0;margin:0;padding:9px 0 9px 18px;font-size:13px;position:relative}.als .al:last-child{border-bottom:0}.als .chip:nth-of-type(n+4){display:none}\n.als .al::before{content:\"\";position:absolute;left:0;top:18px;width:8px;height:8px;border-radius:50%;background:var(--wa)}.als .al.err::before{background:var(--bad)}.als .al.ok::before{background:var(--ok)}\ntable{font-size:13px}th{font-size:12.5px;background:#FAF9F7}tfoot td{background:#FAF9F7}.hb{font-size:13px}.card h3{font-size:15px}.card h3 small,.lgd{font-size:12.5px}\n.sk{border-radius:10px;background:linear-gradient(90deg,#ECEAE7 25%,#F7F6F4 50%,#ECEAE7 75%);background-size:300% 100%;animation:skm 1.4s linear infinite;height:84px}@keyframes skm{from{background-position:100% 0}to{background-position:0 0}}@media(prefers-reduced-motion:reduce){.sk{animation:none}}\n@media(max-width:900px){.nv{background:var(--acc2)}.lg svg{width:74px;margin:0}.menu a.on{background:#fff;color:var(--acc2)}.menu a{color:#fff;min-height:40px}.menu a:hover{background:#ffffff22}\nheader{position:static;padding:10px 12px}header h1{font-size:18px}header .pv{display:none}.srch{flex:1 1 140px}.srch input{width:100%}select,input[type=text],input[type=number],input[type=password],input[type=search],input[type=date]{font-size:16px;height:40px}.btn,.seg{height:40px}.fl select{flex:1 1 120px}}\n";document.head.appendChild(s);
var l=document.createElement('link');l.rel='stylesheet';l.href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600&display=swap";document.head.appendChild(l);document.documentElement.setAttribute('translate','no');document.title='Tài sản trạm Natcom';
document.body.innerHTML="\n<aside class=\"nv\">\n <div class=\"lg\"><svg role=\"img\" aria-label=\"natcom\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 -8 1510 320\" role=\"img\" aria-label=\"Natcom\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M1153 88 1151 91 1150 106 1149 132 1149 168 1148 215 1148 251 1149 276 1149 290 1150 294 1151 296 1152 298 1152 300 1154 300 1157 301 1162 302 1169 302 1178 302 1186 302 1191 301 1195 300 1196 298 1198 286 1199 263 1199 229 1200 184 1200 150 1201 127 1203 115 1204 113 1207 112 1210 111 1214 111 1219 110 1225 110 1232 111 1240 112 1249 112 1257 114 1263 115 1268 117 1271 120 1274 122 1277 125 1280 129 1284 132 1286 136 1288 140 1290 144 1290 148 1291 153 1292 158 1293 164 1293 171 1294 183 1294 200 1294 223 1293 251 1294 273 1294 288 1295 296 1297 299 1300 300 1305 302 1312 302 1320 303 1327 303 1332 303 1335 303 1337 302 1338 302 1340 301 1341 300 1342 300 1343 290 1344 272 1345 246 1345 211 1345 183 1345 161 1344 146 1342 137 1342 130 1342 125 1342 121 1344 120 1346 118 1350 116 1356 115 1362 114 1369 113 1375 112 1381 112 1388 112 1393 112 1398 113 1402 113 1406 114 1409 115 1412 116 1414 116 1416 118 1419 120 1422 122 1426 126 1430 132 1434 136 1437 141 1439 145 1440 149 1441 160 1442 180 1442 206 1443 240 1443 266 1443 284 1444 294 1444 296 1445 298 1446 299 1448 301 1450 302 1454 303 1458 304 1465 304 1473 304 1479 304 1484 303 1488 302 1489 302 1491 298 1492 292 1493 284 1494 272 1494 257 1495 238 1495 215 1494 188 1494 165 1492 147 1490 134 1487 126 1484 118 1481 112 1478 106 1474 102 1470 97 1465 92 1459 88 1452 82 1445 78 1439 75 1432 72 1426 71 1418 69 1410 68 1401 68 1390 67 1381 68 1372 68 1363 69 1356 70 1349 72 1342 73 1336 75 1332 77 1327 79 1324 81 1321 82 1320 84 1318 85 1316 86 1314 86 1311 86 1309 86 1307 85 1306 84 1304 83 1302 82 1300 81 1298 80 1295 79 1292 78 1290 77 1288 76 1285 74 1282 73 1279 71 1275 70 1270 69 1264 68 1256 67 1246 67 1234 66 1223 66 1212 67 1202 67 1191 68 1183 69 1176 70 1170 72 1167 73 1163 75 1161 77 1159 78 1157 80 1156 82 1154 84Z M678 69 672 71 667 74 662 77 657 80 653 82 648 86 643 91 638 96 633 103 628 108 625 114 622 118 619 123 617 128 615 134 613 142 612 151 610 160 609 169 609 179 608 188 609 198 610 208 611 218 613 227 615 236 618 244 620 251 623 257 626 263 631 269 636 274 641 280 647 285 654 289 660 293 667 296 674 299 682 301 691 302 700 304 710 304 720 304 731 303 742 302 752 300 761 298 769 296 776 294 781 292 785 290 788 288 789 287 790 285 791 284 791 282 792 279 791 276 790 272 788 267 786 260 784 255 782 252 780 250 779 248 778 248 776 247 775 247 773 247 771 248 767 249 762 250 756 253 750 255 743 256 736 258 729 258 722 259 715 259 709 258 703 258 697 256 692 253 687 250 682 247 678 243 675 240 672 237 671 234 669 230 667 226 665 221 664 214 662 208 661 200 661 192 661 184 661 177 661 171 662 166 662 164 663 160 665 155 667 150 669 144 672 138 676 133 680 128 686 122 690 118 695 115 699 113 704 112 708 111 712 110 716 110 720 110 725 110 730 111 736 112 744 112 749 114 754 115 758 116 761 117 764 118 766 119 768 119 771 119 773 119 774 118 776 118 776 116 778 114 780 111 782 106 785 99 787 94 788 90 789 87 789 86 788 84 786 82 783 79 780 77 775 74 770 72 764 70 756 68 750 66 743 65 737 64 731 64 724 64 717 64 708 64 700 64 691 65 684 67Z M379 65 375 64 367 63 356 62 340 62 322 63 305 63 292 64 282 66 275 67 269 69 264 71 260 73 258 74 256 76 254 78 254 80 253 81 253 84 254 87 254 91 255 95 256 99 257 103 259 105 260 108 263 109 266 110 269 111 273 111 278 111 284 110 291 108 298 107 307 105 315 105 324 104 334 105 342 105 349 107 355 109 360 111 364 114 367 116 369 117 370 119 371 121 372 123 374 125 374 128 375 131 376 134 376 137 375 140 375 143 374 145 374 146 372 148 368 148 359 149 347 149 332 150 318 150 308 151 300 152 294 152 289 154 283 155 278 157 272 159 267 162 261 166 255 170 250 176 245 181 241 186 238 192 235 196 233 201 232 206 230 211 230 215 229 219 228 223 228 226 228 230 229 234 230 240 232 248 235 256 238 264 242 271 246 276 250 280 255 284 261 287 268 290 275 294 284 296 294 298 306 300 320 300 333 301 346 301 358 300 371 299 381 298 390 296 397 295 402 293 407 292 411 290 415 287 419 285 422 282 424 280 425 279 426 277 427 269 427 254 428 233 428 204 428 180 428 161 428 145 427 134 426 125 425 117 424 112 424 109 422 105 420 101 418 97 415 93 411 88 407 84 401 79 395 74 389 70 384 67Z M288 203 291 201 294 198 298 196 301 194 306 193 310 191 313 190 317 189 320 189 325 188 332 188 342 188 352 189 361 189 368 190 372 191 373 193 375 197 375 205 375 216 375 231 374 242 373 249 372 254 371 254 369 256 365 256 361 258 356 258 350 259 343 260 336 260 327 260 320 260 314 259 309 258 304 258 301 256 297 255 294 253 292 250 290 248 288 246 286 243 284 240 283 237 282 233 282 229 281 225 281 221 282 217 282 214 283 211 284 208 286 206Z M15 73 14 74 13 76 11 78 10 81 9 84 8 99 7 126 7 165 7 215 8 253 8 279 10 292 12 294 16 294 21 295 28 295 38 295 45 295 50 294 53 294 54 292 55 291 56 289 57 286 57 283 58 278 58 271 57 262 57 251 56 235 56 215 57 189 57 158 58 135 59 119 60 110 60 108 62 107 63 106 64 105 65 105 69 104 75 104 83 104 93 104 103 105 111 106 119 107 125 110 131 112 135 114 139 117 142 120 144 122 146 125 148 127 148 129 150 132 150 135 152 139 152 144 153 156 154 176 155 203 155 238 156 264 157 282 158 292 158 293 160 294 161 295 162 296 164 296 167 297 172 297 178 297 187 296 193 296 198 296 200 295 202 295 202 294 204 293 204 291 206 289 206 279 207 260 207 232 206 197 206 168 205 147 204 134 203 128 201 122 199 116 196 109 192 103 189 97 185 92 181 87 178 84 173 80 168 77 163 74 157 71 151 69 145 67 139 65 133 63 126 62 117 61 107 61 95 60 84 60 74 60 63 61 54 61 45 62 37 64 31 65 25 68 21 70 17 71Z M521 1 521 2 521 3 520 4 519 4 518 6 516 6 514 7 512 8 508 9 506 10 502 11 500 13 496 15 494 17 492 20 490 23 489 26 488 30 487 35 486 41 484 47 483 53 482 57 481 60 479 62 477 64 474 65 470 67 464 68 460 69 456 71 452 72 449 74 446 75 444 77 443 79 442 80 442 83 441 85 441 88 441 92 441 95 441 97 442 99 442 100 443 101 444 103 446 104 448 106 451 107 455 108 460 108 465 108 470 108 474 109 476 111 478 112 479 122 479 139 480 163 479 195 479 221 480 240 480 252 482 259 483 264 484 270 486 275 489 279 491 283 493 286 495 289 497 290 500 292 503 294 506 296 511 298 515 300 520 301 525 302 530 302 537 302 545 302 554 302 566 302 574 301 582 301 586 300 590 299 592 298 595 297 597 295 599 294 600 290 601 286 600 279 600 272 598 266 597 261 596 258 595 258 591 257 585 257 576 258 565 258 556 259 548 258 543 257 540 254 537 252 535 249 533 246 532 244 531 233 530 216 530 192 531 161 531 137 531 121 532 112 532 112 533 111 534 110 535 109 536 108 540 108 546 107 555 107 566 106 575 106 581 105 584 104 586 104 586 101 587 97 587 92 587 85 587 80 586 76 586 73 585 72 584 71 583 70 582 69 580 68 577 68 571 67 563 67 553 68 545 68 539 67 536 66 534 65 533 63 532 61 531 58 531 54 530 49 530 43 530 35 531 26 530 18 530 12 529 8 528 4 527 2 525 1 524 0 523 0 522 0 521 1Z\"/><circle cx=\"962\" cy=\"183\" r=\"122\" fill=\"currentColor\"/><path d=\"M870 153 A100 100 0 0 1 1058 219\" fill=\"none\" stroke=\"var(--logo-acc,#F26F21)\" stroke-width=\"38\" stroke-linecap=\"round\"/><path d=\"M892 217 A78 78 0 0 0 1014 253\" fill=\"none\" stroke=\"var(--logo-acc2,#fff)\" stroke-width=\"22\" stroke-linecap=\"round\"/></svg><div><b>Tài sản trạm</b><small>Phòng QLTS · Natcom</small></div></div>\n <nav class=\"menu\" id=\"menu\"></nav>\n <div class=\"sv\" id=\"sv\"><div><span class=\"dot\" id=\"svd\"></span><span id=\"svt\">Đang kết nối…</span></div><div id=\"svs\"></div><button id=\"sync\" type=\"button\">Đồng bộ ngay</button> <button id=\"admBtn\" type=\"button\">Admin</button></div>\n</aside>\n<div class=\"mn\">\n <header>\n  <div class=\"h1r\"><h1 id=\"pt\">Tổng quan<small id=\"ps\"></small></h1><span class=\"fresh\" id=\"fresh\"></span>\n   <div class=\"srch\"><input type=\"search\" id=\"gq\" placeholder=\"Tìm trạm, mã hàng, DC, nhân viên…\" aria-label=\"Tìm trạm, mã hàng, DC, nhân viên…\" autocomplete=\"off\"><div class=\"sug\" id=\"gsug\"></div></div>\n   <button class=\"btn p\" id=\"xls\" type=\"button\">Xuất Excel</button>\n   <details class=\"cfg\" id=\"cfgm\"><summary class=\"btn\"><span class=\"nt\" id=\"lgc\">VI</span> Cài đặt</summary><div>\n    <label>Ngôn ngữ<span class=\"seg nt\" id=\"lang\"><button type=\"button\" data-l=\"vi\">VI</button><button type=\"button\" data-l=\"en\">EN</button><button type=\"button\" data-l=\"ht\">HT</button></span></label>\n    <label>Cỡ chữ<span class=\"seg\" id=\"zoom\"><button type=\"button\" data-z=\"-1\" aria-label=\"Thu nhỏ chữ\">A−</button><button type=\"button\" data-z=\"1\" aria-label=\"Phóng to chữ\">A+</button></span></label>\n   </div></details></div>\n  <div class=\"fl\" id=\"gfl\">\n   <label for=\"fA\">Kỳ trước</label><select id=\"fA\"></select>\n   <label for=\"fB\">Kỳ này</label><select id=\"fB\"></select>\n   <select id=\"fBr\" aria-label=\"Chi nhánh\"><option value=\"\">Tất cả chi nhánh</option></select>\n   <div class=\"seg\" id=\"unit\"><button type=\"button\" data-u=\"USD\">USD</button><button type=\"button\" data-u=\"G\">Gốc</button></div>\n  </div>\n  <div class=\"pv nt\" id=\"pv\" role=\"button\" tabindex=\"0\"></div>\n </header>\n <main>\n  <section class=\"pg\" id=\"p-dash\"></section>\n  <section class=\"pg\" id=\"p-trend\"></section>\n  <section class=\"pg\" id=\"p-br\"></section>\n  <section class=\"pg\" id=\"p-st\"></section>\n  <section class=\"pg\" id=\"p-wh\"></section>\n  <section class=\"pg\" id=\"p-day\"></section>\n  <section class=\"pg\" id=\"p-emp\"></section>\n  <section class=\"pg\" id=\"p-dc\"></section>\n  <section class=\"pg\" id=\"p-plan\"></section>\n  <section class=\"pg\" id=\"p-plw\"></section>\n  <section class=\"pg\" id=\"p-norm\"></section>\n  <section class=\"pg\" id=\"p-gk\"></section>\n  <section class=\"pg\" id=\"p-kk\"></section>\n  <section class=\"pg\" id=\"p-kkbc\"></section>\n  <section class=\"pg\" id=\"p-on\"></section>\n  <section class=\"pg\" id=\"p-bc\"></section>\n  <section class=\"pg\" id=\"p-ser\"></section>\n  <section class=\"pg\" id=\"p-un\"></section>\n  <section class=\"pg\" id=\"p-imp\"></section>\n </main>\n</div>\n<div class=\"dr\" id=\"dr\"><div class=\"ov\"></div><div class=\"bx\" id=\"drb\"></div></div>\n<div class=\"md\" id=\"md\"><div class=\"bx\" id=\"mdb\"></div></div>\n<div class=\"ld\" id=\"ld\"></div><div class=\"tt\" id=\"tt\"></div>\n";})();
/* ===== Ngôn ngữ: Tiếng Việt / English / Kreyòl ayisyen =====
   Giao diện viết bằng tiếng Việt; khi chọn EN/HT, các cụm từ dưới đây được thay trên màn hình và trong file Excel.
   Cụm dài được ưu tiên trước cụm ngắn. */
const I18N=[
["PDF là bản scan (ảnh), không có chữ để đọc", "This PDF is a scan (image) with no readable text", "PDF sa a se yon eskanè (imaj), pa gen tèks pou li"],
["Không tải được bộ đọc PDF, kiểm tra mạng", "Could not load the PDF reader, check the connection", "Pa ka chaje lektè PDF la, verifye koneksyon an"],
["cột mã trạm:", "site-code column:", "kolòn kòd sit:"],
["Nhận file Excel, CSV, PDF. Tool tự tìm cột có mã trạm, không cần theo mẫu; có cột Chi nhánh, Lý do, Ngày thì đọc luôn.", "Accepts Excel, CSV and PDF files. The site-code column is found automatically, no template needed; Branch, Reason and Date columns are read when present.", "Aksepte fichye Excel, CSV ak PDF. Zouti a jwenn kolòn kòd sit la poukont li, pa bezwen modèl; li li kolòn Branch, Rezon ak Dat si yo genyen."],
["trạm không ra vào được · tính là đã kiểm kê, giảm trừ khối lượng còn lại của chi nhánh", "inaccessible sites · counted as inventoried, deducted from the branch's remaining workload", "sit moun pa ka antre · konte kòm envantorye, retire nan travay ki rete pou branch lan"],
["Tải file mẫu", "Download template", "Telechaje modèl"],
["File Excel/CSV có cột", "Excel/CSV file with column", "Fichye Excel/CSV ak kolòn"],
["(bắt buộc),", "(required),", "(obligatwa),"],
["(không bắt buộc).", "(optional).", "(opsyonèl)."],
["Lý do", "Reason", "Rezon"],
["Lý do / ghi chú", "Reason / note", "Rezon / nòt"],
["Ngày ghi nhận", "Recorded on", "Dat anrejistre"],
["Đã có dòng kiểm kê", "Inventory lines", "Liy envantè"],
["Chưa có trạm bất khả kháng.", "No force-majeure sites yet.", "Poko gen sit fòs majè."],
["Mất kết nối Google Sheet, chưa lưu. Hãy thử lại", "Google Sheet connection lost, not saved. Please try again", "Koneksyon ak Google Sheet koupe, pa anrejistre. Eseye ankò"],
["Thêm file bất khả kháng", "Add force-majeure files", "Ajoute fichye fòs majè"],
["Xoá tất cả", "Delete all", "Efase tout"],
["Xoá file", "Delete file", "Efase fichye"],
["Kết quả nạp file", "Import result", "Rezilta enpòtasyon"],
["File đã nạp", "Imported file", "Fichye enpòte"],
["Nạp lúc", "Imported at", "Enpòte lè"],
["Mã không nhận ra", "Unrecognized codes", "Kòd nou pa rekonèt"],
["Lỗi đọc file", "File read error", "Erè lekti fichye"],
["Lỗi khi lưu", "Save error", "Erè pandan anrejistreman"],
["Không đọc được mã trạm nào trong file", "No site code could be read from the file", "Pa gen okenn kòd sit ki li nan fichye a"],
["Đã lưu danh sách bất khả kháng", "Force-majeure list saved", "Lis fòs majè a anrejistre"],
["Đã lưu trên máy, chờ gửi lên Google Sheet", "Saved on this device, waiting to sync to Google Sheet", "Anrejistre sou aparèy sa a, ap tann voye sou Google Sheet"],
["Có người khác vừa sửa danh sách, hãy thử lại", "Someone else just changed the list, please try again", "Yon lòt moun fèk chanje lis la, eseye ankò"],
["Cần đăng nhập admin để lưu", "Admin sign-in required to save", "Ou dwe konekte kòm admin pou anrejistre"],
["Xoá toàn bộ danh sách trạm bất khả kháng?", "Delete the whole force-majeure site list?", "Efase tout lis sit fòs majè yo?"],
["Xoá file này khỏi danh sách bất khả kháng?", "Remove this file from the force-majeure list?", "Retire fichye sa a nan lis fòs majè a?"],
["Chọn được nhiều file cùng lúc. File mới được cộng thêm vào danh sách đã lưu; file trùng tên sẽ thay bản cũ của chính file đó.", "You can select several files at once. New files are added to the saved list; a file with the same name replaces only its own earlier version.", "Ou ka chwazi plizyè fichye ansanm. Nouvo fichye yo ajoute sou lis ki anrejistre a; yon fichye ki gen menm non ranplase sèlman ansyen vèsyon pa l."],
["Đang đọc danh sách bất khả kháng…", "Reading force-majeure list…", "Ap li lis fòs majè a…"],
["Nhóm hàng", "Item group", "Gwoup atik"],
["Tên hàng hoá", "Item name", "Non atik"],
["CN đã nhận", "Branch received", "Branch resevwa"],
["Dumez phải cấp", "Dumez to supply", "Dumez pou bay"],
["Bất khả kháng", "Force majeure", "Fòs majè"],
["Chưa làm", "Not started", "Poko kòmanse"],
["Chưa thực hiện", "Not done", "Poko fèt"],
["Kho CN chưa nhận đủ", "Branch not fully received", "Branch poko resevwa tout"],
["Tiến độ không kịp hạn", "Behind deadline", "An reta sou delè"],
["Chưa trả / điều chuyển hàng dư", "Surplus not yet returned / transferred", "Sipli poko retounen / transfere"],
["Chưa xuất ra trạm (hàng nằm kho)", "Not issued to sites (stuck in warehouse)", "Poko bay sit (rete nan depo)"],
["Tồn kho thực tế lệch tồn theo phiếu", "Physical stock differs from voucher stock", "Stòk reyèl diferan ak stòk bon"],
["Tồn kho CN không đủ cấp phần còn lại", "Branch stock not enough for the rest", "Stòk branch pa ase pou rès la"],
["Mã chi nhánh", "Branch code", "Kòd branch"],
["Mã quyết định", "Decision no.", "Nimewo desizyon"],
["Tổng số trạm", "Total sites", "Total sit"],
["bộ", "set", "seri"],
["Cái", "pcs", "moso"],
["mét", "m", "m"],
["Sợi", "cable", "kab"],
["nghiêm trọng", "critical", "grav"],
["ĐVT", "Unit", "Inite"],
["Mục", "Item", "Atik"],
["Lệch", "Difference", "Diferans"],
["% cấp", "% issued", "% bay"],
["Số QĐ", "Decision no.", "Nimewo desizyon"],
["Gợi ý", "Suggestion", "Sijesyon"],
["Tất cả", "All", "Tout"],
["Tốc độ", "Pace", "Vitès"],
["Căn cứ", "Basis", "Baz"],
["Dự đoán", "Predicted", "Prevwa"],
["Theo QĐ", "Per decision", "Dapre desizyon"],
["Ngày QĐ", "Decision date", "Dat desizyon"],
["Phân bổ", "Allocated", "Distribye"],
["dùng lại", "reuse", "reitilize"],
["Tổng hợp", "Summary", "Rezime"],
["Loại cấp", "Supply type", "Kalite livrezon"],
["Tồn Dumez", "Dumez stock", "Stòk Dumez"],
["Phương án", "Plan", "Plan"],
["Phải nhận", "To receive", "Pou resevwa"],
["Đã thu hồi", "Recovered", "Rekipere"],
["P3 phân bổ", "P3 allocated", "P3 distribye"],
["SL phân bổ", "Allocated qty", "Kantite distribye"],
["P2 phải thu", "P2 to recover", "P2 pou rekipere"],
["Dùng lại P2", "Reuse P2", "Reitilize P2"],
["Chỉ thu hồi", "Recovery only", "Rekiperasyon sèlman"],
["Mã hàng hoá", "Item code", "Kòd atik"],
["Cấp bổ sung", "Top-up supply", "Livrezon anplis"],
["Cấp mới toàn bộ", "Full new supply", "Livrezon nèf konplè"],
["Phải chuyển", "To transfer", "Pou transfere"],
["Số cảnh báo", "Alerts", "Alèt"],
["Đã chuyển đi", "Transferred out", "Transfere"],
["Ngày nằm kho", "Days in warehouse", "Jou nan depo"],
["Dumez cấp mới", "Dumez new supply", "Dumez bay nèf"],
["Dumez cấp bổ sung", "Dumez top-up", "Dumez bay anplis"],
["Dumez cấp mới toàn bộ", "Dumez full new supply", "Dumez bay tout nèf"],
["Tiến độ chung", "Overall progress", "Pwogrè jeneral"],
["Trạm bất khả kháng", "Force-majeure sites", "Sit fòs majè"],
["Tồn trong luồng", "Stock in flow", "Stòk nan sikwi"],
["Phân bổ Phase 3", "Phase 3 allocation", "Distribisyon Phase 3"],
["nhận từ", "receive from", "resevwa nan men"],
["chuyển", "transfer", "transfere"],
["Cảnh báo & gợi ý", "Alerts & suggestions", "Alèt ak sijesyon"],
["Phiếu chuyển kho", "Transfer vouchers", "Bon transfè"],
["Tồn kho CN", "Branch stock", "Stòk branch"],
["Kế hoạch đạt hạn", "Deadline plan", "Plan pou delè"],
["Đã trả / phải trả", "Returned / to return", "Retounen / pou retounen"],
["Đã trả/điều chuyển", "Returned/transferred", "Retounen/transfere"],
["Phải trả/điều chuyển", "To return/transfer", "Pou retounen/transfere"],
["Còn lại sau khi cấp", "Remaining after supply", "Rès apre livrezon"],
["Các sheet trong file", "Sheets in this file", "Fèy nan fichye a"],
["Phòng Quản lý tài sản", "Asset Management Department", "Sèvis Jesyon Byen"],
["Dumez đã xuất (ghi QĐ)", "Dumez issued (with decision)", "Dumez bay (ak desizyon)"],
["Tỷ lệ cấp theo số lượng", "Supply rate by quantity", "To livrezon pa kantite"],
["Thu hồi Phase 2 dùng lại", "Phase 2 recovery reused", "Rekiperasyon Phase 2 reitilize"],
["Nguồn có (thu hồi + nhận)", "Available source (recovered + received)", "Sous disponib (rekipere + resevwa)"],
["Tồn kho NEW (NATCOM_NEW)", "NEW stock (NATCOM_NEW)", "Stòk NEW (NATCOM_NEW)"],
["Tồn kho ROT1 (NATCOM_ROTATIONAL1) – chỉ BPQ7, PM5, VBPe3p", "ROT1 stock (NATCOM_ROTATIONAL1) – BPQ7, PM5, VBPe3p only", "Stòk ROT1 (NATCOM_ROTATIONAL1) – BPQ7, PM5, VBPe3p sèlman"],
["Tổng tồn Dumez", "Total Dumez stock", "Total stòk Dumez"],
["Báo cáo kế hoạch Phase 3", "Phase 3 plan report", "Rapò plan Phase 3"],
["Báo cáo phân tích kiểm kê trạm", "Site inventory analysis report", "Rapò analiz envantè sit"],
["Luồng Dumez & điều chuyển", "Dumez flow & transfers", "Sikwi Dumez ak transfè"],
["Lập yêu cầu xuất từ Dumez", "Create issue request from Dumez", "Fè demann soti nan Dumez"],
["Xuất thiếu", "Issued short", "Bay mwens"],
["so với phân bổ", "versus allocation", "konpare ak distribisyon"],
["Top 10 mã hàng thiếu nhiều nhất", "Top 10 most-missing items", "10 atik ki manke plis"],
["Nhóm hàng: cần và đã xuất (top 12)", "Item groups: needed vs issued (top 12)", "Gwoup atik: bezwen ak bay (top 12)"],
["Thu về Dumez, Madeline và điều chuyển", "Returns to Dumez, Madeline and transfers", "Retounen Dumez, Madeline ak transfè"],
["đã chuyển", "transferred", "transfere"],
["Phân bổ và đã xuất theo chi nhánh (SL)", "Allocated vs issued by branch (qty)", "Distribye ak bay pa branch (kantite)"],
["Tiến độ kiểm kê theo chi nhánh (số trạm)", "Inventory progress by branch (sites)", "Pwogrè envantè pa branch (sit)"],
["Tình trạng toàn mạng", "Network-wide status", "Sitiyasyon tout rezo"],
["Tỷ lệ hoàn thành theo chi nhánh (%)", "Completion rate by branch (%)", "To fini pa branch (%)"],
["% hoàn thành", "% completed", "% fini"],
["Lũy kế trạm hoàn thành theo ngày", "Cumulative sites completed by day", "Total sit fini pa jou"],
["Trong ngày", "That day", "Jou sa a"],
["Cảnh báo theo loại", "Alerts by type", "Alèt pa kalite"],
["Ngày xuất", "Exported", "Ekspòte"],
["Còn", "Remaining", "Rès"],
["chưa xuất ra trạm trong khi kho đang có", "not issued to sites while the warehouse holds", "poko bay sit pandan depo a genyen"],
["nằm kho", "in warehouse", "nan depo"],
["Còn phải cấp ra trạm", "Still to issue to sites", "Rès pou bay sit"],
["kho chi nhánh đang có", "branch warehouse holds", "depo branch genyen"],
["tồn kho", "stock", "stòk"],
["vẫn thiếu", "still short", "toujou manke"],
["cần bổ sung phương án", "plan needs to be supplemented", "fò ajoute plan"],
["Dumez hết hàng", "Dumez out of stock", "Dumez pa gen stòk"],
["Dumez còn", "Dumez has", "Dumez genyen"],
["theo phương án còn được nhận", "per plan still to receive", "dapre plan rès pou resevwa"],
["Đang hoàn thành", "Completing", "Ap fini"],
["để xong trước", "to finish before", "pou fini anvan"],
["còn", "remaining", "rès"],
["ngày làm việc", "working days", "jou travay"],
["ngày/tuần", "days/week", "jou/semèn"],
["xong", "done", "fini"],
["đang", "in progress", "an kou"],
["Phương án mặc định: chi nhánh thiếu thì lấy Dumez, dư thì trả Dumez; nạp sheet TH23 hoặc sửa phương án để ghi đè.", "Default plan: branch shortage is taken from Dumez, surplus returned to Dumez; load sheet TH23 or edit the plan to override.", "Plan pa defo: branch ki manke pran nan Dumez, sa ki rete retounen Dumez; chaje fèy TH23 oswa modifye plan an pou chanje l."],
["Theo phiếu (thu hồi + nhận − xuất trạm − chuyển đi) còn", "Per vouchers (recovered + received − issued − transferred) remaining", "Dapre bon (rekipere + resevwa − bay − transfere) rès"],
["nhưng tồn kho thực tế", "but physical stock on", "men stòk reyèl"],
["chỉ có", "only has", "gen sèlman"],
["kiểm tra phiếu thu hồi chưa nhập kho hoặc hàng đã xuất cho việc khác", "check recovery vouchers not yet received in stock, or goods issued for other work", "tcheke bon rekiperasyon ki poko antre nan depo, oswa machandiz ki bay pou lòt travay"],
["dòng phiếu xuất ra trạm Phase 3", "Phase 3 site issue lines", "liy bon bay sit Phase 3"],
["không ghi số QĐ, trong khi chi nhánh chưa có nguồn hàng Phase 3 (chưa nhận chuyển có ghi QĐ): không tính, có thể là hàng việc khác", "without a decision number while the branch has no Phase 3 source yet (no transfer with decision received): not counted, may be goods for other work", "san nimewo desizyon pandan branch la poko gen sous Phase 3 (poko resevwa transfè ak desizyon): pa konte, ka machandiz pou lòt travay"],
["không ghi số QĐ, trong khi chi nhánh chưa có nguồn hàng Phase 3 (chưa nhận chuyển có ghi QĐ, thu hồi Phase 2 không đủ): không tính, có thể là hàng việc khác", "without a decision number while the branch has no Phase 3 source yet (no transfer with decision, Phase 2 recovery not enough): not counted, may be goods for other work", "san nimewo desizyon pandan branch la poko gen sous Phase 3 (pa gen transfè ak desizyon, rekiperasyon Phase 2 pa ase): pa konte, ka machandiz pou lòt travay"],
["trừ hàng thu hồi Phase 2 tại chi nhánh", "minus Phase 2 recovered goods at the branch", "mwens machandiz rekipere Phase 2 nan branch la"],
["BPQ7 hết hàng thì dùng BPQ0 thay thế", "if BPQ7 runs out use BPQ0 instead", "si BPQ7 fini sèvi ak BPQ0 pito"],
["P3 cần", "P3 needs", "P3 bezwen"],
["tổng SL", "total qty", "total kantite"],
["ghi đúng số QĐ trên phiếu", "correct decision no. on voucher", "bon nimewo desizyon sou bon an"],
["còn lại dự đoán theo mã trạm + mã hàng", "the rest predicted by site + item code", "rès la prevwa pa kòd sit + kòd atik"],
["không vào được trạm, tính là đã kiểm kê", "site not accessible, counted as inventoried", "pa ka antre sit la, konte kòm envantè fèt"],
["Tải Excel", "Download Excel", "Telechaje Excel"],
["Mở rộng", "Expand", "Elaji"],
["Cách tính:", "How it is calculated:", "Kijan li kalkile:"],
["Đang đọc Google Sheet kiểm kê, lần đầu khoảng 25 giây…","Reading the inventory Google Sheet, about 25 seconds the first time…","Ap li Google Sheet envantè a, anviwon 25 segonn premye fwa…"],
["Đang hiện số liệu lưu trên máy","Showing data saved on this device","Ap montre done ki sou aparèy la"],["Đang kiểm tra bản mới…","Checking for newer data…","Ap tcheke si gen nouvo done…"],
["Đã cập nhật số liệu kiểm kê","Inventory data updated","Done envantè yo ajou"],["Đã cập nhật số liệu mới","Data updated","Done yo ajou"],["Có dữ liệu mới, bấm Đồng bộ ngay để cập nhật","New data available, press Sync now","Gen nouvo done, peze Senkwonize"],
["Số liệu","Data","Done"],["Ngôn ngữ","Language","Lang"],["Cỡ chữ","Text size","Gwosè lèt"],["Cài đặt","Settings","Paramèt"],
/* bổ sung dịch đầy đủ, tránh lẫn ngôn ngữ */
/* kiểm kê trạm */
["= serial kiểm kê ghi tại trạm này nhưng hệ thống online ghi ở trạm khác.", "= serial recorded at this site in the inventory, but the online system has it at another site.", "= seri anrejistre nan sit sa a nan envantè, men sistèm an liy mete l nan lòt sit."],
["= serial trên hệ thống online trùng serial kiểm kê", "= the online system serial equals the inventory serial", "= seri sistèm an liy la menm ak seri envantè a"],
["= serial trùng nhưng kiểm kê ghi ở trạm khác.", "= same serial but the inventory recorded it at another site.", "= menm seri men envantè a anrejistre l nan lòt sit."],
["= trạm có thiết bị online nhưng kiểm kê không ghi serial này.", "= the site has the online device but the inventory did not record this serial.", "= sit la gen aparèy an liy men envantè a pa anrejistre seri sa a."],
["và", "and", "ak"],
["cùng mã trạm.", "the same site code.", "menm kòd sit."],
["Khớp (đúng serial, đúng trạm)", "Match (same serial, same site)", "Matche (menm seri, menm sit)"],
["Đối chiếu serial truyền dẫn", "Transmission serial check", "Verifikasyon seri transmisyon"],
["Serial thiết bị truyền dẫn online (ZTE, Juniper) so với serial kiểm kê tại các trạm đã kiểm kê xong (chỉ admin)", "Online transmission device serials (ZTE, Juniper) vs inventory serials at completed sites (admin only)", "Seri aparèy transmisyon an liy (ZTE, Juniper) konpare ak seri envantè nan sit ki fini (admin sèlman)"],
["Kiểm kê không thấy serial", "Serial not found in inventory", "Seri pa jwenn nan envantè"],
["Kiểm kê ghi ở trạm khác", "Inventory recorded at another site", "Envantè anrejistre nan lòt sit"],
["Serial online thuộc trạm khác", "Online serial belongs to another site", "Seri an liy se pou lòt sit"],
["File serial thiết bị truyền dẫn online", "Online transmission serial files", "Fichye seri transmisyon an liy"],
["Cách đối chiếu: chỉ lấy các trạm đã kiểm kê xong; với mỗi trạm, lấy serial thiết bị truyền dẫn online của trạm đó soi với serial kiểm kê ghi tại chính trạm đó.", "Method: only completed sites; for each site, its online transmission serials are checked against the serials recorded in its inventory.", "Metòd: sèlman sit ki fini; pou chak sit, seri transmisyon an liy li konpare ak seri ki anrejistre nan envantè sit la."],
["Trạm đã kiểm kê xong", "Completed sites", "Sit ki fini"],
["trạm có thiết bị truyền dẫn online", "sites with online transmission devices", "sit ak aparèy transmisyon an liy"],
["Serial truyền dẫn online", "Online transmission serials", "Seri transmisyon an liy"],
["tại các trạm đã kiểm kê xong", "at completed sites", "nan sit ki fini"],
["trạm khớp 100%", "sites 100% matched", "sit 100% matche"],
["kiểm kê ghi tại trạm này, online thuộc trạm khác", "recorded at this site, online belongs to another", "anrejistre nan sit sa a, an liy se pou lòt"],
["Theo trạm", "By site", "Pa sit"],
["Chi tiết serial", "Serial details", "Detay seri"],
["Trạm KK xong", "Completed sites", "Sit fini"],
["Trạm có TB online", "Sites with online devices", "Sit ak aparèy an liy"],
["Trạm khớp 100%", "Sites 100% matched", "Sit 100% matche"],
["Theo trạm đã kiểm kê xong", "By completed site", "Pa sit ki fini"],
["trạm có thiết bị truyền dẫn · bấm dòng xem serial", "sites with transmission devices · click a row for serials", "sit ak aparèy transmisyon · klike pou wè seri"],
["Ngày kiểm kê", "Inventory date", "Dat envantè"],
["Thiết bị online", "Online device", "Aparèy an liy"],
["Trạm theo online", "Site per online", "Sit dapre an liy"],
["Kiểm kê ghi ở trạm", "Inventory recorded at site", "Envantè anrejistre nan sit"],
["Chưa có trạm kiểm kê xong", "No completed site yet", "Poko gen sit ki fini"],
["Khi có trạm kiểm kê xong, tool tự đối chiếu serial truyền dẫn của trạm đó.", "When a site is completed, the tool checks its transmission serials automatically.", "Lè yon sit fini, zouti a verifye seri transmisyon li otomatikman."],
["Đối chiếu serial online", "Online serial check", "Verifikasyon seri an liy"],
["Serial thiết bị online (ZTE, Juniper) so với serial kiểm kê (chỉ admin)", "Online device serials (ZTE, Juniper) compared with inventory serials (admin only)", "Seri aparèy an liy (ZTE, Juniper) konpare ak seri envantè (admin sèlman)"],
["Khớp", "Match", "Matche"],
["Khác trạm", "Other site", "Lòt sit"],
["Đã KK xong, không thấy serial", "Inventoried, serial not found", "Envantè fini, seri pa jwenn"],
["Đang KK, chưa thấy serial", "In progress, serial not yet found", "An kou, seri poko jwenn"],
["Trạm chưa kiểm kê", "Site not inventoried", "Sit poko fè envantè"],
["File serial online", "Online serial files", "Fichye seri an liy"],
["ZTE: cột A tên thiết bị (mã trạm), cột L serial · Juniper: cột A tên thiết bị, cột D serial", "ZTE: column A device name (site code), column L serial · Juniper: column A device name, column D serial", "ZTE: kolòn A non aparèy (kòd sit), kolòn L seri · Juniper: kolòn A non aparèy, kolòn D seri"],
["Thêm file serial online", "Add online serial file", "Ajoute fichye seri an liy"],
["chưa có file", "no file yet", "poko gen fichye"],
["dòng", "lines", "liy"],
["Thiết bị online có serial", "Online devices with serial", "Aparèy an liy ak seri"],
["Khớp kiểm kê", "Matched with inventory", "Matche ak envantè"],
["đúng serial, đúng trạm", "right serial, right site", "bon seri, bon sit"],
["serial kiểm kê thấy ở trạm khác", "serial found at another site in inventory", "seri jwenn nan yon lòt sit"],
["Không thấy serial", "Serial not found", "Seri pa jwenn"],
["trạm đã kiểm kê xong nhưng thiếu serial này", "site inventoried but this serial is missing", "sit fini men seri sa a manke"],
["chưa thấy serial", "serial not yet found", "seri poko jwenn"],
["Serial kiểm kê lạ", "Unknown inventory serials", "Seri envantè enkoni"],
["thiết bị mạng kiểm kê có nhưng không có trong file online", "network devices in inventory but not in the online file", "aparèy rezo nan envantè men pa nan fichye an liy"],
["Theo chi nhánh", "By branch", "Pa branch"],
["Chi tiết đối chiếu", "Comparison details", "Detay konparezon"],
["Serial kiểm kê không có trong online", "Inventory serials not online", "Seri envantè ki pa an liy"],
["Xuất Excel đối chiếu", "Export comparison Excel", "Ekspòte Excel konparezon"],
["Đối chiếu theo chi nhánh", "Comparison by branch", "Konparezon pa branch"],
["bấm số để xem chi tiết", "click a number for details", "klike sou yon chif pou detay"],
["Thiết bị online", "Online devices", "Aparèy an liy"],
["Tỷ lệ khớp", "Match rate", "To matche"],
["Khớp / trạm đã kiểm kê", "Match / inventoried sites", "Matche / sit envantè"],
["\"Khớp / trạm đã kiểm kê\" chỉ tính các trạm đã có dữ liệu kiểm kê xong: đây là tỷ lệ phản ánh chất lượng kiểm kê serial.", "\"Match / inventoried sites\" only counts sites with completed inventory data: it reflects serial inventory quality.", "\"Matche / sit envantè\" konte sèlman sit ki fini envantè: li montre kalite envantè seri yo."],
["Kết quả", "Result", "Rezilta"],
["Hãng", "Vendor", "Mak"],
["Thiết bị", "Device", "Aparèy"],
["Model / card", "Model / card", "Modèl / kat"],
["Serial online", "Online serial", "Seri an liy"],
["Kiểm kê thấy ở trạm", "Inventory found at site", "Envantè jwenn nan sit"],
["Kết quả kiểm kê", "Inventory result", "Rezilta envantè"],
["Mã trạm, serial, tên thiết bị…", "Site code, serial, device name…", "Kòd sit, seri, non aparèy…"],
["Chi tiết đối chiếu", "Comparison details", "Detay konparezon"],
["Serial thiết bị mạng có trong kiểm kê nhưng không có trong file online", "Network device serials in the inventory but not in the online file", "Seri aparèy rezo nan envantè men pa nan fichye an liy"],
["chỉ xét trạm có thiết bị online, thiết bị có tên router/switch/ACX/M6000", "only sites with online devices, router/switch/ACX/M6000 items", "sèlman sit ki gen aparèy an liy, router/switch/ACX/M6000"],
["Serial kiểm kê", "Inventory serial", "Seri envantè"],
["Chưa có file serial online", "No online serial file yet", "Poko gen fichye seri an liy"],
["Bấm \"Thêm file serial online\" hoặc nạp ở tab Nạp dữ liệu: file ZTE Device (Board Report) và Juniper Device Summary.", "Click \"Add online serial file\" or import in the Import data tab: ZTE Device (Board Report) and Juniper Device Summary files.", "Klike \"Ajoute fichye seri an liy\" oswa enpòte nan onglè Enpòte done: fichye ZTE Device (Board Report) ak Juniper Device Summary."],
["Serial online ZTE", "Online serials ZTE", "Seri an liy ZTE"],
["Serial online Juniper", "Online serials Juniper", "Seri an liy Juniper"],
["Đã lưu, xem ở tab Đối chiếu serial truyền dẫn.", "Saved, see the Online serial check tab.", "Anrejistre, gade onglè Verifikasyon seri an liy."],
["Chỉ dành cho admin", "Admin only", "Admin sèlman"],
["Đăng nhập admin để dùng chức năng đối chiếu serial online.", "Sign in as admin to use the online serial check.", "Konekte kòm admin pou itilize verifikasyon seri an liy."],
["Chưa có dữ liệu kiểm kê – mở tab Kiểm kê trạm để kết nối Google Sheet kiểm kê.", "No inventory data yet – open the Site inventory tab to connect the inventory Google Sheet.", "Poko gen done envantè – louvri onglè Envantè sit pou konekte Google Sheet la."],
["không phải file ZTE Device hoặc Juniper Device Summary", "not a ZTE Device or Juniper Device Summary file", "se pa yon fichye ZTE Device oswa Juniper Device Summary"],
["IV. Giải pháp", "IV. Solutions", "IV. Solisyon"],
["V. Kiến nghị, đề xuất", "V. Recommendations", "V. Rekòmandasyon"],
["V. Kiến nghị", "V. Recommendations", "V. Rekòmandasyon"],
["Mỗi dòng 1 ý; để chữ trong **…** thì chữ đó in đậm.", "One point per line; text inside **…** is printed in bold.", "Yon pwen pa liy; tèks ki nan **…** ap an gra."],
["III. Đánh giá", "III. Assessment", "III. Evalyasyon"],
["II. Đánh giá", "II. Assessment", "II. Evalyasyon"],
["chi nhánh không đạt chỉ tiêu ngày phải giải trình về Phòng QLTS và Giám đốc Trung tâm Kỹ thuật vào ngày hôm sau; 3 ngày liên tiếp không đạt: họp trực tiếp với Giám đốc Trung tâm Kỹ thuật và Phòng QLTS; 1 tuần không đạt: họp giải trình với Phòng QLTS, Giám đốc Trung tâm Kỹ thuật và CTO.", "a branch missing its daily target must explain to the Asset Management Department and the Technical Center Director the next day; 3 consecutive days off target: in-person meeting with the Technical Center Director and the Asset Management Department; 1 week off target: explanation meeting with the Asset Management Department, the Technical Center Director and the CTO.", "branch ki pa rive objektif jounen an dwe esplike bay Sèvis Jesyon Byen ak Direktè Sant Teknik nan demen; 3 jou youn dèyè lòt: reyinyon an pèsòn ak Direktè Sant Teknik ak Sèvis Jesyon Byen; 1 semèn: reyinyon eksplikasyon ak Sèvis Jesyon Byen, Direktè Sant Teknik ak CTO."],
["Giải trình QLTS và GĐ.TTKT ngày hôm sau", "Explain to Asset Mgmt & Tech. Center Dir. next day", "Esplike bay Jesyon Byen ak Dir. Sant Teknik nan demen"],
["Họp giải trình QLTS, GĐ.TTKT và CTO", "Explanation meeting with Asset Mgmt, Tech. Center Dir. and CTO", "Reyinyon ak Jesyon Byen, Dir. Sant Teknik ak CTO"],
["Giải trình QLTS và BTGĐ ngày hôm sau", "Explain to Asset Mgmt & Board next day", "Esplike bay Jesyon Byen ak Direksyon nan demen"],
["chi nhánh không đạt chỉ tiêu ngày phải giải trình về Phòng QLTS và BTGĐ vào ngày hôm sau; 3 ngày liên tiếp không đạt: họp trực tiếp với Giám đốc Trung tâm Kỹ thuật và Phòng QLTS; 1 tuần không đạt: họp giải trình có thêm CTO.", "a branch missing its daily target must explain to the Asset Management Department and the Board the next day; 3 consecutive days off target: in-person meeting with the Technical Center Director and the Asset Management Department; 1 week off target: explanation meeting with the CTO as well.", "branch ki pa rive objektif jounen an dwe esplike bay Sèvis Jesyon Byen ak Direksyon nan demen; 3 jou youn dèyè lòt: reyinyon an pèsòn ak Direktè Sant Teknik ak Sèvis Jesyon Byen; 1 semèn: reyinyon eksplikasyon ak CTO tou."],
["Báo cáo kiểm kê chỉ dành cho admin", "The inventory report is for admins only", "Rapò envantè a se pou admin sèlman"],
["Đăng nhập admin để lập báo cáo tổng và thông báo từng chi nhánh.", "Sign in as admin to prepare the overall report and branch notices.", "Konekte kòm admin pou prepare rapò jeneral la ak avi branch yo."],
["Báo cáo tổng và thông báo từng chi nhánh về kết quả kiểm kê trạm (chỉ admin)", "Overall report and per-branch notices on site inventory results (admin only)", "Rapò jeneral ak avi pa branch sou rezilta envantè sit yo (admin sèlman)"],
["Chỉ tiêu trạm/ngày", "Daily site target", "Objektif sit/jou"],
["Ngày liên tiếp không đạt", "Consecutive days off target", "Jou youn dèyè lòt ki pa rive"],
["Mức xử lý", "Escalation", "Nivo tretman"],
["Đạt chỉ tiêu", "On target", "Rive objektif"],
["Giải trình bằng văn bản ngày hôm sau", "Written explanation the next day", "Eksplikasyon alekri nan demen"],
["Họp trực tiếp Giám đốc TTKT và Phòng QLTS", "Meeting with the Technical Center Director and Asset Mgmt Dept.", "Reyinyon ak Direktè Sant Teknik ak Sèvis Jesyon Byen"],
["Họp giải trình có CTO", "Explanation meeting with the CTO", "Reyinyon eksplikasyon ak CTO"],
["Chế tài tiến độ:", "Progress enforcement:", "Kontwòl pwogrè:"],
["chi nhánh không đạt chỉ tiêu ngày phải giải trình bằng văn bản ngày hôm sau; 3 ngày liên tiếp không đạt: họp trực tiếp với Giám đốc Trung tâm Kỹ thuật và Phòng QLTS; 1 tuần không đạt: họp giải trình có thêm CTO.", "a branch missing its daily target must explain in writing the next day; 3 consecutive days off target: in-person meeting with the Technical Center Director and the Asset Management Department; 1 week off target: explanation meeting with the CTO as well.", "branch ki pa rive objektif jounen an dwe esplike alekri nan demen; 3 jou youn dèyè lòt: reyinyon an pèsòn ak Direktè Sant Teknik ak Sèvis Jesyon Byen; 1 semèn: reyinyon eksplikasyon ak CTO tou."],
["nhóm", "teams", "ekip"],
["Cần bổ sung", "Additional needed", "Pou ajoute"],
["Cần trạm/ngày", "Sites needed/day", "Sit pa jou"],
["Hạn hoàn thành", "Deadline", "Dat limit"],
["IV. Kiến nghị, đề xuất (mỗi dòng 1 ý)", "IV. Recommendations (one point per line)", "IV. Rekòmandasyon (yon pwen pa liy)"],
["Kế hoạch hoàn thành trước hạn", "Plan to finish by the deadline", "Plan pou fini anvan dat limit"],
["Kịp hạn", "On time", "A lè"],
["Trễ hạn", "Late", "An reta"],
["Ngày làm việc/tuần", "Working days/week", "Jou travay/semèn"],
["Nhóm = một người kiểm kê có tên trên tool. Năng suất = số trạm đã xong ÷ số ngày-người đã kiểm kê của chi nhánh; chi nhánh dưới 5 trạm xong (*) lấy bình quân toàn mạng. Nhóm cần có = trạm cần mỗi ngày ÷ năng suất, làm tròn lên.", "Team = one inventory staff named in the tool. Productivity = sites done ÷ person-days worked in the branch; branches with fewer than 5 sites done (*) use the network average. Teams required = sites needed per day ÷ productivity, rounded up.", "Ekip = yon moun envantè ki gen non nan zouti a. Pwodiktivite = sit fini ÷ jou-moun travay nan branch lan; branch ki gen mwens pase 5 sit fini (*) pran mwayèn rezo a. Ekip ki nesesè = sit pa jou ÷ pwodiktivite, awondi anwo."],
["Nhóm cần có", "Teams required", "Ekip ki nesesè"],
["Nhóm hiện có", "Current teams", "Ekip kounye a"],
["Nhóm đang kiểm kê", "Active teams", "Ekip aktif"],
["Năng suất trạm/nhóm/ngày", "Sites/team/day", "Sit/ekip/jou"],
["Nếu giữ nguyên nhân lực", "With current staffing", "Ak moun ki la yo"],
["Số ngày làm việc còn lại", "Working days left", "Jou travay ki rete"],
["Tải riêng báo cáo (.doc)", "Download report only (.doc)", "Telechaje rapò a sèlman (.doc)"],
["Tải riêng phụ lục (.doc)", "Download appendices only (.doc)", "Telechaje anèks yo sèlman (.doc)"],
["Tải riêng thông báo (.doc)", "Download notice only (.doc)", "Telechaje avi a sèlman (.doc)"],
["trạm/ngày", "sites/day", "sit/jou"],
["cần", "need", "bezwen"],
["ngày", "days", "jou"],
["cần bao nhiêu nhóm kiểm kê để xong đúng hạn", "how many inventory teams are needed to finish on time", "konbyen ekip envantè ki nesesè pou fini a lè"],
["mỗi người kiểm kê tính là 1 nhóm", "each inventory staff counts as 1 team", "chak moun envantè konte pou 1 ekip"],
["năng suất bình quân", "average productivity", "pwodiktivite mwayèn"],
["trạm/nhóm/ngày", "sites/team/day", "sit/ekip/jou"],
["tính cả hôm nay", "including today", "jodi a enkli"],
["đến", "to", "rive"],
["Dòng dưới chữ PHÊ DUYỆT", "Line under APPROVAL", "Liy anba APWOBASYON"],
["Căn cứ (mỗi dòng 1 căn cứ)", "Legal basis (one per line)", "Baz (youn pa liy)"],
["trang mới", "new page", "nouvo paj"],
["Báo cáo kiểm kê", "Inventory report", "Rapò envantè"],
["Báo cáo tổng", "Overall report", "Rapò jeneral"],
["Thông báo từng chi nhánh", "Notice per branch", "Avi pa branch"],
["Báo cáo tổng và thông báo từng chi nhánh về kết quả kiểm kê trạm", "Overall report and per-branch notices on site inventory results", "Rapò jeneral ak avi pa branch sou rezilta envantè sit yo"],
["Bình quân trạm/ngày", "Avg sites/day", "Mwayèn sit/jou"],
["Bảng ngày × chi nhánh", "Day × branch table", "Tablo jou × branch"],
["Cần thêm (ngày)", "Days needed", "Jou ki rete"],
["Cộng", "Total", "Total"],
["Dòng sai lệch", "Discrepancy lines", "Liy ak diferans"],
["Dòng đã kiểm", "Lines checked", "Liy verifye"],
["Dự kiến tính theo ngày lịch kể từ hôm nay, giả định giữ nguyên tốc độ bình quân hiện tại.", "Projection in calendar days from today, assuming the current average pace.", "Pwojeksyon an jou kalandriye apati jodi a, si vitès mwayèn lan rete menm."],
["Dự kiến xong", "Expected completion", "Dat fen prevwa"],
["I. Tiến độ", "I. Progress", "I. Pwogrè"],
["II. Kết quả", "II. Results", "II. Rezilta"],
["III. Đánh giá", "III. Assessment", "III. Evalyasyon"],
["III. Đánh giá (mỗi dòng 1 ý)", "III. Assessment (one point per line)", "III. Evalyasyon (yon pwen pa liy)"],
["IV. Kiến nghị, đề xuất", "IV. Recommendations", "IV. Rekòmandasyon"],
["IV. Kiến nghị", "IV. Recommendations", "IV. Rekòmandasyon"],
["II. Đánh giá", "II. Assessment", "II. Evalyasyon"],
["II. Đánh giá (mỗi dòng 1 ý)", "II. Assessment (one point per line)", "II. Evalyasyon (yon pwen pa liy)"],
["III. Yêu cầu", "III. Actions", "III. Aksyon"],
["III. Yêu cầu chi nhánh thực hiện", "III. Actions required from the branch", "III. Sa branch lan dwe fè"],
["IV. Thời hạn", "IV. Deadline", "IV. Dat limit"],
["IV. Thời hạn và báo cáo kết quả", "IV. Deadline and reporting", "IV. Dat limit ak rapò"],
["Phụ lục", "Appendices", "Anèks"],
["Ngày bắt đầu", "Start date", "Dat kòmansman"],
["Ngày gần nhất", "Latest date", "Dènye dat"],
["Ngày kiểm kê từ", "Inventory date from", "Dat envantè soti"],
["Ngày kiểm kê", "Inventory dates", "Dat envantè"],
["Ngày đầu", "First day", "Premye jou"],
["Người ký", "Signatories", "Moun ki siyen"],
["Người ký (mỗi dòng 1 chức danh, xếp từ trái sang phải)", "Signatories (one title per line, left to right)", "Moun ki siyen (yon tit pa liy, goch a dwat)"],
["Nơi nhận", "Distribution", "Destinatè"],
["Đơn vị", "Organisation", "Òganizasyon"],
["Phòng", "Department", "Sèvis"],
["Địa danh", "Place", "Kote"],
["Số hiệu", "Reference no.", "Nimewo"],
["Trích yếu", "Subject", "Sijè"],
["Kính gửi", "To", "Pou"],
["Lời văn", "Text", "Tèks"],
["Chân ký", "Signature block", "Siyati"],
["Số ngày có kiểm kê", "Working days", "Jou travay"],
["Số ngày có trạm xong", "Days with sites done", "Jou ki gen sit fini"],
["Thông tin báo cáo", "Report details", "Detay rapò"],
["Thông tin thông báo", "Notice details", "Detay avi"],
["Trạm còn lại", "Remaining sites", "Sit ki rete"],
["Tìm kiếm", "Search", "Chèche"],
["Tải Excel danh sách này", "Download this list (Excel)", "Telechaje lis sa a (Excel)"],
["Tải Excel trạm này", "Download this site (Excel)", "Telechaje sit sa a (Excel)"],
["Tải báo cáo kèm phụ lục (.doc)", "Download report with appendices (.doc)", "Telechaje rapò ak anèks (.doc)"],
["Tải bảng số liệu (.xlsx)", "Download data tables (.xlsx)", "Telechaje tablo done (.xlsx)"],
["Tải thông báo", "Download notice", "Telechaje avi"],
["kèm phụ lục (.doc)", "with appendices (.doc)", "ak anèks (.doc)"],
["Tải file Excel", "Download Excel", "Telechaje Excel"],
["Tải Excel tất cả chi nhánh", "Download Excel for all branches", "Telechaje Excel tout branch"],
["Lập lại lời văn", "Regenerate text", "Refè tèks la"],
["Ngôn ngữ văn bản", "Document language", "Lang dokiman"],
["Tốc độ kiểm kê và dự kiến hoàn thành", "Inventory pace and expected completion", "Vitès envantè ak dat fen prevwa"],
["Tốc độ kiểm kê", "Inventory pace", "Vitès envantè"],
["Xoá lọc", "Clear filters", "Efase filtè"],
["bấm cột hoặc ô số để xem trạm", "click a bar or a number to see sites", "klike sou yon ba oswa yon chif pou wè sit yo"],
["bấm cột để xem trạm", "click a bar to see sites", "klike sou yon ba pou wè sit yo"],
["bấm vào số để xem chi tiết", "click a number for details", "klike sou yon chif pou detay"],
["chưa bắt đầu", "not started", "poko kòmanse"],
["theo tốc độ bình quân các ngày đã có trạm hoàn thành", "based on the average pace of days with completed sites", "dapre vitès mwayèn jou ki gen sit fini"],
["bấm để xem", "click to view", "klike pou wè"],
["mã · bấm dòng để xem từng trạm", "items · click a row to see each site", "atik · klike sou yon liy pou wè chak sit"],
["người · bấm dòng để xem trạm", "staff · click a row to see sites", "moun · klike sou yon liy pou wè sit yo"],
["Lời văn tool tự lập theo số liệu kiểm kê; sửa bên trái, bản Word cập nhật ngay.", "Text is generated from the inventory data; edit on the left and the Word version updates instantly.", "Tèks la soti nan done envantè yo; modifye agoch, vèsyon Word la mete ajou touswit."],
["đơn giá theo file tài sản ngày", "unit price from asset file dated", "pri inite dapre fichye byen dat"],
["Trạm hoàn thành theo ngày và chi nhánh", "Sites completed by day and branch", "Sit fini pa jou ak branch"],
["số trạm hoàn thành trong ngày", "sites completed that day", "sit fini jou sa a"],
["Lũy kế", "Cumulative", "Kimilatif"],
["Đang lọc", "Filtering", "Filtè aktif"],
["Thiết bị và vật tư", "Devices and materials", "Aparèy ak materyèl"],
["sai lệch", "discrepancies", "diferans"],
["Trạm hoàn thành ngày", "Sites completed on", "Sit fini jou"],
["Mọi tình trạng", "All statuses", "Tout eta"],
["Giá trị chênh lệch", "Value difference", "Diferans valè"],
["Ghi chú", "Note", "Nòt"],
["Mã tủ", "Cabinet code", "Kòd kabinè"],
["Serial", "Serial", "Seri"],
["Mã trạm, mã hàng, tên hàng, serial, người kiểm kê…", "Site code, item code, item name, serial, inventory staff…", "Kòd sit, kòd atik, non atik, seri, moun envantè…"],
["Mở tab Kiểm kê trạm", "Open Site inventory tab", "Louvri onglè Envantè sit"],
["Mở tab Kiểm kê trạm để kết nối Google Sheet kiểm kê hoặc nạp file kiểm kê.", "Open the Site inventory tab to connect the inventory Google Sheet or import an inventory file.", "Louvri onglè Envantè sit pou konekte Google Sheet envantè a oswa enpòte yon fichye envantè."],
["Lập lại lời văn theo số liệu hiện tại? Phần anh đã sửa sẽ mất.", "Regenerate the text from current data? Your edits will be lost.", "Refè tèks la ak done aktyèl yo? Modifikasyon ou yo ap pèdi."],
["Thiết bị đạt", "Devices OK", "Aparèy OK"],
["Thiết bị thiếu", "Devices short", "Aparèy ki manke"],
["Thiết bị thừa", "Devices surplus", "Aparèy an plis"],
["Vật tư đạt", "Materials OK", "Materyèl OK"],
["Vật tư thiếu", "Materials short", "Materyèl ki manke"],
["Vật tư thừa", "Materials surplus", "Materyèl an plis"],
["Tỷ lệ hoàn thành (%)", "Completion (%)", "Pousantaj fini (%)"],
["Tỷ lệ sai thiết bị (%)", "Device error rate (%)", "To erè aparèy (%)"],
["Tỷ lệ sai vật tư (%)", "Material error rate (%)", "To erè materyèl (%)"],
["Số trạm có sai lệch", "Sites with discrepancies", "Sit ki gen diferans"],
["Trong giao khoán", "In assignment list", "Nan lis asiyasyon"],
["Số lượng thiếu", "Qty short", "Kantite manke"],
["Số lượng thừa", "Qty surplus", "Kantite an plis"],
["Thời gian kết thúc", "End time", "Lè fen"],
["Ngày kết thúc", "End date", "Dat fen"],
["Chi tiết sai lệch", "Discrepancy details", "Detay diferans"],
["Theo chi nhánh", "By branch", "Pa branch"],
["Danh sách", "List", "Lis"],
["Có", "Yes", "Wi"],
["Không", "No", "Non"],
["\"Đã xong\" = trạm có đủ thời gian kết thúc ở mọi dòng.", "\"Done\" = station where every line has an end time.", "\"Fini\" = sit kote chak liy gen lè fen."],
["\"Đã bấm hoàn thành\" = số trên dashboard của tool kiểm kê.", "\"Marked complete\" = figure on the inventory tool dashboard.", "\"Make fini\" = chif sou dashboard zouti envantè a."],
["trạm · bấm dòng để xem chi tiết", "stations · click a row for details", "sit · klike sou yon liy pou detay"],
["trạm · xếp theo giá trị tài sản tại trạm, ưu tiên kiểm kê trạm giá trị lớn", "stations · sorted by asset value at site, inventory high-value sites first", "sit · ranje dapre valè byen nan sit la, fè envantè sit ki gen gwo valè an premye"],
["dòng · theo ghi chú \"Currently at station…\" của người kiểm kê", "lines · from the inventory staff note \"Currently at station…\"", "liy · dapre nòt \"Currently at station…\" moun ki fè envantè a"],
["Thanh đậm: đã xong; thanh nhạt: có dữ liệu (xong + đang kiểm kê).", "Dark bar: done; light bar: has data (done + in progress).", "Ba fonse: fini; ba klè: gen done (fini + an kou)."],
["trạm đã kiểm kê nhưng mã trạm không có trong danh sách giao khoán (không tính vào tiến độ, xem ở tab Theo trạm)", "stations inventoried but their code is not in the assignment list (excluded from progress, see the By station tab)", "sit ki fè envantè men kòd yo pa nan lis asiyasyon an (pa konte nan pwogrè, gade onglè Pa sit)"],
["trạm thuộc đơn vị khác", "stations of other units", "sit ki pou lòt inite"],
["Ngoài ra", "In addition,", "Anplis,"],
["Phân tích kết quả kiểm kê trạm từ tool kiểm kê", "Station inventory results from the inventory tool", "Rezilta envantè sit yo soti nan zouti envantè a"],
["Đang đọc trực tiếp Google Sheet kiểm kê", "Reading the inventory Google Sheet live", "Ap li Google Sheet envantè a an dirèk"],
["Dữ liệu kiểm kê từ file nạp", "Inventory data from an imported file", "Done envantè ki soti nan yon fichye enpòte"],
["chưa đọc trực tiếp được", "could not read live", "pa t ka li an dirèk"],
["Đang đọc Google Sheet kiểm kê…", "Reading inventory Google Sheet…", "Ap li Google Sheet envantè…"],
["Đang phân tích kiểm kê…", "Analysing inventory…", "Ap analize envantè…"],
["Máy chủ chưa có chức năng đọc kiểm kê", "The server cannot read the inventory yet", "Sèvè a poko ka li envantè a"],
["Chưa kết nối dữ liệu kiểm kê", "Inventory data not connected", "Done envantè poko konekte"],
["Tool đọc thẳng Google Sheet", "The tool reads the Google Sheet", "Zouti a li Google Sheet"],
["qua Apps Script. Cần làm một lần: dán Code.gs mới vào Apps Script, chạy hàm", "directly through Apps Script. One-time setup: paste the new Code.gs into Apps Script, run the function", "dirèkteman atravè Apps Script. Fè l yon sèl fwa: kole nouvo Code.gs nan Apps Script, kouri fonksyon"],
["để cấp quyền, rồi Triển khai → Quản lý triển khai → Phiên bản mới", "to grant access, then Deploy → Manage deployments → New version", "pou bay otorizasyon, apre Deploy → Manage deployments → New version"],
["Hoặc tải Google Sheet kiểm kê về dạng Excel (Tệp → Tải xuống → .xlsx) rồi nạp ở tab Nạp dữ liệu.", "Or download the inventory Google Sheet as Excel (File → Download → .xlsx) and import it in the Import data tab.", "Oswa telechaje Google Sheet envantè a an Excel (File → Download → .xlsx) epi enpòte l nan onglè Enpòte done."],
["Lỗi khi đọc", "Read error", "Erè lekti"],
["Thử đọc lại", "Try again", "Eseye ankò"],
["Nạp file kiểm kê", "Import inventory file", "Enpòte fichye envantè"],
["Không thấy dòng kiểm kê nào (cần các cột Mã Trạm, Xác Nhận…)", "No inventory lines found (needs columns Mã Trạm, Xác Nhận…)", "Pa jwenn okenn liy envantè (bezwen kolòn Mã Trạm, Xác Nhận…)"],
["dòng kiểm kê", "inventory lines", "liy envantè"],
["Đã kiểm kê xong", "Inventory done", "Envantè fini"],
["Đang kiểm kê", "In progress", "An kou"],
["Chưa kiểm kê", "Not started", "Poko fèt"],
["có dữ liệu, chưa bấm hoàn thành", "has data, not marked complete", "gen done, poko make fini"],
["theo danh sách giao khoán", "per assignment list", "dapre lis asiyasyon"],
["theo dashboard kiểm kê", "per inventory dashboard", "dapre dashboard envantè"],
["Thiết bị sai lệch", "Device discrepancies", "Diferans aparèy"],
["Vật tư sai lệch", "Material discrepancies", "Diferans materyèl"],
["Giá trị thiếu", "Shortage value", "Valè ki manke"],
["Giá trị thừa", "Surplus value", "Valè an plis"],
["theo đơn giá file tài sản", "at asset-file unit price", "dapre pri inite fichye byen"],
["Theo mã hàng", "By item", "Pa atik"],
["Người kiểm kê", "Inventory staff", "Moun ki fè envantè"],
["Thiết bị sai trạm", "Devices at wrong site", "Aparèy nan move sit"],
["Trạm chưa kiểm kê", "Sites not inventoried", "Sit ki poko fè envantè"],
["Xuất Excel kiểm kê", "Export inventory Excel", "Ekspòte Excel envantè"],
["Tiến độ theo chi nhánh", "Progress by branch", "Pwogrè pa branch"],
["trạm đã kiểm kê xong / tổng trạm", "sites done / total sites", "sit fini / total sit"],
["Trạm hoàn thành theo ngày", "Sites completed per day", "Sit fini chak jou"],
["cột: số trạm/ngày · đường: lũy kế", "bars: sites/day · line: cumulative", "ba: sit/jou · liy: kimilatif"],
["Chưa có trạm hoàn thành.", "No site completed yet.", "Poko gen sit ki fini."],
["Số liệu từng chi nhánh", "Figures by branch", "Chif pa branch"],
["bấm dòng để xem trạm", "click a row to see sites", "klike sou yon liy pou wè sit yo"],
["Đã bấm hoàn thành", "Marked complete", "Make fini"],
["Đã xong", "Done", "Fini"],
["Đang KK", "In progress", "An kou"],
["Chưa KK", "Not started", "Poko fèt"],
["Hoàn thành", "Completed", "Fini"],
["Tỷ lệ sai TB", "Device error rate", "To erè aparèy"],
["Tỷ lệ sai VT", "Material error rate", "To erè materyèl"],
["TB đạt", "Devices OK", "Aparèy OK"],
["TB thiếu", "Devices short", "Aparèy ki manke"],
["TB thừa", "Devices surplus", "Aparèy an plis"],
["VT đạt", "Materials OK", "Materyèl OK"],
["VT thiếu", "Materials short", "Materyèl ki manke"],
["VT thừa", "Materials surplus", "Materyèl an plis"],
["Toàn mạng", "Whole network", "Tout rezo a"],
["Trạm đã có dữ liệu kiểm kê", "Sites with inventory data", "Sit ki gen done envantè"],
["Ngoài giao khoán", "Not assigned", "Pa asiyen"],
["Tình trạng", "Status", "Eta"],
["Số dòng", "Lines", "Liy"],
["Đã kiểm", "Checked", "Verifye"],
["Kết thúc", "Finished", "Fini a"],
["Mã hàng sai lệch nhiều nhất", "Items with most discrepancies", "Atik ki gen plis diferans"],
["SL thiếu", "Qty short", "Kantite ki manke"],
["SL thừa", "Qty surplus", "Kantite an plis"],
["Số trạm", "Sites", "Sit"],
["Lần cuối", "Last", "Dènye fwa"],
["Thiết bị đang nằm ở trạm khác", "Devices located at another site", "Aparèy ki nan yon lòt sit"],
["Trạm kiểm kê", "Inventoried site", "Sit envantè"],
["Đang ở trạm", "Now at site", "Kounye a nan sit"],
["Tủ", "Cabinet", "Kabinè"],
["Trạm giao khoán chưa kiểm kê", "Assigned sites not yet inventoried", "Sit asiyen ki poko fè envantè"],
["Nhân viên giao khoán", "Assigned staff", "Anplwaye asiyen"],
["Giá trị tài sản trạm", "Site asset value", "Valè byen sit la"],
["Chưa có file giao khoán", "No assignment file yet", "Poko gen fichye asiyasyon"],
["Nạp file giao khoán trạm để biết trạm nào chưa kiểm kê.", "Import the site assignment file to see which sites are not inventoried.", "Enpòte fichye asiyasyon sit yo pou wè ki sit ki poko fè envantè."],
["Tất cả chi nhánh", "All branches", "Tout branch"],
["Kiểm kê trạm", "Site inventory", "Envantè sit"],
["Chi tiết", "Details", "Detay"],
["SL hệ thống", "System qty", "Kantite sistèm"],
["SL thực tế", "Actual qty", "Kantite reyèl"],
["Kết quả", "Result", "Rezilta"],
["Chưa kiểm", "Not checked", "Pa verifye"],
["Hoàn thành", "Completed", "Fini"],
["hoàn thành", "completed", "fini"],
["đang kiểm kê", "in progress", "an kou"],
["Xem tài sản trạm", "View site assets", "Wè byen sit la"],
["Mã trạm chuẩn", "Standard site code", "Kòd sit estanda"],
["Tải lại", "Reload", "Rechaje"],
["cập nhật", "updated", "mizajou"],
["Thiếu", "Short", "Manke"],
["Thừa", "Surplus", "An plis"],
["Đạt", "OK", "OK"],
["Thiết bị", "Device", "Aparèy"],
["Vật tư", "Material", "Materyèl"],
["Phân tích kết quả kiểm kê trạm từ tool kiểm kê", "Analysis of station inventory from the inventory tool", "Analiz envantè sit soti nan zouti envantè a"],
["Khác", "Other", "Lòt"],
["đạt", "OK", "OK"],
["thiếu", "short", "manke"],
["thừa", "surplus", "an plis"],
["Đội", "Team", "Ekip"],
["CN", "Branch", "Branch"],
["Đúng", "Correct", "Kòrèk"],
["Không", "No", "Non"],
["cột A", "column A", "kolòn A"],
["Tỷ lệ", "Rate", "To"],
["Phụ lục", "Appendix", "Anèks"],
["Chân ký", "Signatures", "Siyati"],
["Số hiệu", "Reference no.", "Nimewo referans"],
["Kính gửi", "To", "Pou"],
["Nơi nhận", "Distribution", "Destinatè"],
["Địa danh", "Place", "Kote"],
["Toàn mạng", "Whole network", "Tout rezo a"],
["Trích yếu", "Subject", "Sijè"],
["gõ tên…", "type a name…", "tape yon non…"],
["Đã tự tra:", "Auto-resolved:", "Rezoud otomatikman:"],
["III. Yêu cầu", "III. Requests", "III. Demann"],
["IV. Thời hạn", "IV. Deadline", "IV. Dat limit"],
["II. Đánh giá", "II. Assessment", "II. Evalyasyon"],
["IV. Kiến nghị", "IV. Recommendations", "IV. Rekòmandasyon"],
["III. Giải pháp", "III. Solutions", "III. Solisyon"],
["Lập lại lời văn", "Regenerate text", "Rekreye tèks la"],
["cột A là serial", "column A is the serial", "kolòn A se seri a"],
["Tải file bổ sung", "Download supplement file", "Telechaje fichye siplemantè"],
["Giá trị đứng tên", "Value held", "Valè sou non li"],
["Ngôn ngữ văn bản", "Document language", "Lang dokiman an"],
["Nội dung hiển thị", "Sections shown", "Seksyon ki parèt"],
["không được giao", "not assigned", "pa asiyen"],
["trạm trở lên", "sites or more", "sit oswa plis"],
["Gửi WhatsApp", "Send WhatsApp", "Voye WhatsApp"],
["Trạm tăng đột biến", "Sites with sharp increase", "Sit ki monte sevè"],
["Tài sản", "Assets", "Byen"],
["cho định mức riêng),", "for a specific norm),", "pou yon nòm espesifik),"],
["Trạm không được giao", "Sites not assigned to holder", "Sit ki pa asiyen ba li"],
["Tải file Excel", "Download Excel file", "Telechaje fichye Excel"],
["Tổng số trạm đứng tên", "Total sites held", "Total sit sou non li"],
[", có thể thêm Tên hàng.", ", item name can be added.", ", ou ka ajoute non atik la."],
["Đứng tên quá nhiều trạm", "Holds too many sites", "Gen twòp sit sou non li"],
["Dòng dưới chữ PHÊ DUYỆT", "Line under APPROVAL", "Liy anba APWOBASYON"],
["Chung cho mọi chi nhánh", "Common to all branches", "Komen pou tout branch yo"],
["III. Giải pháp, phân công", "III. Solutions, responsibilities", "III. Solisyon, repatisyon travay"],
["Hạn chi nhánh gửi kết quả", "Branch reply deadline", "Dat limit pou branch yo voye rezilta"],
["Căn cứ (mỗi dòng 1 căn cứ)", "References (one per line)", "Referans (youn pa liy)"],
["Tải Excel tất cả chi nhánh", "Download Excel for all branches", "Telechaje Excel pou tout branch yo"],
["Thông tin thông báo", "Notice details", "Detay avi a"],
["II. Đánh giá (mỗi dòng 1 ý)", "II. Assessment (one point per line)", "II. Evalyasyon (yon pwen pa liy)"],
["Tiến độ thực hiện quyết định", "Decision progress", "Pwogrè desizyon yo"],
["Nạp file Excel/CSV có serial ở", "Load an Excel/CSV file with serials in", "Chaje yon fichye Excel/CSV ak seri nan"],
["bấm để xem các trạm", "click to view the sites", "klike pou wè sit yo"],
["Tải tờ trình kèm phụ lục (.doc)", "Download report with appendices (.doc)", "Telechaje rapò a ak anèks (.doc)"],
["IV. Thời hạn và báo cáo kết quả", "IV. Deadline and reporting", "IV. Dat limit ak rapò rezilta"],
["III. Yêu cầu chi nhánh thực hiện", "III. Actions required from the branch", "III. Sa branch lan dwe fè"],
["Nhân viên đứng tên quá nhiều trạm", "Staff holding too many sites", "Anplwaye ki gen twòp sit"],
["Người đứng tên nhiều trạm sai nhất", "Holder with most mismatched sites", "Moun ki gen plis sit ki pa kòrèk"],
["Nhân viên giao khoán chưa đứng tên", "Assigned staff holds nothing", "Anplwaye asiyen pa gen anyen"],
["bấm dòng để xem danh sách trạm sai", "click a row to see mismatched sites", "klike sou yon liy pou wè sit ki pa kòrèk yo"],
["Đổi giao khoán chưa chuyển tài sản", "Reassigned, not transferred", "Chanje asiyasyon, pa transfere"],
["Nhiều người cùng đứng tên một trạm", "Several holders at one site", "Plizyè moun nan yon sèl sit"],
["Gom tài sản về một người giao khoán", "Consolidate under one assigned person", "Mete sou yon sèl moun ki asiyen"],
["Hoặc dán serial, mỗi dòng 1 serial", "Or paste serials, one per line", "Oswa kole seri yo, youn pa liy"],
["= giống hệt khi bỏ dấu và đảo thứ tự;", "= identical after removing accents and reordering;", "= menm bagay apre ou retire aksan epi chanje lòd;"],
["Bổ sung trạm vào danh sách giao khoán", "Add the site to the assignment list", "Ajoute sit la nan lis asiyasyon an"],
["Để trống: tự chọn người nhận / nhóm", "Leave blank: choose recipient / group yourself", "Kite vid: chwazi destinatè / gwoup ou menm"],
["Tải thông báo", "Download notice", "Telechaje avi a"],
["kèm phụ lục", "with appendices", "ak anèks"],
["xếp từ sai nhiều nhất", "sorted by most mismatched", "klase pa sa ki gen plis erè"],
["bấm để xem trạm", "click to view sites", "klike pou wè sit yo"],
["Lập biên bản bàn giao giữa hai nhân viên", "Draw up a handover record between the two staff", "Fè pwosè-vèbal remiz ant de anplwaye yo"],
["bấm dòng để xem tài sản trạm", "click a row to view site assets", "klike sou yon liy pou wè byen sit la"],
["cột mã tủ", "cabinet code column", "kolòn kòd kabinè"],
["dòng mã hàng", "item code row", "liy kòd atik"],
["Nhân viên giao khoán chưa đứng tên tài sản nào", "Assigned staff holds no assets", "Anplwaye asiyen an pa gen okenn byen sou non li"],
["Thu hồi, bàn giao lại cho nhân viên giao khoán", "Recover and hand over to the assigned staff", "Rekipere epi remèt bay anplwaye ki asiyen an"],
["Chuyển tài sản về nhân viên giao khoán từng trạm", "Transfer assets to the assigned staff of each site", "Transfere byen yo bay anplwaye ki asiyen nan chak sit"],
["Một người đứng tên quá nhiều trạm không được giao", "One person holds assets at many non-assigned sites", "Yon moun gen byen nan anpil sit ki pa asiyen ba li"],
["Người đứng tên không còn trong danh sách giao khoán", "Holder no longer on the assignment list", "Moun nan pa sou lis asiyasyon an ankò"],
["Người ký (mỗi dòng 1 chức danh, xếp từ trái sang phải)", "Signatories (one title per line, left to right)", "Siyatè (yon tit pa liy, goch a dwat)"],
["Cập nhật tên nhân viên trên hệ thống, bàn giao tài sản", "Update the staff name in the system and hand over assets", "Mete non anplwaye a ajou nan sistèm nan epi remèt byen yo"],
["theo Radio Config trong Danh sách trạm, ví dụ 2G+4G; hoặc", "by Radio Config in the site list, e.g. 2G+4G; or", "dapre Radio Config nan lis sit yo, egzanp 2G+4G; oswa"],
["serial được lưu để tra cứu (tab Tìm kiếm tài sản, chỉ admin)", "serials saved for lookup (Asset search tab, admin only)", "seri anrejistre pou chèche (onglè Chèche byen, admin sèlman)"],
["Số WhatsApp Giám đốc chi nhánh", "WhatsApp number of the director of branch", "Nimewo WhatsApp direktè branch"],
["kèm mã nước, ví dụ", "with country code, e.g.", "ak kòd peyi, egzanp"],
["trạm khác người đứng tên", "sites with a different holder", "sit ki gen yon lòt moun"],
["trạm nhiều người", "sites with several holders", "sit ki gen plizyè moun"],
["dữ liệu tài sản ngày", "asset data as of", "done byen nan dat"],
["Dùng bổ sung: mã nào đã có trong Danh sách trạm thì lấy theo Danh sách trạm", "Supplementary: codes already in the site list follow the site list", "Siplemantè: kòd ki deja nan lis sit yo swiv lis sit yo"],
["mã trạm không đọc được", "site codes could not be read", "kòd sit pa ka li"],
["Lời văn tool tự lập theo số liệu ngày", "Text generated by the tool from data as of", "Tèks zouti a fè ak done nan dat"],
["sửa bên trái, bản Word cập nhật ngay.", "edit on the left, the Word version updates at once.", "modifye agoch, vèsyon Word la mete ajou touswit."],
["trạm sai", "sites mismatched", "sit pa kòrèk"],
["trạm giao cho 2 người trở lên", "sites assigned to 2 or more people", "sit asiyen bay 2 moun oswa plis"],
["Tên trong file giao khoán và file tài sản viết khác nhau (dấu, thứ tự họ tên, chính tả). Tool tự ghép:", "Names in the assignment file and the asset file are written differently (accents, name order, spelling). The tool matches automatically:", "Non nan fichye asiyasyon an ak fichye byen yo ekri diferan (aksan, lòd non, òtograf). Zouti a matche otomatikman:"],
["trạm chưa có tên nhân viên (cột Q)", "sites without staff name (column Q)", "sit san non anplwaye (kolòn Q)"],
["Tab này so số lượng từng mã hàng tại trạm với định mức (ví dụ 1 tủ BBU có 3 RRU, 3 anten…). File định mức cần các cột:", "This tab compares each item quantity at a site with the norm (e.g. 1 BBU cabinet has 3 RRUs, 3 antennas…). The norm file needs these columns:", "Onglet sa a konpare kantite chak atik nan sit la ak nòm nan (egzanp 1 kabinè BBU gen 3 RRU, 3 antèn…). Fichye nòm nan bezwen kolòn sa yo:"],
["tủ/trạm có kế hoạch", "planned cabinets/sites", "kabinè/sit planifye"],
["mã xuất", "issue items", "atik pou livre"],
["mã thu hồi", "recovery items", "atik pou rekipere"],
["cột có chữ", "columns containing", "kolòn ki genyen"],
["Đã xuất = phiếu có mã trạm/tủ + mã hàng trùng kế hoạch. Số QĐ (nếu nhập) dùng để đặt tên và xem trạm xuất ngoài kế hoạch.", "Issued = a voucher whose site/cabinet code + item code match the plan. The decision no. (if entered) is used to name it and to see sites issued outside the plan.", "Livre = yon bon ki gen kòd sit/kabinè + kòd atik ki koresponn ak plan an. Nimewo desizyon an (si yo antre l) sèvi pou bay non epi wè sit ki livre andeyò plan an."],
["Phân tích nguyên nhân, tờ trình Tổng Giám đốc, file gửi chi nhánh (chỉ admin)", "Cause analysis, report to the CEO, files for branches (admin only)", "Analiz koz, rapò bay Direktè Jeneral, fichye pou branch yo (admin sèlman)"],
["Nạp file serial (cột A), trả về mã hàng, tên hàng, mã tủ, mã trạm, chi nhánh (chỉ admin)", "Load a serial file (column A), returns item code, item name, cabinet code, site code, branch (admin only)", "Chaje yon fichye seri (kolòn A), li bay kòd atik, non atik, kòd kabinè, kòd sit, branch (admin sèlman)"],
["mã trạm chưa có trong Danh sách trạm, vẫn so theo mã trong file giao khoán", "site codes not in the site list, still compared using the assignment file code", "kòd sit ki pa nan lis sit yo, yo toujou konpare ak kòd fichye asiyasyon an"],
["dòng tiêu đề tự bỏ qua", "header row skipped automatically", "liy tit la sote otomatikman"],
["hoặc dán danh sách serial vào ô bên dưới. Tool trả về file có cột A serial, B mã hàng, C tên hàng, D mã tủ, E mã trạm, F chi nhánh.", "or paste the serial list in the box below. The tool returns a file with column A serial, B item code, C item name, D cabinet code, E site code, F branch.", "oswa kole lis seri yo nan bwat anba a. Zouti a bay yon fichye ak kolòn A seri, B kòd atik, C non atik, D kòd kabinè, E kòd sit, F branch."],
["Mã nào chưa có trong Danh sách trạm, Mau_Tram_Tu thì tool lấy chi nhánh theo file giao khoán (cột F) – đang dùng", "Codes not in the site list or Mau_Tram_Tu take their branch from the assignment file (column F) – currently using", "Kòd ki pa nan lis sit yo oswa Mau_Tram_Tu pran branch yo nan fichye asiyasyon an (kolòn F) – kounye a n ap itilize"],
["trạm từ file giao khoán. Danh sách dưới đây là mã còn lại.", "sites from the assignment file. The list below shows the remaining codes.", "sit ki soti nan fichye asiyasyon an. Lis anba a se kòd ki rete yo."],
["Tên nhân viên được ghép với tên người đứng tên trong file tài sản (bỏ dấu, không phân biệt thứ tự họ tên, gần đúng). Tên nào chưa ghép được thì sửa ở tab Giao khoán → Ghép tên.", "Staff names are matched with holder names in the asset file (accents removed, any name order, close matches). Fix unmatched names in Assignment → Name matching.", "Non anplwaye yo matche ak non moun ki gen byen yo nan fichye byen an (san aksan, nenpòt lòd, prèske menm). Korije non ki pa matche nan Asiyasyon → Matche non."],
["Thanh cam: có trong danh sách giao khoán; thanh đỏ: không có trong giao khoán. Người giữ từ", "Orange bar: on the assignment list; red bar: not on the assignment list. Anyone holding", "Ba zoranj: sou lis asiyasyon an; ba wouj: pa sou lis asiyasyon an. Moun ki kenbe"],
["trạm không được giao trở lên làm các trạm đó bị xếp vào nguyên nhân \"Đứng tên quá nhiều trạm\".", "non-assigned sites or more makes those sites fall under the cause \"Holds too many sites\".", "sit ki pa asiyen ba li oswa plis fè sit sa yo tonbe nan koz \"Gen twòp sit sou non li\"."],
["trạm ghi chi nhánh khác Danh sách trạm (tool lấy theo Danh sách trạm)", "sites recorded with a different branch from the site list (the tool follows the site list)", "sit ki gen yon lòt branch pase lis sit la (zouti a swiv lis sit la)"],
["= giống phần lớn và có đứng tên tài sản ở trạm được giao. Kiểm tra cột \"Gần đúng\", chọn tên cho dòng \"Chưa ghép\" (gõ để tìm), hoặc chọn \"Không đứng tên tài sản\" nếu người này không có tên trong file tài sản.", "= mostly the same and holds assets at the assigned sites. Check the \"Close match\" column, pick a name for \"Not matched\" rows (type to search), or choose \"Holds no assets\" if the person is not in the asset file.", "= prèske menm epi li gen byen nan sit ki asiyen ba li. Tcheke kolòn \"Prèske menm\", chwazi yon non pou liy \"Pa matche\" (tape pou chèche), oswa chwazi \"Pa gen byen sou non l\" si moun nan pa nan fichye byen an."],
[". 2) Điền cột \"Chi nhánh (anh điền)\" (ART, CEN, NOR, NOT, OUE01, OUE02, OUE03, SUD), sửa cột \"Trạm\" nếu tool đoán sai. 3) Nạp lại file ở đây hoặc tab Nạp dữ liệu: tool kiểm tra, báo Đạt/Lỗi và tính lại ngay.", ". 2) Fill in the \"Branch (to fill)\" column (ART, CEN, NOR, NOT, OUE01, OUE02, OUE03, SUD) and fix the \"Site\" column if the guess is wrong. 3) Reload the file here or in Load data: the tool checks it, reports OK/Error and recalculates at once.", ". 2) Ranpli kolòn \"Branch (pou ranpli)\" (ART, CEN, NOR, NOT, OUE01, OUE02, OUE03, SUD), korije kolòn \"Sit\" si zouti a devine mal. 3) Rechaje fichye a isit la oswa nan Chaje done: zouti a verifye, bay OK/Erè epi rekalkile touswit."],
["trạm giao khoán", "assigned sites", "sit asiyen"],
["bỏ qua", "skipped", "sote"],
["dòng kho (STOCK)", "warehouse rows (STOCK)", "liy depo (STOCK)"],
["người", "people", "moun"],
["trạm", "sites", "sit"],
["nhân viên", "staff", "anplwaye"],
["từ", "from", "soti"],
["Xuất", "Issue", "Livrezon"],
["serial", "serials", "seri"],

/* giao khoán */
['Chỉ tiêu KPI','KPI targets','Objektif KPI'],['Không đạt','Not achieved','Pa atenn'],['Số chỉ tiêu đạt','Targets achieved','Objektif atenn'],['Chưa bàn giao','Not handed over','Pa remèt'],['Bàn giao chưa đúng','Handed over incorrectly','Remèt mal'],['Trạm chưa giao khoán','Sites not assigned','Sit pa asiyen'],['Mở WhatsApp gửi','Open WhatsApp to send','Louvri WhatsApp pou voye'],['Sao chép tin nhắn','Copy message','Kopye mesaj'],['Xem trước tin nhắn','Message preview','Apèsi mesaj'],['Ngôn ngữ tin nhắn','Message language','Lang mesaj'],
["Tìm kiếm tài sản", "Asset search", "Chèche byen"],["Tìm theo serial hoặc mã hàng để biết đang ở trạm nào, số lượng bao nhiêu (chỉ admin)", "Search by serial or item code to see which sites hold them and how many (admin only)", "Chèche pa seri oswa kòd atik pou wè nan ki sit yo ye ak konbyen (admin sèlman)"],["1. Theo serial", "1. By serial", "1. Pa seri"],["2. Theo mã hàng, mã trạm", "2. By item, site code", "2. Pa kòd atik, kòd sit"],["File chỉ có mã trạm: trả về tất cả mã hàng ở trạm đó.", "File with site codes only: returns every item at those sites.", "Fichye ak kòd sit sèlman: bay tout atik ki nan sit sa yo."],["File không có serial, tool đã chuyển sang tìm theo mã hàng, mã trạm", "No serials in this file, switched to search by item and site code", "Pa gen seri nan fichye a, zouti a chanje pou chèche pa atik ak sit"],["File là danh sách serial, tool đã chuyển sang tìm theo serial", "This file is a serial list, switched to search by serial", "Fichye a se yon lis seri, zouti a chanje pou chèche pa seri"],["Trạm tra", "Sites searched", "Sit chèche"],["Trạm có số liệu", "Sites with data", "Sit ki gen done"],["Trạm không có số liệu", "Sites without data", "Sit san done"],["Số mã hàng", "Number of items", "Kantite atik"],["Tổng hợp theo trạm", "Summary by site", "Rezime pa sit"],["bấm dòng để xem hàng của trạm đó", "click a row to see its items", "klike sou yon liy pou wè atik li yo"],["Hàng ở các trạm", "Items at these sites", "Atik nan sit sa yo"],["Lọc mã hàng, tên hàng", "Filter item code, name", "Filtre kòd oswa non atik"],["Xem tất cả trạm", "Show all sites", "Montre tout sit"],["mã trạm. Bấm \"Xem chi tiết\" để xem hàng ở từng trạm.", "site codes. Click \"View details\" to see the items at each site.", "kòd sit. Klike \"Wè detay\" pou wè atik nan chak sit."],["File có mã hàng và mã trạm: trả về số lượng của mã đó tại đúng trạm đó. File chỉ có mã hàng: trả về tất cả trạm có mã đó. Tool tự tìm cột, không cần đúng mẫu.", "File with item code and site code: returns the quantity of that item at that site. File with item codes only: returns every site holding the item. The tool finds the columns itself, no template needed.", "Fichye ak kòd atik ak kòd sit: bay kantite atik la nan sit sa a. Fichye ak kòd atik sèlman: bay tout sit ki gen atik la. Zouti a jwenn kolòn yo poukont li."],["Hoặc dán mã hàng, mỗi dòng 1 mã. Có thể thêm mã trạm cùng dòng:", "Or paste item codes, one per line. You can add the site code on the same line:", "Oswa kole kòd atik, youn pa liy. Ou ka mete kòd sit la sou menm liy:"],["Cột mã trạm", "Site code column", "Kolòn kòd sit"],["Kết quả theo mã hàng và mã trạm", "Results by item and site", "Rezilta pa atik ak sit"],["Tìm tất cả trạm có các mã này", "Find all sites holding these items", "Chèche tout sit ki gen atik sa yo"],["Chỉ tìm đúng trạm trong file", "Only the sites in the file", "Sèlman sit ki nan fichye a"],["Dòng tra", "Rows searched", "Liy chèche"],["Có ở trạm", "At the site", "Nan sit la"],["Không có ở trạm", "Not at the site", "Pa nan sit la"],["Mã trạm tra", "Site searched", "Sit chèche"],["SL ở tất cả trạm", "Qty at all sites", "Kantite nan tout sit"],["Trạm này không có mã hàng này", "This site does not hold this item", "Sit sa a pa gen atik sa a"],["Không có số liệu của trạm này", "No data for this site", "Pa gen done pou sit sa a"],["Tra mã hàng ở trạm", "Item lookup at sites", "Chèche atik nan sit yo"],["Số liệu tài sản trạm ngày", "Site asset data as of", "Done byen sit yo nan dat"],["Chọn hoặc kéo thả file mã hàng", "Choose or drop an item code file", "Chwazi oswa depoze fichye kòd atik"],["Excel hoặc CSV", "Excel or CSV", "Excel oswa CSV"],["ô không đọc được mã", "cells without a readable code", "selil san kòd ki ka li"],["Mã hàng tra", "Items searched", "Atik chèche"],["Mã có ở trạm", "Items at sites", "Atik nan sit yo"],["Mã không có ở trạm", "Items not at any site", "Atik ki pa nan okenn sit"],["Số trạm có hàng", "Sites holding items", "Sit ki gen atik"],["Tổng hợp theo mã hàng", "Summary by item", "Rezime pa atik"],["bấm dòng để xem trạm của mã đó", "click a row to see its sites", "klike sou yon liy pou wè sit li yo"],["Chi tiết theo trạm", "Details by site", "Detay pa sit"],["Xem tất cả mã", "Show all items", "Montre tout atik"],["Cột mã hàng", "Item code column", "Kolòn kòd atik"],["Chưa rõ CN", "Unknown branch", "Branch enkoni"],["Tổng số lượng theo mã hàng (15 mã nhiều nhất)", "Total quantity by item (top 15)", "Total kantite pa atik (15 premye)"],["Số lượng theo chi nhánh", "Quantity by branch", "Kantite pa branch"],["Tuyến cáp nối nhiều trạm", "Cable route linking several sites", "Liy kab ki konekte plizyè sit"],["Không có ở trạm nào", "Not at any site", "Pa nan okenn sit"],["Mã không có trong dữ liệu", "Code not in the data", "Kòd pa nan done yo"],["Chưa có số liệu tài sản trạm", "No site asset data yet", "Poko gen done byen sit"],["Nạp file Tổng tài sản trạm ở tab Nạp dữ liệu.", "Load the total site asset file in the Import data tab.", "Chaje fichye total byen sit nan onglè Chaje done."],["Không tìm thấy mã hàng nào trong file. Kiểm tra lại cột mã hàng.", "No item code found in the file. Check the item code column.", "Pa jwenn okenn kòd atik nan fichye a. Verifye kolòn kòd atik la."],["Đang đọc file mã hàng…", "Reading item code file…", "Ap li fichye kòd atik…"],["Chưa có mã hàng nào", "No item codes yet", "Poko gen kòd atik"],["Danh sách mã hàng", "Item code list", "Lis kòd atik"],["mã hàng. Bấm \"Xem chi tiết\" để xem trạm nào có, số lượng bao nhiêu.", "item codes. Click \"View details\" to see which sites hold them and how many.", "kòd atik. Klike \"Wè detay\" pou wè ki sit ki genyen yo ak konbyen."],
['Tra serial','Serial lookup','Chèche seri'],['Tra serial chỉ dành cho admin','Serial lookup is for admins only','Chèche seri se pou admin sèlman'],['Chưa có danh sách serial','No serial list yet','Poko gen lis seri'],['Chọn hoặc kéo thả file serial','Choose or drop serial file','Chwazi oswa depoze fichye seri'],['Tra cứu','Look up','Chèche'],['Serial tra','Serials searched','Seri chèche'],['Tìm thấy','Found','Jwenn'],['Không tìm thấy','Not found','Pa jwenn'],['Serial trùng','Duplicate serials','Seri doub'],['Tải file kết quả (.xlsx)','Download result (.xlsx)','Telechaje rezilta (.xlsx)'],['Mã tủ','Cabinet code','Kòd kabinè'],['Mã trạm','Site code','Kòd sit'],['Mã hàng','Item code','Kòd atik'],['Tên hàng','Item name','Non atik'],['Người đứng tên','Holder','Moun ki gen non an'],['Ghi chú','Note','Nòt'],['Không tìm thấy trong file tài sản','Not found in asset file','Pa jwenn nan fichye byen yo'],
['Báo cáo điều hành','Executive report','Rapò egzekitif'],['Phân tích nguyên nhân','Cause analysis','Analiz koz'],['Tờ trình Tổng Giám đốc','Report to the CEO','Rapò bay Direktè Jeneral'],['Gửi chi nhánh','Send to branches','Voye bay branch yo'],
['Báo cáo điều hành chỉ dành cho admin','Executive report is for admins only','Rapò egzekitif la se pou admin sèlman'],['Tỷ lệ sai toàn mạng','Network error rate','To erè rezo a'],['Đúng giao khoán','Matches assignment','Matche asiyasyon'],['Giá trị đứng tên sai','Value under wrong holder','Valè sou move non'],['Nguyên nhân chính','Main cause','Koz prensipal'],
['Tỷ lệ sai và cơ cấu nguyên nhân theo chi nhánh','Error rate and causes by branch','To erè ak koz pa branch'],['Nguyên nhân sai toàn mạng','Causes across the network','Koz erè nan tout rezo a'],['Số liệu từng chi nhánh','Figures by branch','Chif pa branch'],['Người đứng tên tập trung','Concentrated holders','Moun ki kenbe anpil sit'],
['Việc cần làm','Action','Aksyon'],['Tỷ lệ sai','Error rate','To erè'],['Nguyên nhân','Cause','Koz'],['Tải tờ trình (.doc)','Download report (.doc)','Telechaje rapò (.doc)'],['Tải bảng số liệu (.xlsx)','Download data (.xlsx)','Telechaje done (.xlsx)'],['Lập lại toàn bộ lời văn','Regenerate all text','Rekreye tout tèks'],
['Thông tin tờ trình','Report details','Detay rapò'],['Lời văn','Text','Tèks'],['File gửi CN (.xlsx)','Branch file (.xlsx)','Fichye branch (.xlsx)'],['Thông báo (.doc)','Notice (.doc)','Avi (.doc)'],['Tải tất cả (1 file, mỗi CN 1 sheet)','Download all (1 file, one sheet per branch)','Telechaje tout (1 fichye, yon fèy pa branch)'],['Hạn gửi kết quả','Reply deadline','Dat limit repons'],
['Tài sản đứng tên tập trung (1 người giữ nhiều trạm không được giao)','Assets concentrated on one holder (many non-assigned sites)','Byen konsantre sou yon moun (anpil sit ki pa asiyen)'],['Nhiều người cùng đứng tên 1 trạm','Several holders at one site','Plizyè moun nan yon sit'],['NV giao khoán chưa đứng tên tài sản nào','Assigned staff holds no assets','Anplwaye asiyen pa gen byen'],['Đổi giao khoán nhưng chưa chuyển tài sản','Assignment changed, assets not transferred','Asiyasyon chanje, byen pa transfere'],['Người đứng tên không còn trong giao khoán','Holder no longer in assignment','Moun nan pa nan asiyasyon ankò'],['Trạm có tài sản nhưng chưa giao khoán','Site with assets not assigned','Sit ki gen byen men pa asiyen'],
['Người đứng tên tài sản so với giao khoán','Asset holder vs. site assignment','Moun ki gen byen yo sou non l kont asiyasyon sit'],['So giao khoán với người đứng tên tài sản','Assignment vs. asset holder','Asiyasyon kont moun ki gen byen yo'],
['Cảnh báo lệch giao khoán','Assignment mismatch alert','Alèt diferans asiyasyon'],['Khớp giao khoán','Assignment matches','Asiyasyon an matche'],['Không có trạm lệch người đứng tên.','No site with a different holder.','Pa gen sit ki gen lòt moun sou non l.'],
['trạm người đứng tên tài sản khác người được giao','sites where the asset holder differs from the assigned staff','sit kote moun ki gen byen an pa menm ak moun ki asiyen an'],['trạm có thêm người khác đứng tên','sites with other holders too','sit ki gen lòt moun tou'],
['trạm có tài sản nhưng không có trong giao khoán','sites with assets but not in the assignment','sit ki gen byen men ki pa nan asiyasyon an'],['tên nhân viên chưa ghép được với file tài sản','staff names not yet matched to the asset file','non anplwaye ki poko matche ak fichye byen yo'],
['Trạm của các nhân viên này chưa so được. Vào','Sites of these staff cannot be compared yet. Go to','Sit anplwaye sa yo poko ka konpare. Ale nan'],['để chọn tên tương ứng trong file tài sản.','to pick the matching name in the asset file.','pou chwazi non ki koresponn nan fichye byen yo.'],
['Chưa có file giao khoán trạm','No site assignment file yet','Poko gen fichye asiyasyon sit'],['Nạp file giao khoán','Load assignment file','Chaje fichye asiyasyon'],['Giao khoán trạm','Site assignment','Asiyasyon sit'],
['Trạm giao khoán','Assigned sites','Sit asiyen'],['Khác người','Different holder','Lòt moun'],['Nhiều người đứng tên','Several holders','Plizyè moun'],['Chưa có tài sản / chưa ghi người','No assets / no holder','Pa gen byen / pa gen non'],
['Có tài sản ngoài giao khoán','Assets outside assignment','Byen andeyò asiyasyon'],['Có tài sản, chưa ghi người','Assets, no holder','Gen byen, pa gen non'],['Chưa có tài sản','No assets','Pa gen byen'],['Tên chưa ghép','Name not matched','Non pa matche'],['Mã trạm lạ','Unknown site code','Kòd sit enkoni'],['Ngoài giao khoán','Outside assignment','Andeyò asiyasyon'],
['Theo trạm','By site','Pa sit'],['Theo nhân viên','By staff','Pa anplwaye'],['Ghép tên','Name matching','Matche non'],['Giao khoán cho','Assigned to','Asiyen bay'],['Đang đứng tên tài sản','Current asset holder','Moun ki gen byen yo kounye a'],['Đang đứng tên','Current holder','Moun kounye a'],
['Giá trị người khác giữ','Value held by others','Valè lòt moun kenbe'],['Người khác giữ','Held by others','Lòt moun kenbe'],['Nhân viên giao khoán','Assigned staff','Anplwaye asiyen'],['Tên trong file tài sản','Name in asset file','Non nan fichye byen'],
['Trạm được giao khoán','Assigned sites','Sit asiyen'],['Trạm được giao','Assigned sites','Sit asiyen'],['Đứng tên ngoài trạm giao','Holding outside assigned sites','Kenbe andeyò sit asiyen'],['Đang đứng tên tài sản ở trạm không được giao','Holding assets at sites not assigned','Kenbe byen nan sit ki pa asiyen'],
['Chưa có TS','No assets','Pa gen byen'],['Nhiều người','Several','Plizyè'],['Khớp tên','Exact name','Non egzak'],['Gần đúng','Close match','Prèske menm'],['Ghép tay','Manual','Manyèl'],['Không đứng tên tài sản','Holds no assets','Pa gen byen sou non l'],['Chưa ghép','Not matched','Pa matche'],['Không đứng tên','No assets','Pa gen byen'],
['Lưu ghép tên','Save name matching','Anrejistre matche non'],['Bỏ ghép tay, để tool tự ghép lại','Clear manual matches','Efase matche manyèl'],['Gợi ý (người giữ nhiều trạm được giao)','Suggestion (holder of most assigned sites)','Sijesyon (moun ki kenbe plis sit asiyen)'],['Tình trạng','Status','Eta'],
['Lệch (khác người + nhiều người)','Mismatch (different + several)','Diferans (lòt moun + plizyè)'],['Tên chưa ghép, mã trạm lạ','Unmatched name, unknown site','Non pa matche, sit enkoni'],['Chưa ghi tên NV giao khoán','No assigned staff name','Pa gen non anplwaye asiyen'],['trạm giao cho nhân viên không đứng tên tài sản nào','sites assigned to staff holding no assets','sit asiyen bay anplwaye ki pa gen okenn byen sou non l'],['NV giao khoán không đứng tên TS','Assigned staff holds no assets','Anplwaye asiyen pa gen byen'],['nhân viên giao khoán không tìm thấy tên trong file tài sản','assigned staff not found in the asset file','anplwaye asiyen ki pa nan fichye byen yo'],['Tool coi là chưa đứng tên tài sản nào. Nếu thực ra tên viết khác, vào','Treated as holding no assets. If the name is spelled differently, go to','Konsidere kòm pa gen byen. Si non an ekri yon lòt jan, ale nan'],['chọn tên tương ứng, tool tính lại ngay.','and pick the matching name; the tool recalculates.','epi chwazi non ki koresponn; zouti a rekalkile.'],['Tất cả trạm lệch','All mismatched sites','Tout sit ki gen diferans'],['Chưa ghi tên NV, mã trạm lạ','No staff name, unknown site','Pa gen non, sit enkoni'],['trạm chưa ghi tên NV','sites without staff name','sit san non anplwaye'],['Giao khoán:','Assignment:','Asiyasyon:'],['xem tab Giao khoán','see Assignment tab','gade onglet Asiyasyon'],['Giao khoán','Assignment','Asiyasyon'],

/* câu giải thích, từ nối */
['dòng phiếu xuất (Export Summary) nào có','any Export Summary line whose','nenpòt liy Export Summary ki gen'],['trùng với kế hoạch thì tính là đã xuất theo kế hoạch, không cần ghi số QĐ','matches the plan counts as issued under the plan; no decision number needed','ki matche ak plan an konte kòm soti dapre plan an; pa bezwen nimewo desizyon'],
['chỉ tính phiếu từ ngày lập kế hoạch trở đi','only vouchers from the plan date onward','sèlman bon depi dat plan an'],['Thu hồi tính tương tự với các mã recall','Recoveries are counted the same way for recall items','Rekiperasyon konte menm jan pou atik recall'],['Phiếu xuất hiện có đến ngày','Issue vouchers available up to','Bon soti disponib jiska'],
['kể cả mã tương đương','including equivalent codes','ansanm ak kòd ekivalan'],['mã tủ/mã trạm','cabinet/site code','kòd kabinè/sit'],['dòng phiếu','voucher lines','liy bon'],['phiếu','vouchers','bon'],['từ','from','depi'],['đến','to','jiska'],['chưa','not yet','poko'],['và','and','ak'],['hoặc','or','oswa'],
['Kiểm tra ngày bắt đầu tính (nút Sửa kế hoạch), hoặc nạp file Export Summary của giai đoạn thực hiện.','Check the start date (Edit plan) or load the Export Summary for the execution period.','Verifye dat kòmansman an (Modifye plan) oswa chaje Export Summary peryòd egzekisyon an.'],
['Số QĐ trong file xuất có nhiều trạm trùng kế hoạch nhất','Decision numbers in export files with the most plan sites','Nimewo desizyon nan fichye soti ki gen plis sit nan plan an'],['bấm','click','klike'],['Thu hồi:','Recovery:','Rekiperasyon:'],
['Đã xuất = mọi phiếu xuất có mã trạm/tủ và mã hàng trùng kế hoạch','Issued = every issue voucher whose site/cabinet and item codes match the plan','Soti = chak bon soti ki gen kòd sit/kabinè ak kòd atik ki matche ak plan an'],
['Người quản lý','Manager','Manadjè'],['Tải danh sách tài sản trạm (.xlsx)','Download site asset list (.xlsx)','Telechaje lis byen sit la (.xlsx)'],['Tải danh sách trạm, vật tư (.xlsx)','Download sites and materials (.xlsx)','Telechaje sit ak materyèl (.xlsx)'],
['Số trạm đang quản lý','Sites managed','Sit li jere'],['Thiết bị, vật tư tại các trạm','Equipment and materials at sites','Ekipman ak materyèl nan sit yo'],['dòng mã hàng','item lines','liy atik'],['Các trạm đang quản lý','Sites managed','Sit li jere'],['bấm để xem tài sản từng trạm','click to see each site assets','klike pou wè byen chak sit'],
['Số mã hàng','Item codes','Kòd atik'],['Số lượng thiết bị, vật tư','Equipment/material qty','Kantite ekipman/materyèl'],['Giá trị nhân viên giữ','Value held by staff','Valè anplwaye kenbe'],['Tổng tài sản trạm','Total site assets','Total byen sit'],['mã trạm/tủ','site/cabinet codes','kòd sit/kabinè'],['Không thấy nhân viên','Staff not found','Pa jwenn anplwaye'],
['Cỡ chữ','Text size','Gwosè tèks'],['Thu nhỏ chữ','Smaller text','Tèks pi piti'],['Phóng to chữ','Larger text','Tèks pi gwo'],['kỳ trước','previous','anvan'],['Thông tin','Info','Enfòmasyon'],['Đơn vị','Unit','Inite'],['Giá trị kỳ trước','Previous value','Valè anvan'],['Giá trị kỳ này','Current value','Valè kounye a'],['Số lượng','Quantity','Kantite'],
/* menu, tiêu đề */
['Tài sản trạm Natcom','Natcom station assets','Byen sit Natcom'],['Tài sản trạm','Station assets','Byen sit'],['Phòng QLTS · Natcom','Asset Mgmt Dept · Natcom','Depatman Jesyon Byen · Natcom'],
['Tổng quan','Overview','Apèsi'],['Xu hướng','Trends','Tandans'],['Phân tích','Analysis','Analiz'],['Kiểm soát','Control','Kontwòl'],['Dữ liệu','Data','Done'],
['Chi nhánh','Branch','Branch'],['Báo cáo kho','Warehouse report','Rapò depo'],['Theo ngày','By day','Pa jou'],['Nhân viên','Staff','Anplwaye'],
['Quyết định (DC)','Decisions (DC)','Desizyon (DC)'],['Quyết định','Decision','Desizyon'],['Kế hoạch','Plan','Plan'],['Thừa tài sản','Excess assets','Twòp ekipman'],['Mã chưa gán','Unassigned codes','Kòd ki pa plase'],['Nạp dữ liệu','Load data','Chaje done'],
['So sánh tài sản trạm giữa hai kỳ chốt','Compare station assets between two closing dates','Konpare byen sit ant de dat fèmti'],['Tài sản tại trạm qua các kỳ','Station assets over closing dates','Byen sit sou plizyè dat fèmti'],
['Tăng giảm theo chi nhánh','Change by branch','Chanjman pa branch'],['Tăng giảm, đối soát từng trạm','Change and reconciliation by station','Chanjman ak verifikasyon pa sit'],['Kho nào xuất ra trạm bao nhiêu','How much each warehouse issued to sites','Konbyen chak depo bay sit yo'],
['Xuất và thu hồi từng ngày','Issues and recoveries per day','Soti ak rekiperasyon chak jou'],['Nhân viên giữ nhiều trạm, nhiều tiền','Staff holding the most sites and value','Anplwaye ki kenbe plis sit ak valè'],
['Tiến độ xuất, thu hồi theo quyết định','Issue and recovery progress by decision','Pwogrè soti ak rekiperasyon pa desizyon'],['% hoàn thành theo file kế hoạch','% completion against the plan file','% fini dapre fichye plan an'],
['So với định mức vật tư','Compared with material norms','Konpare ak nòm materyèl'],['Mã trạm chưa có trong danh sách trạm','Site codes missing from the site list','Kòd sit ki pa nan lis sit yo'],['Nạp file, kiểm tra, cài đặt','Load files, check, settings','Chaje fichye, verifye, paramèt'],
/* thanh lọc */
['Kỳ trước','Previous','Anvan'],['Kỳ này','Current','Kounye a'],['Tất cả chi nhánh','All branches','Tout branch'],['(không so sánh)','(no comparison)','(pa konpare)'],['chưa có','none yet','poko genyen'],
['Tìm trạm, mã hàng, DC, nhân viên…','Search site, item, DC, staff…','Chèche sit, atik, DC, anplwaye…'],['Xuất Excel','Export Excel','Ekspòte Excel'],['Gốc','Local','Lokal'],
['Đồng bộ ngay','Sync now','Senkronize kounye a'],['Admin: đang đăng nhập','Admin: signed in','Admin: konekte'],
['Đang kết nối…','Connecting…','Ap konekte…'],['Đã nối Google Sheet','Connected to Google Sheet','Konekte ak Google Sheet'],['Đã lưu Google Sheet','Saved to Google Sheet','Anrejistre nan Google Sheet'],['Mất kết nối Google Sheet','Google Sheet disconnected','Koneksyon Google Sheet koupe'],
['Bản offline · lưu trên máy','Offline · saved on this device','Offline · anrejistre sou aparèy sa'],['Dữ liệu chỉ trên máy này','Data only on this device','Done sèlman sou aparèy sa'],['Lần lưu gần nhất','Last saved','Dènye anrejistreman'],['Đã kết nối','Connected','Konekte'],
['Đang chờ đồng bộ','Waiting to sync','Ap tann senkronizasyon'],['mục chờ gửi','items waiting','eleman ap tann'],['mục chưa đồng bộ','items not synced','eleman poko senkronize'],['chưa có link Google Sheet','no Google Sheet link yet','poko gen lyen Google Sheet'],
/* trạng thái, thông báo */
['Đang tải dữ liệu…','Loading data…','Ap chaje done…'],['Đang tính so sánh…','Comparing…','Ap konpare…'],['Đang tính kế hoạch…','Computing plan…','Ap kalkile plan…'],['Đang tính quyết định…','Computing decision…','Ap kalkile desizyon…'],
['Đang tạo file Excel…','Creating Excel file…','Ap kreye fichye Excel…'],['Đang tạo file…','Creating file…','Ap kreye fichye…'],['Đang lưu…','Saving…','Ap anrejistre…'],['Đang đồng bộ…','Syncing…','Ap senkronize…'],['Đang dò mã…','Scanning codes…','Ap chèche kòd…'],['Đang tính…','Computing…','Ap kalkile…'],
['Đang nhận dạng…','Detecting…','Ap idantifye…'],['Đang đọc…','Reading…','Ap li…'],['Đang đọc','Reading','Ap li'],['Chờ','Waiting','Ap tann'],
['Đã đăng nhập admin','Admin signed in','Admin konekte'],['Đã đăng xuất admin','Admin signed out','Admin dekonekte'],['Đã lưu cài đặt','Settings saved','Paramèt anrejistre'],['Đã lưu phân loại','Classification saved','Klasifikasyon anrejistre'],['Đã đồng bộ','Synced','Senkronize'],
['Không kết nối được Google Sheet','Cannot connect to Google Sheet','Pa ka konekte ak Google Sheet'],['Lỗi hiển thị','Display error','Erè afichaj'],['Lỗi khi lưu','Save error','Erè pandan anrejistreman'],['Lỗi khi đọc','Read error','Erè pandan lekti'],['Lỗi xuất Excel','Excel export error','Erè ekspòtasyon Excel'],
['Đăng nhập admin','Admin sign-in','Koneksyon admin'],['Chưa đăng nhập','Not signed in','Pa konekte'],['Đang kiểm tra tài khoản…','Checking your account…','N ap verifye kont ou…'],['Chưa kiểm tra được tài khoản','Could not check your account','Nou pa t ka verifye kont ou'],['Cần có mạng để kiểm tra quyền vào tool. Kiểm tra mạng rồi tải lại trang.','A connection is needed to check your access. Check the network and reload.','Ou bezwen entènèt pou verifye aksè w. Verifye rezo a epi rechaje paj la.'],['Việc này cần tài khoản admin. Đăng nhập admin ở trang chủ AssetHome rồi mở lại tool.','This needs an admin account. Sign in as admin on AssetHome, then reopen the tool.','Sa mande yon kont admin. Konekte kòm admin sou AssetHome, epi relouvri zouti a.'],['Nhật ký sửa dữ liệu','Data change log','Jounal chanjman done'],['Tài khoản','Account','Kont'],['Thao tác','Action','Aksyon'],['Đăng nhập admin để lưu','Sign in as admin to save','Konekte kòm admin pou anrejistre'],['Mật khẩu','Password','Modpas'],['Sai mật khẩu','Wrong password','Move modpas'],['Đăng nhập','Sign in','Konekte'],['Hủy','Cancel','Anile'],['Đóng','Close','Fèmen'],['Lưu','Save','Anrejistre'],
/* tổng quan */
['Chưa có dữ liệu tài sản','No asset data yet','Poko gen done byen'],['Admin vào tab Nạp dữ liệu, kéo thả file Tổng tài sản trạm, Tổng xuất, Thu hồi, Danh sách trạm, Kế hoạch','Admin: open Load data and drop the Station assets, Export, Recovery, Site list and Plan files','Admin: ale nan Chaje done epi depoze fichye Byen sit, Soti, Rekiperasyon, Lis sit ak Plan yo'],
['Cảnh báo','Alert','Alèt'],['trạm tăng ≥','sites up ≥','sit ki monte ≥'],['xem tất cả','see all','wè tout'],['Không có trạm tăng đột biến','No sudden site increase','Pa gen sit ki monte toudenkou'],['USD so với kỳ trước','USD vs previous period','USD konpare ak peryòd anvan'],['ngưỡng','threshold','limit'],
['Chỉ so tồn, chưa đối soát phiếu','Stock comparison only, vouchers not reconciled','Konparezon stòk sèlman, bon yo pa verifye'],['Phiếu xuất phủ','Issue vouchers cover','Bon soti kouvri'],['thu hồi phủ','recoveries cover','rekiperasyon kouvri'],['số ngày từ','of days from','jou depi'],['Còn thiếu','Missing','Manke'],
['Tài sản tại trạm','Station assets','Byen nan sit'],['So với','Vs','Konpare ak'],['Kỳ so sánh','Comparison period','Peryòd konparezon'],['Nạp thêm kỳ trước để so sánh','Load an earlier period to compare','Chaje yon peryòd anvan pou konpare'],
['Xuất ra trạm trong kỳ','Issued to sites in period','Bay sit nan peryòd la'],['Trạm mới / hết tài sản','New / emptied sites','Sit tou nèf / sit vid'],['trạm lệch phiếu','sites with voucher gaps','sit ki gen diferans bon'],['chưa đối soát phiếu','vouchers not reconciled','bon yo pa verifye'],
['Tổng trạm (NAT_TT)','Hub sites (NAT_TT)','Sit santral (NAT_TT)'],['tính riêng, không cộng vào trạm','counted separately','kalkile apa'],['Chất lượng dữ liệu','Data quality','Kalite done'],['mã chưa gán','unassigned codes','kòd ki pa plase'],
['Tài sản tại trạm theo kỳ chốt','Station assets by closing date','Byen sit pa dat fèmti'],['tất cả chi nhánh','all branches','tout branch'],['Cầu nối tồn tài sản','Asset bridge','Pon byen yo'],['Tồn đầu','Opening','Kòmansman'],['Tồn cuối','Closing','Fen'],
['± Chênh lệch','± Difference','± Diferans'],['+ Xuất','+ Issued','+ Soti'],['− Thu hồi','− Recovered','− Rekipere'],['Đủ phiếu xuất và thu hồi trong kỳ','Complete issue and recovery vouchers','Tout bon soti ak rekiperasyon yo la'],['Thiếu phiếu trong kỳ nên phần chênh lệch còn lớn','Missing vouchers, so the difference is still large','Gen bon ki manke, kidonk diferans lan toujou gwo'],
['Cần ít nhất 2 kỳ chốt tài sản','Need at least 2 closing dates','Bezwen omwen 2 dat fèmti'],['Chi nhánh: kỳ trước và kỳ này','Branch: previous vs current','Branch: anvan ak kounye a'],['bấm để xem trạm','click to see sites','klike pou wè sit yo'],
['Kế hoạch theo quyết định','Plans by decision','Plan pa desizyon'],['% theo số lượng từng mã','% by quantity per item','% pa kantite chak atik'],['Top 5 tăng','Top 5 increases','5 pi gwo ogmantasyon'],['Top 5 giảm','Top 5 decreases','5 pi gwo diminisyon'],
['Chưa có file kế hoạch. Nạp ở tab Nạp dữ liệu','No plan file yet. Load it in Load data','Poko gen fichye plan. Chaje l nan Chaje done'],
['Phần tăng giảm không giải thích bằng phiếu','Change not explained by vouchers','Chanjman bon yo pa eksplike'],['đổi đơn giá, điều chuyển giữa trạm, thiếu phiếu…','price changes, transfers between sites, missing vouchers…','chanjman pri, transfè ant sit, bon ki manke…'],
/* trạng thái trạm */
['Trạm mới','New site','Sit tou nèf'],['Hết tài sản','Emptied','Vid'],['Lệch phiếu','Voucher gap','Diferans bon'],['Không đổi','Unchanged','Pa chanje'],['Tổng trạm','Hub site','Sit santral'],['TỔNG TRẠM','HUB SITE','SIT SANTRAL'],['Tuyến','Link','Lyen'],['Khớp','Matched','Matche'],
['Tăng giảm','Change','Chanjman'],['Tăng','Up','Monte'],['Giảm','Down','Desann'],
/* xu hướng, chi nhánh, trạm */
['Tài sản tại trạm qua các kỳ chốt','Station assets over closing dates','Byen sit sou dat fèmti yo'],['Thay đổi kỳ cuối','Last change','Dènye chanjman'],['Tổng (không tính NAT_TT)','Total (excl. NAT_TT)','Total (san NAT_TT)'],['Các kỳ đã nạp','Loaded periods','Peryòd ki chaje'],
['Ngày chốt','Closing date','Dat fèmti'],['Số dòng','Rows','Liy'],['Khóa sổ','Locked','Fèmen'],['Đã khóa','Locked','Fèmen'],
['Xuất và thu hồi theo chi nhánh','Issues and recoveries by branch','Soti ak rekiperasyon pa branch'],['Bảng chi nhánh','Branch table','Tablo branch'],['bấm một dòng để xem trạm','click a row to see sites','klike sou yon liy pou wè sit yo'],
['Số trạm','Sites','Sit'],['Xuất ra trạm','Issued to sites','Bay sit yo'],['Chênh lệch','Difference','Diferans'],['Hết TS','Emptied','Vid'],['Trạng thái','Status','Estati'],['Mọi trạng thái','All statuses','Tout estati'],
['Lọc mã trạm','Filter site code','Filtre kòd sit'],['Chỉ trạm tăng ≥','Only sites up ≥','Sèlman sit ki monte ≥'],['chưa đủ phiếu để đối soát','not enough vouchers to reconcile','pa ase bon pou verifye'],['Dấu * là trạm tool đoán theo mã','* = site guessed from the code','* = sit zouti a devine ak kòd la'],
['Chênh lệch phiếu','Voucher gap','Diferans bon'],['Mã trong file','Code in file','Kòd nan fichye'],['cấu hình','config','konfigirasyon'],['Tài sản qua các kỳ','Assets over periods','Byen sou peryòd yo'],['Từng mã vật tư','By item','Pa atik'],
['Tên hàng','Item name','Non atik'],['SL trước','Prev qty','Kantite anvan'],['SL nay','Current qty','Kantite kounye a'],['Tăng giảm SL','Qty change','Chanjman kantite'],['SL xuất','Issued qty','Kantite soti'],['SL thu hồi','Recovered qty','Kantite rekipere'],['Lệch SL','Qty gap','Diferans kantite'],['Giá trị nay','Current value','Valè kounye a'],
['Phiếu trong kỳ','Vouchers in period','Bon nan peryòd la'],['Không thấy trạm','Site not found','Pa jwenn sit'],['trong kỳ đang xem','in the current period','nan peryòd la'],['Trạm','Site','Sit'],
/* báo cáo kho */
['Báo cáo kho xuất ra trạm','Warehouse issues to sites','Depo ki bay sit yo'],['Số kho có xuất','Warehouses issuing','Depo ki bay'],['Kho xuất nhiều nhất','Top issuing warehouse','Depo ki bay plis'],['Số trạm nhận hàng','Sites receiving','Sit ki resevwa'],
['Xếp hạng kho','Warehouse ranking','Klasman depo'],['bấm để xem trạm, DC','click to see sites, DC','klike pou wè sit, DC'],['Chi nhánh kho ×','Warehouse branch ×','Branch depo ×'],['màu càng đậm xuất càng nhiều','darker = more issued','pi fonse = plis soti'],
['Kho của','Warehouse of','Depo'],['Tất cả kho','All warehouses','Tout depo'],['Kho công ty','Company warehouse','Depo konpayi'],['Giá trị xuất ra trạm','Value issued to sites','Valè bay sit yo'],['Kho chi nhánh','Branch warehouse','Depo branch'],['Theo DC','By DC','Pa DC'],['Theo trạm','By site','Pa sit'],['Số DC','DC count','Kantite DC'],
['Ngày','Day','Jou'],['Tháng','Month','Mwa'],['Năm','Year','Ane'],['ngày','day','jou'],['tháng','month','mwa'],['năm','year','ane'],['Kho','Warehouse','Depo'],
/* theo ngày */
['Chưa có phiếu xuất, thu hồi','No issue or recovery vouchers yet','Poko gen bon soti oswa rekiperasyon'],['Nạp file Tổng xuất và Thu hồi để xem theo ngày','Load Export and Recovery files to see daily data','Chaje fichye Soti ak Rekiperasyon pou wè chak jou'],
['Tăng giảm tài sản trạm theo ngày','Daily station asset change','Chanjman byen sit chak jou'],['tăng = xuất ra trạm, giảm = thu hồi','up = issued to sites, down = recovered','monte = bay sit, desann = rekipere'],['Tổng xuất ra trạm','Total issued to sites','Total bay sit yo'],['Tổng thu hồi','Total recovered','Total rekipere'],
['Ròng','Net','Nèt'],['Ngày xuất nhiều nhất','Peak issue day','Jou ki bay plis'],['Xuất (tăng)','Issued (up)','Soti (monte)'],['Thu hồi (giảm)','Recovered (down)','Rekipere (desann)'],['Lũy kế ròng','Cumulative net','Total nèt akimile'],['Từng ngày','Each day','Chak jou'],['Lũy kế','Cumulative','Akimile'],
['10 lần xuất lớn nhất (trạm × ngày)','10 largest issues (site × day)','10 pi gwo soti (sit × jou)'],
/* nhân viên */
['Nhân viên giữ tài sản trạm','Staff holding site assets','Anplwaye ki kenbe byen sit'],['Giữ từ 50 trạm','Holding 50+ sites','Kenbe 50 sit oswa plis'],['Người giữ nhiều nhất','Largest holder','Moun ki kenbe plis'],['Top nhân viên theo giá trị','Top staff by value','Pi gwo anplwaye pa valè'],
['Không tính tổng trạm NAT_TT','Exclude hub sites NAT_TT','San sit santral NAT_TT'],['Top nhân viên theo số trạm','Top staff by site count','Pi gwo anplwaye pa kantite sit'],['Danh sách nhân viên','Staff list','Lis anplwaye'],['CN chính','Main branch','Branch prensipal'],['Số trạm thay đổi','Site count change','Chanjman kantite sit'],
['Giá trị đang giữ','Value held','Valè li kenbe'],['Các trạm đang giữ','Sites held','Sit li kenbe'],['Không ghi người quản lý','No manager recorded','Pa gen manadjè'],
/* quyết định, kế hoạch */
['Chưa có số quyết định nào','No decision numbers yet','Poko gen nimewo desizyon'],['Số DC được đọc tự động từ cột Interpretation','DC numbers are read from the Interpretation column','Nimewo DC yo li nan kolòn Interpretation'],
['Gõ số quyết định hoặc mã phòng, ví dụ 392823 hoặc AP-DAO','Type a decision number or department, e.g. 392823 or AP-DAO','Tape nimewo desizyon oswa depatman, egzanp 392823 oswa AP-DAO'],['Tất cả quyết định','All decisions','Tout desizyon'],['số · bấm để xem tiến độ','numbers · click to see progress','nimewo · klike pou wè pwogrè'],
['Số quyết định','Decision no.','Nimewo desizyon'],['Phòng','Dept','Depatman'],['Số trạm xuất','Sites issued','Sit ki resevwa'],['Số trạm thu','Sites recovered','Sit rekipere'],['Từ ngày','From','Depi'],['Đến ngày','To','Jiska'],['Có kế hoạch','Has plan','Gen plan'],
['có kế hoạch','has plan','gen plan'],['chưa có phiếu','no vouchers yet','poko gen bon'],['Tải kế hoạch đã cập nhật số xuất','Download plan updated with issued qty','Telechaje plan ak kantite ki soti'],['Tải kế hoạch đã cập nhật','Download updated plan','Telechaje plan ajou'],['Xuất Excel quyết định','Export decision to Excel','Ekspòte desizyon an Excel'],['Danh sách DC','DC list','Lis DC'],
['Xuất ra trạm','Issued to sites','Bay sit yo'],['Thu hồi','Recovery','Rekiperasyon'],['Tổng quyết định','Decision total','Total desizyon'],['Trạm kế hoạch','Planned sites','Sit nan plan'],['Đủ','Complete','Konplè'],['Thiếu','Partial','Pa konplè'],['Chưa xuất','Not issued','Poko soti'],['Chưa thu','Not recovered','Poko rekipere'],
['Từng mặt hàng','By item','Pa atik'],['Từng chi nhánh','By branch','Pa branch'],['bấm để lọc trạm','click to filter sites','klike pou filtre sit'],['Từng trạm','By site','Pa sit'],['không tính','not counted','pa konte'],['Xuất thừa','Over-issued','Soti an plis'],['Thu hồi thừa','Over-recovered','Rekipere an plis'],
['Mã tủ','Cabinet','Kabinè'],['Có xuất thừa','Over-issued','Soti an plis'],['Có thu hồi thừa','Over-recovered','Rekipere an plis'],['ngoài kế hoạch','outside the plan','andeyò plan an'],['không có trong kế hoạch','not in the plan','pa nan plan an'],
['Trạm xuất theo QĐ nhưng ngoài kế hoạch','Sites issued under the decision but outside the plan','Sit ki resevwa pa desizyon an men andeyò plan an'],
['Đã xuất','Issued','Soti'],['Đã thu','Recovered','Rekipere'],['mọi phiếu','all vouchers','tout bon'],['có mã trạm/tủ và mã hàng trùng kế hoạch','with site/cabinet and item codes matching the plan','ki gen kòd sit/kabinè ak kòd atik ki matche ak plan an'],['không cần ghi số QĐ','no decision number needed','pa bezwen nimewo desizyon'],
['% = trung bình % các mã. Mỗi trạm, mỗi mã tối đa 100%','% = average % of items. Max 100% per site and item','% = mwayèn % atik yo. Maksimòm 100% pou chak sit ak atik'],['vượt kế hoạch bôi đỏ, không cộng thêm','above plan shown in red, not added','plis pase plan an an wouj, pa ajoute'],
['Theo chi nhánh','By branch','Pa branch'],['Theo mã hàng','By item','Pa atik'],['Số mã hàng','Item count','Kantite atik'],['Số ngày có phiếu','Days with vouchers','Jou ki gen bon'],['Giá trị','Value','Valè'],
['Quyết định này chưa có file kế hoạch nên chỉ hiện số thực tế. Nạp file kế hoạch để có % hoàn thành.','No plan file for this decision, actual figures only. Load a plan file to get % completion.','Desizyon sa pa gen plan, se chif reyèl sèlman. Chaje yon plan pou jwenn % fini.'],
['Kế hoạch chưa có hàng recall nên không tính %. Đây là số đã thu hồi thực tế.','The plan has no recall items, so no %. These are actual recoveries.','Plan an pa gen atik recall, kidonk pa gen %. Sa se rekiperasyon reyèl.'],
['Chưa có phiếu thu hồi','No recovery vouchers yet','Poko gen bon rekiperasyon'],['Chưa có phiếu xuất','No issue vouchers yet','Poko gen bon soti'],['theo quyết định này','for this decision','pou desizyon sa'],
['Chưa có file kế hoạch','No plan file yet','Poko gen fichye plan'],['Cách tool tính','How it is calculated','Kijan li kalkile'],['dòng phiếu khớp','matching voucher lines','liy bon ki matche'],['Đổi số QĐ','Change decision no.','Chanje nimewo desizyon'],['Sửa kế hoạch','Edit plan','Modifye plan'],['Xem chi tiết','View details','Wè detay'],
['Chưa có phiếu xuất nào trùng mã trạm + mã hàng của kế hoạch','No issue vouchers match the plan site + item codes','Pa gen bon soti ki matche ak kòd sit + atik plan an'],['Kiểm tra ngày bắt đầu tính','Check the start date','Verifye dat kòmansman an'],
['Danh sách kế hoạch','Plan list','Lis plan'],['Số mã','Items','Atik'],['Dòng phiếu khớp','Matching lines','Liy ki matche'],['% xuất','% issued','% soti'],['% thu hồi','% recovered','% rekipere'],['Ngoài KH','Outside plan','Andeyò plan'],['Ngày nạp','Loaded on','Dat chajman'],['File','File','Fichye'],
['không có kế hoạch recall','no recall plan','pa gen plan recall'],['trạm ngoài KH','sites outside plan','sit andeyò plan'],['Đổi số quyết định cho kế hoạch','Change the plan decision number','Chanje nimewo desizyon plan an'],['Số QĐ hiện tại','Current decision no.','Nimewo aktyèl'],['Số QĐ đúng','Correct decision no.','Bon nimewo desizyon'],
['Tính phiếu xuất/thu hồi từ ngày','Count vouchers from date','Konte bon depi dat'],['để trống = mọi ngày','blank = all dates','vid = tout dat'],['Loại','Type','Kalite'],['Tính %','Count in %','Konte nan %'],['Xuất','Issue','Soti'],['Phân loại mã hàng','Item classification','Klasifikasyon atik'],
['Đã đổi sang','Changed to','Chanje an'],['Nhập số quyết định','Enter a decision number','Antre yon nimewo desizyon'],
/* thừa tài sản, mã chưa gán */
['Chưa có file định mức','No norm file yet','Poko gen fichye nòm'],['Nạp file định mức','Load norm file','Chaje fichye nòm'],['Trạm vượt định mức','Sites above norm','Sit ki depase nòm'],['Giá trị thừa','Excess value','Valè an plis'],['Số dòng định mức','Norm rows','Liy nòm'],
['Mã hàng thừa nhiều nhất','Most excess items','Atik ki depase plis'],['Thực tế','Actual','Reyèl'],['Định mức','Norm','Nòm'],['Thừa','Excess','An plis'],['Mã hàng','Item code','Kòd atik'],['Chi tiết','Details','Detay'],['Không có trạm vượt định mức','No site above norm','Pa gen sit ki depase nòm'],
['Cách bổ sung','How to add','Kijan pou ajoute'],['Tải file bổ sung (.xlsx)','Download fill-in file (.xlsx)','Telechaje fichye pou ranpli (.xlsx)'],['Nạp file đã điền','Upload filled file','Chaje fichye ranpli a'],['Đoán được trạm','Site guessed','Sit devine'],['Giá trị liên quan','Related value','Valè ki konsène'],
['Trạm đoán','Guessed site','Sit devine'],['CN gợi ý','Suggested branch','Branch sijere'],['chưa rõ','unknown','enkoni'],['Xuất hiện ở','Seen in','Parèt nan'],['Danh sách','List','Lis'],['tool đoán theo ký tự đầu','guessed from the prefix','devine ak premye lèt yo'],
/* nạp dữ liệu */
['Nạp file','Load files','Chaje fichye'],['thả nhiều file một lúc, tool tự nhận dạng và kiểm tra','drop several files at once; the tool detects and checks them','depoze plizyè fichye; zouti a idantifye epi verifye yo'],['Kéo thả file vào đây hoặc bấm để chọn','Drop files here or click to choose','Depoze fichye isit oswa klike pou chwazi'],
['Lưu vào dữ liệu','Save to data','Anrejistre nan done'],['Xóa danh sách','Clear list','Efase lis'],['Dữ liệu đã có','Existing data','Done ki la deja'],['Kỳ chốt tài sản','Closing dates','Dat fèmti'],['Phiếu xuất','Issue vouchers','Bon soti'],['Phiếu thu hồi','Recovery vouchers','Bon rekiperasyon'],
['Danh sách trạm','Site list','Lis sit'],['trạm chuẩn','standard sites','sit estanda'],['dòng Mau_Tram_Tu','Mau_Tram_Tu rows','liy Mau_Tram_Tu'],['mã bổ sung','added codes','kòd ajoute'],['Khóa sổ kỳ chốt','Lock closing dates','Fèmen dat fèmti'],['Cài đặt','Settings','Paramèt'],['chỉ admin sửa được','admin only','admin sèlman'],
['Tỷ giá','Exchange rate','To chanj'],['gốc / 1 USD','local / 1 USD','lokal / 1 USD'],['Ngưỡng cảnh báo trạm tăng','Site increase alert threshold','Limit alèt ogmantasyon sit'],['Mã không tính % kế hoạch','Items excluded from plan %','Atik ki pa nan % plan an'],['chỉ báo đỏ','red only','wouj sèlman'],
['cách nhau dấu phẩy','comma separated','separe ak vigil'],['Mã tương đương','Equivalent codes','Kòd ekivalan'],['mỗi nhóm một dòng, các mã cách nhau dấu phẩy','one group per line, codes comma separated','yon gwoup pa liy, kòd separe ak vigil'],['Email nhận cảnh báo hàng tuần','Weekly alert emails','Imèl pou alèt chak semèn'],
['Link Apps Script (/exec) của máy này','Apps Script link (/exec) for this device','Lyen Apps Script (/exec) aparèy sa'],['Lưu cài đặt','Save settings','Anrejistre paramèt'],['Tải toàn bộ dữ liệu (.json)','Download all data (.json)','Telechaje tout done (.json)'],['Mở file dữ liệu','Open data file','Louvri fichye done'],
['Nhật ký nạp','Import log','Jounal chajman'],['Thời gian','Time','Lè'],['Kết quả','Result','Rezilta'],['Ghi chú','Note','Nòt'],['Đạt','OK','OK'],['Lỗi','Error','Erè'],['Đã lưu','Saved','Anrejistre'],['Bỏ','Remove','Retire'],
['Tổng tài sản trạm','Station assets file','Fichye byen sit'],['Tổng xuất','Export summary','Rezime soti'],['Thu hồi (Import)','Recovery (Import)','Rekiperasyon (Import)'],['Bổ sung mã chưa gán','Unassigned code fill-in','Ranpli kòd ki pa plase'],['Không nhận ra','Not recognized','Pa rekonèt'],
['Số quyết định (DC) của kế hoạch – không bắt buộc','Plan decision number (DC) – optional','Nimewo desizyon (DC) plan an – pa obligatwa'],['Gợi ý theo số trạm trùng','Suggestions by matching sites','Sijesyon pa sit ki matche'],['Tổng KH','Plan total','Total plan'],['Không có dữ liệu','No data','Pa gen done'],['không có','none','pa genyen'],
['Không có','None','Pa genyen'],['Đang hiện','Showing','Ap montre'],['dòng','rows','liy'],['xem thêm','show more','wè plis'],
/* kiểm tra file */
['Ngày chốt:','Closing date:','Dat fèmti:'],['dòng · tổng giá trị','rows · total value','liy · valè total'],['Tại trạm:','At sites:','Nan sit:'],['trong đó tổng trạm NAT_TT','incl. hub sites NAT_TT','ladan l sit santral NAT_TT'],['Bỏ qua','Skipped','Sote'],['dòng đã thanh lý','liquidated rows','liy ki likide'],
['dòng không có mã trạm','rows without site code','liy san kòd sit'],['hàng trong kho, cấp nhân viên','stock in warehouse, issued to staff','stòk nan depo, bay anplwaye'],['Có người quản lý:','Managers:','Manadjè:'],['Không có cột MANAGER_NAME: tab Nhân viên sẽ trống','No MANAGER_NAME column: Staff tab will be empty','Pa gen kolòn MANAGER_NAME: onglè Anplwaye ap vid'],
['mã trạm chưa có trong danh sách','site codes not in the list','kòd sit ki pa nan lis la'],['Xem tab Mã chưa gán','See Unassigned codes','Gade Kòd ki pa plase'],['lấy theo ngày nhỏ/lớn nhất','from earliest/latest date','dapre premye/dènye dat'],['dòng không đọc được ngày (bỏ qua)','rows with unreadable dates (skipped)','liy ki gen dat pa li (sote)'],
['Bỏ chuyển kho, mất tài sản, xuất nội bộ, bảo hành','Excluded transfers, losses, internal issues, warranty','Retire transfè, pèt, soti entèn, garanti'],['Thu hồi từ trạm','Recovered from sites','Rekipere nan sit'],['không có mã trạm','no site code','san kòd sit'],
['Đọc được số quyết định (DC) cho','Decision number (DC) found for','Nimewo desizyon (DC) jwenn pou'],['giá trị (không tính tổng trạm)','of value (excl. hub sites)','valè (san sit santral)'],['kho chưa nhận ra chi nhánh','warehouses without a branch','depo san branch'],
['mới có đến ngày','only up to day','sèlman jiska jou'],['nạp file đủ tháng sau sẽ thay phần trùng ngày','a full-month file later replaces the overlapping days','yon fichye mwa konplè ap ranplase jou ki double yo'],
['tủ/trạm có kế hoạch','cabinets/sites planned','kabinè/sit nan plan'],['mã xuất','issue items','atik soti'],['mã thu hồi','recovery items','atik rekiperasyon'],['cột có chữ','columns containing','kolòn ki gen mo'],['mã tủ không có trong danh sách trạm','cabinet codes not in site list','kòd kabinè ki pa nan lis sit'],
['trạm','sites','sit'],['mã tủ 2G/3G/4G/5G','2G/3G/4G/5G cabinet codes','kòd kabinè 2G/3G/4G/5G'],['trạm lặp dòng (giữ dòng sau)','duplicate site rows (last kept)','sit ki double (dènye a kenbe)'],['trạm có chi nhánh lạ','sites with unknown branch','sit ki gen branch enkoni'],
['dòng mã tủ → trạm → chi nhánh','cabinet → site → branch rows','liy kabinè → sit → branch'],['mã tủ dính dấu cách/dấu chấm/dấu phẩy','cabinet codes with stray spaces/dots/commas','kòd kabinè ki gen espas/pwen/vigil'],['Tự sửa','Auto-fixed','Korije otomatik'],['mã tủ bị gán 2 chi nhánh','cabinets assigned to 2 branches','kabinè ki gen 2 branch'],
['mã hợp lệ sẽ được thêm vào danh sách trạm','valid codes will be added to the site list','kòd valab ap ajoute nan lis sit la'],['mã chưa điền chi nhánh (bỏ qua)','codes without branch (skipped)','kòd san branch (sote)'],['dòng định mức','norm rows','liy nòm'],
/* xuất excel */
['BÁO CÁO TĂNG GIẢM TÀI SẢN TRẠM – NATCOM','NATCOM STATION ASSET CHANGE REPORT','RAPÒ CHANJMAN BYEN SIT NATCOM'],['Chỉ tiêu','Indicator','Endikatè'],['Tài sản tại trạm kỳ trước','Station assets, previous','Byen sit, anvan'],['Tài sản tại trạm kỳ này','Station assets, current','Byen sit, kounye a'],
['Xuất ra trạm trong kỳ','Issued to sites in period','Bay sit nan peryòd la'],['Thu hồi trong kỳ','Recovered in period','Rekipere nan peryòd la'],['Chênh lệch chưa giải thích','Unexplained difference','Diferans san esplikasyon'],['Đối soát phiếu','Voucher reconciliation','Verifikasyon bon'],['Đủ phiếu','Complete','Konplè'],['Chưa đủ phiếu','Incomplete','Pa konplè'],
['Trạm hết tài sản','Emptied sites','Sit vid'],['Trạm tăng ≥','Sites up ≥','Sit ki monte ≥'],['Kho xuất ra trạm','Warehouse issues to sites','Depo ki bay sit'],['Mã trạm/tủ trong phiếu','Site/cabinet code in voucher','Kòd sit/kabinè nan bon'],['Còn thiếu','Missing','Manke'],
['Kỳ','Period','Peryòd'],['Đơn vị','Unit','Inite'],['Tổng','Total','Total'],['TỔNG','TOTAL','TOTAL'],['Nguồn','Source','Sous'],['SL','Qty','Kant.'],['KH','Plan','Plan'],['CN','Br.','Br.'],['Có','Yes','Wi'],
['Không tìm thấy','Not found','Pa jwenn'],['chưa xuất','not issued','poko soti'],['xuất','issue','soti'],['thu hồi','recovery','rekiperasyon'],['tăng','up','monte'],['giảm','down','desann'],['Mã','Code','Kòd'],['Ngày nạp','Loaded on','Dat chajman']
];
let TRX=null,TRM=null;
function buildTr(){TRX=null;TRM=null;TRW=null;if(S.lang==='vi')return;const i=S.lang==='en'?1:2;TRM=new Map();TRW=new Map();const ks=[];
 for(const r of I18N){if(!r[i])continue;const k=r[0].toLowerCase();if(TRM.has(k))continue;TRM.set(k,r[i]);if(/\s/.test(r[0].trim()))ks.push(r[0]);else TRW.set(k,r[i])}
 ks.sort((a,b)=>b.length-a.length);TRX=new RegExp('(?<![\\p{L}\\p{N}_])('+ks.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\p{N}_])','giu')}
let TRW=null;const TR_ATTR=['placeholder','title','data-tip','aria-label'];const VIRX=/[áạảãầấậẩẫăằắặẳẵẹẻẽềếệểễìíịỉĩóọỏõồốộổỗơờớợởỡúụủũưừứựửữỳýỵỷỹđ]/i;
const trCase=(m,t)=>{if(m.length>1&&m===m.toUpperCase()&&m!==m.toLowerCase())return t.toUpperCase();const f=m[0];if(f===f.toUpperCase()&&f!==f.toLowerCase())return t[0].toUpperCase()+t.slice(1);return t.length>1&&t[1]===t[1].toLowerCase()?t[0].toLowerCase()+t.slice(1):t};
/* dịch: cụm nhiều từ thay trong câu; từ đơn chỉ khi cả ô đúng bằng từ đó; còn sót tiếng Việt thì giữ nguyên câu gốc (không trộn 2 thứ tiếng) */
const VIR2=/[áạảãầấậẩẫăằắặẳẵẹẻẽềếệểễìíịỉĩóọỏõồốộổỗơờớợởỡúụủũưừứựửữỳýỵỷỹđâêôà]/i;
function trS(s){if(!TRX||s==null||typeof s!=='string')return s;
 if(!/[^\x00-\x7F]/.test(s)){const tm=s.trim(),k=tm.toLowerCase(),w=TRM.get(k);return w&&tm?s.replace(tm,trCase(tm,w)):s}
 const bi=s.match(/^([^|]*?)\s*\|\s*([^|]+)$/);if(bi&&!VIR2.test(bi[2]))return bi[2].trim();
 const tm=s.trim(),w=TRW.get(tm.toLowerCase());if(w)return s.replace(tm,trCase(tm,w));
 const P=[],put=t=>'\u0001'+(P.push(t)-1)+'\u0002';
 let v=s.replace(TRX,m=>{const t=TRM.get(m.toLowerCase());return t?put(trCase(m,t)):m});
 if(VIR2.test(v))v=v.replace(/(?<![\p{L}\p{N}_])[\p{L}]+(?![\p{L}\p{N}_])/gu,x=>{const t=TRW.get(x.toLowerCase());return t?put(trCase(x,t)):x});
 if(VIR2.test(v)||!P.length)return s;
 return v.replace(/\u0001(\d+)\u0002/g,(_,i)=>P[+i])}
function trDom(root){if(!TRX||!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&!n.parentElement.closest('script,style,textarea,.nt')?1:2});const L=[];let n;while((n=w.nextNode()))L.push(n);
 for(const t of L){const v=trS(t.nodeValue);if(v!==t.nodeValue)t.nodeValue=v}
 const els=root.querySelectorAll?[root,...root.querySelectorAll('[placeholder],[title],[data-tip],[aria-label]')]:[];
 for(const e of els)for(const a of TR_ATTR){const v=e.getAttribute&&e.getAttribute(a);if(v){const x=trS(v);if(x!==v)e.setAttribute(a,x)}}}
const TRMO=new MutationObserver(ms=>{if(!TRX)return;for(const m of ms)for(const n of m.addedNodes){if(n.nodeType===3){const v=trS(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}else if(n.nodeType===1)trDom(n)}});

'use strict';
/* ===== Tài sản trạm Natcom ===== */
const VER='1.0.0';
const DEFAULT_API="https://script.google.com/macros/s/AKfycbygcV5MsBdwX3gwoRN9csLZ09_Q9j0rlKtH4oIli6yl9FtmUZGQXuaGeF7mGQF6rWtV/exec";                 // link Apps Script /exec, điền khi đóng gói
const BRS=['ART','CEN','NOR','NOT','OUE01','OUE02','OUE03','SUD'];
const CFG0={rate:131,thr:5000,excl:['005812'],eq:[['300121','272583','040043','026329'],['300068','301524','268637']],emails:''};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{if(typeof v==='number')return isFinite(v)?v:0;const n=parseFloat(String(v??'').replace(/,/g,'').trim());return isFinite(n)?n:0};
const p2=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const vnd=s=>s?s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4):'';
const vnm=s=>s?s.slice(5,7)+'/'+s.slice(0,4):'';
function pdate(v){if(v==null||v==='')return'';if(v instanceof Date)return isNaN(v)?'':ymd(v);
 if(typeof v==='number'){if(v>20000&&v<80000)return new Date(Math.round((Math.floor(v)-25569)*864e5)).toISOString().slice(0,10);return''}
 const s=String(v).trim();let m=/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/.exec(s);if(m)return m[1]+'-'+p2(m[2])+'-'+p2(m[3]);
 m=/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})/.exec(s);if(m)return m[3]+'-'+p2(m[2])+'-'+p2(m[1]);return''}
const addDay=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00:00Z')-new Date(a+'T12:00:00Z'))/864e5);
const mc=v=>{const s=String(v??'').trim();if(!s)return'';return /^\d+(\.0+)?$/.test(s)?String(Math.round(Number(s))).padStart(6,'0'):s.toUpperCase()};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),tick=()=>new Promise(r=>setTimeout(r,0));
const ld=t=>{const e=$('#ld');if(t){e.textContent=trS(t);e.classList.add('on')}else e.classList.remove('on')};
function toast(t,ms=2600){ld(t);clearTimeout(toast.h);toast.h=setTimeout(()=>ld(''),ms)}
/* ----- định dạng tiền ----- */
const S={cfg:{...CFG0},unit:'USD',A:'',B:'',br:'',tab:'dash',admin:false,user:null,lang:'vi'};
try{S.unit=localStorage.getItem('tts_unit')||'USD';S.lang=localStorage.getItem('tts_lang')||'en'}catch(e){}
const rt=()=>S.unit==='USD'&&S.cfg.rate>0?S.cfg.rate:1;
const nf0=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:0}),nf1=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:1}),nf2=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:2});
const F=v=>{const x=v/rt();return Math.abs(x)<10&&x!==0?nf2.format(x):nf0.format(x)};
const Q=v=>nf2.format(Math.round(v*100)/100);
function C(v){const x=v/rt(),a=Math.abs(x),vi=S.lang==='vi';return a>=1e9?nf2.format(x/1e9)+(vi?' tỷ':' B'):a>=1e6?nf2.format(x/1e6)+(vi?' tr':' M'):a>=1e3?nf1.format(x/1e3)+(vi?' N':' K'):nf0.format(x)}
const sg=(v,f=C)=>`<span class="${v>0.5?'up':v<-0.5?'dn':'mu'}">${v>0.5?'+':''}${f(v)}</span>`;
const pct=(a,b)=>b?((a-b)/Math.abs(b)*100):null;
const P=v=>v==null?'':(v>0?'+':'')+nf1.format(v)+'%';
const uName=()=>S.unit==='USD'?'USD':'gốc';
/* ----- nén ----- */
function b64e(buf){const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}
function b64d(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
async function gz(str){if(!window.CompressionStream)return'J'+str;const st=new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'));return'G'+b64e(await new Response(st).arrayBuffer())}
async function ungz(v){if(!v)return null;if(v[0]==='J')return v.slice(1);const st=new Blob([b64d(v.slice(1))]).stream().pipeThrough(new DecompressionStream('gzip'));return new Response(st).text()}
/* ----- bộ nhớ máy (IndexedDB) ----- */
const IDB={db:null,async open(){if(this.db)return this.db;this.db=await new Promise((ok,no)=>{try{const r=indexedDB.open('tts_natcom',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch(e){ok(null)}});return this.db},
 async op(m,k,v){const db=await this.open();if(!db)return m==='get'?(this.mem||{})[k]:void((this.mem=this.mem||{})[k]=v);return new Promise(ok=>{const t=db.transaction('kv',m==='get'?'readonly':'readwrite').objectStore('kv');const r=m==='get'?t.get(k):m==='del'?t.delete(k):t.put(v,k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)})},
 get(k){return this.op('get',k)},set(k,v){return this.op('set',k,v)},del(k){return this.op('del',k)},
 async keys(){const db=await this.open();if(!db)return Object.keys(this.mem||{});return new Promise(ok=>{const r=db.transaction('kv').objectStore('kv').getAllKeys();r.onsuccess=()=>ok(r.result);r.onerror=()=>ok([])})}};
/* ----- quyền vào: chỉ bằng tài khoản AssetHome; máy chủ quyết định, trang chỉ làm theo ----- */
let LOCKED=false;
const phienDL=()=>{try{const s=JSON.parse(localStorage.getItem('qlts_session')||sessionStorage.getItem('qlts_session')||'null');return s&&s.token?s:null}catch(e){return null}};
const phien=()=>{const s=phienDL();return s?s.token:''};
const KHOA_ADMIN=['serial','online','wa','alerts'];
const lsG=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsS=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
async function xoaMay(){for(const k of await IDB.keys())await IDB.del(k);['tts_keys','tts_owner','tts_ok','tts_bc','tts_api'].forEach(k=>lsS(k,null));try{sessionStorage.removeItem('tts_pw')}catch(e){}}
/* đăng xuất, hết phiên hoặc bị thu quyền: xóa số liệu trên máy và trên màn hình */
async function khoaTool(){if(LOCKED)return;LOCKED=true;S.admin=false;S.user=null;
 D.idx=IDX0();D.snaps={};D.mov={};D.plans={};D.master=null;D.gk=null;D.names={};
 const xoaMan=()=>{$$('main .pg').forEach(p=>{p.innerHTML=''});for(const q of['#menu','#drb','#mdb','#gsug','#fA','#fB','#fBr','#svs']){const e=$(q);if(e)e.innerHTML=''}try{closeDr();closeMd()}catch(e){}ld('');const t=$('#svt');if(t)t.textContent=trS('Chưa đăng nhập')};
 xoaMan();if(window.QLTS)QLTS.need();else location.href='/assethome/';await xoaMay();xoaMan();setTimeout(xoaMan,800)}
/* máy chủ báo người đang dùng là ai, có phải admin không */
async function vaiTro(me){S.user=me||null;S.admin=!!(me&&me.admin);if(me){lsS('tts_owner',me.user);lsS('tts_ok',String(Date.now()))}
 if(!S.admin)for(const k of await IDB.keys()){const l=await IDB.get(k);if(KHOA_ADMIN.includes(k)||(l&&l.d))await IDB.del(k)}
 const b=$('#admBtn');if(b)b.textContent=me?(me.name||me.user)+(S.admin?' · Admin':''):'AssetHome'}
addEventListener('storage',e=>{if((e.key==='qlts_session'||e.key===null)&&!phien())khoaTool()});
/* ----- lưu trữ: Google Sheet (Apps Script) + bộ nhớ máy ----- */
const ST={mode:'local',api:'',remote:{},online:false,pending:0,last:'',err:'',
 async init(){this.api=DEFAULT_API;
  if(window.google&&google.script&&google.script.run)this.mode='gas';else if(this.api)this.mode='api';
  /* không chờ mạng: hiện dữ liệu trên máy trước, kiểm tra bản mới ở nền */
  this.online=null;this.checked=false;this.ready=this.refresh().finally(()=>{this.checked=true})},
 rpc(req){if(this.mode==='gas')return new Promise((ok,no)=>google.script.run.withSuccessHandler(s=>ok(JSON.parse(s))).withFailureHandler(no).api(JSON.stringify(req)));
  return fetch(this.api,{method:'POST',body:JSON.stringify({...req,tk:phien()})}).then(r=>r.json()).then(r=>{if(r&&r.login)khoaTool();return r})},
 async refresh(){if(this.mode==='local'){this.online=false;return}
  try{const r=await this.rpc({op:'list'});if(r.ok){this.remote=r.keys||{};await vaiTro(r.me);try{localStorage.setItem('tts_keys',JSON.stringify(Object.keys(this.remote)))}catch(e){}this.online=true;this.err=''}else throw Error(r.err)}catch(e){this.online=false;this.err=String(e.message||e)}
  await this.flush()},
 /* gọi trùng cùng lúc thì dùng chung một lượt tải */
 fly:new Map(),get(k){if(this.fly.has(k))return this.fly.get(k);const p=this.get0(k).finally(()=>this.fly.delete(k));this.fly.set(k,p);return p},
 /* danh sách mục lần trước, để không gọi mạng cho mục vốn không có */
 known(){try{return JSON.parse(localStorage.getItem('tts_keys')||'null')}catch(e){return null}},
 async grab(k){const r=await this.rpc({op:'get',key:k});if(!r.ok||!r.v)return null;await IDB.set(k,{v:r.v,u:r.u,b:r.u});return JSON.parse(await ungz(r.v))},
 /* có bản mới hơn trên Google Sheet so với bản đang hiện? */
 async stale(){if(!this.online)return false;for(const k of await IDB.keys()){const l=await IDB.get(k),m=this.remote[k];if(l&&m&&(l.u<m.u||(l.d&&!S.admin)))return true}return false},
 async get0(k){const loc=await IDB.get(k);
  if(!this.checked&&this.mode!=='local'){if(loc)return JSON.parse(await ungz(loc.v));const ks=this.known();if(ks&&!ks.includes(k))return null;try{return await this.grab(k)}catch(e){await this.ready}}
  const rem=this.remote[k];
  /* lấy bản trên Google Sheet nếu mới hơn; bản sửa trên máy chưa gửi chỉ được giữ khi đang là admin */
  if(this.online&&rem&&(!loc||loc.u<rem.u||(loc.d&&!S.admin))){try{const x=await this.grab(k);if(x!=null)return x}catch(e){this.err=String(e)}}
  return loc?JSON.parse(await ungz(loc.v)):null},
 /* chỉ admin được lưu; thành viên chỉ xem */
 async set(k,obj){if(this.mode!=='local'){await this.ready;if(!S.admin)return}const v=await gz(JSON.stringify(obj)),u=Date.now(),old=await IDB.get(k);
  /* b = phiên bản Google Sheet mà bản sửa này dựa trên, để không ghi đè dữ liệu mới hơn của người khác */
  const b=old?(old.b??(old.d?0:old.u)):0;await IDB.set(k,{v,u,d:1,b});
  if(this.mode!=='local'){await this.ready;await this.push(k)}svUpd()},
 async push(k){const loc=await IDB.get(k);if(!loc||!loc.d)return true;
  /* bản trên Google Sheet mới hơn bản sửa trên máy: bỏ bản trên máy, không ghi đè */
  const rem=this.remote[k];if(rem&&rem.u>(loc.b||0)){await IDB.del(k);this.conflict=(this.conflict||0)+1;return true}
  if(!S.admin)return false;
  let r;try{r=await this.rpc({op:'set',key:k,v:loc.v})}catch(e){this.err=String(e.message||e);this.online=false;return false}
  if(!r.ok){this.err=r.err||'lỗi';return false}
  try{await IDB.set(k,{v:loc.v,u:r.u||loc.u,b:r.u||loc.u});this.remote[k]={u:r.u||loc.u};this.online=true;this.last=new Date().toLocaleTimeString('vi-VN');return true}
  catch(e){this.err=String(e.message||e);return false}},
 async flush(){if(this.mode==='local')return;let n=0;for(const k of await IDB.keys()){const l=await IDB.get(k);if(l&&l.d){if(!(await this.push(k)))n++}}this.pending=n;svUpd()},
 async del(k){await IDB.del(k);if(this.mode!=='local'){try{await this.rpc({op:'del',key:k})}catch(e){}}}};
async function svUpd(){let n=0;for(const k of await IDB.keys()){const l=await IDB.get(k);if(l&&l.d)n++}ST.pending=n;
 const d=$('#svd'),t=$('#svt'),s=$('#svs');
 if(ST.mode==='local'){d.className='dot wa';t.textContent='Bản offline · lưu trên máy';s.textContent=n?n+' mục chưa đồng bộ (chưa có link Google Sheet)':'Dữ liệu chỉ trên máy này'}
 else if(ST.online&&(!n||!S.admin)){d.className='dot ok';t.textContent='Đã nối Google Sheet';s.textContent=ST.last?'Lần lưu gần nhất '+ST.last:'Đã kết nối'}
 else if(ST.online===null){d.className='dot wa';t.textContent='Đang kiểm tra bản mới…';s.textContent='Đang hiện số liệu lưu trên máy'}
 else{d.className='dot '+(ST.online?'wa':'er');t.textContent=ST.online?'Đang chờ đồng bộ':'Mất kết nối Google Sheet';s.textContent=(n?n+' mục chờ gửi. ':'')+(ST.err?ST.err.slice(0,80):'')}}
/* ----- tra mã tủ → trạm → chi nhánh ----- */
const NB=b=>{b=String(b??'').trim().toUpperCase();return({OUE1:'OUE01',OUE2:'OUE02',OUE3:'OUE03',NATCOM:'NATCOM','':''})[b]??b};
const TT='TỔNG TRẠM',RT='Tuyến ';
const KP=['OUE','ART','NOR','NET','NOT','SUD','GRA','CEN','NIP','SET'],P2={NO:'NOT',SU:'SUD',NR:'NOR',NE:'NET',GR:'GRA',OU:'OUE',NI:'NIP',AR:'ART',CE:'CEN',SE:'SET',O:'OUE'};
const cl=c=>String(c??'').trim().toUpperCase().replace(/\s+/g,' ').replace(/[.,; ]+$/,'');
let R={cab:new Map(),site:new Map(),cfg:new Map(),fix:new Map(),pf:new Map(),memo:new Map(),gks:new Set(),ver:0};
let GKROWS=null;
function buildR(M){R={cab:new Map(),site:new Map(),cfg:new Map(),fix:new Map(),pf:new Map(),memo:new Map(),gks:new Set(),ver:(R.ver||0)+1};M=M||{};
 for(const[s,c,b]of M.mau||[]){const bb=NB(b);R.cab.set(cl(c),[s,bb]);if(!R.site.has(s))R.site.set(s,bb)}
 for(const[s,b,cabs,cfg]of M.ds||[]){const bb=NB(b);R.site.set(s,bb);R.cab.set(s,[s,bb]);if(cfg)R.cfg.set(s,cfg);for(const c of cabs||[])R.cab.set(cl(c),[s,bb])}
 for(const[raw,s,b]of M.fix||[]){const bb=NB(b);R.fix.set(cl(raw),[s,bb]);if(!R.site.has(s))R.site.set(s,bb)}
 /* bổ sung từ file giao khoán (cột A/B/E mã trạm, cột F chi nhánh): chỉ dùng cho mã chưa có ở trên */
 for(const r of GKROWS||[]){const b=NB(r[6]);if(!BRS.includes(b))continue;const s=r[0]||r[1];if(!/^[A-Z]{2,4}\d{3,4}$/.test(s)||/STOCK/i.test(s))continue;if(!R.site.has(s)){R.site.set(s,b);R.gks.add(s)}for(const c of[r[0],r[1],r[2]])if(c&&!R.cab.has(c)&&!R.fix.has(c)&&!(R.site.has(c)&&c!==s))R.cab.set(c,[s,R.site.get(s)])}
 for(const[s,b]of R.site){if(!b||b==='NATCOM')continue;const p=(/^[A-Z]+/.exec(s)||[''])[0],d=R.pf.get(p)||{};d[b]=(d[b]||0)+1;R.pf.set(p,d)}}
function toSite(t){const m=/^\d?([A-Z]{1,4}?)(\d{2,4})[BR]?$/.exec(t);if(!m)return null;let p=m[1];if(!KP.includes(p))p=P2[p];return p?p+m[2]:null}
const toks=c=>(c.match(/NAT_TT\d+/g)||[]).concat(c.replace(/NAT_TT\d+/g,' ').split(/[\s\-\/,;_()]+/).filter(Boolean));
function predBr(s){const p=(/^[A-Z]+/.exec(s)||[''])[0],d=R.pf.get(p);if(!d)return'';let b='',n=0,t=0;for(const k in d){t+=d[k];if(d[k]>n){n=d[k];b=k}}return n/t>=.9?b:''}
/* trả về {s:trạm, b:chi nhánh, k:'ok'|'tt'|'route'|'guess'|'unk'} ; gb = chi nhánh gợi ý từ file (nhóm, kho, đơn vị nhận) */
function res(raw,gb){const key=raw+'|'+(gb||'');let o=R.memo.get(key);if(o!==undefined)return o;o=res0(raw,gb||'');R.memo.set(key,o);return o}
function res0(raw,gb){const c=cl(raw);if(!c)return null;
 let h=R.fix.get(c);if(h)return{s:h[0],b:h[1],k:'ok'};
 const nt=[...new Set(c.match(/NAT_TT\d+/g)||[])];if(nt.length===1)return{s:nt[0],b:TT,k:'tt'};
 h=R.cab.get(c);if(h)return{s:h[0],b:h[1],k:'ok'};if(R.site.has(c))return{s:c,b:R.site.get(c),k:'ok'};
 const o=new Map(),sq=[];
 for(const t of toks(c)){let r=R.fix.get(t)||R.cab.get(t)||(R.site.has(t)?[t,R.site.get(t)]:null);const s=toSite(t);if(!r&&s&&R.site.has(s))r=[s,R.site.get(s)];if(r)o.set(r[0],r);const k=r?r[0]:s;if(k&&!sq.includes(k))sq.push(k)}
 if(sq.length>=2&&o.size)return{s:RT+[...sq].sort().join('-'),b:(o.get(sq[0])||[...o.values()][0])[1],k:'route'};
 if(o.size===1){const v=[...o.values()][0];return{s:v[0],b:v[1],k:'ok'}}
 const ps=[];for(const t of toks(c)){const s=/^NAT_TT\d+$/.test(t)?t:toSite(t)||(/^[A-Z]{3}\d{3,4}$/.test(t)?t:null);if(s&&!ps.includes(s))ps.push(s)}
 if(ps.length)return{s:(ps.length>1?RT+ps.slice().sort().join('-'):ps[0])+'*',b:predBr(ps[0])||gb||'?',k:'guess'};
 return{s:c,b:gb||'?',k:'unk'}}
/* kho → chi nhánh */
function whBr(n){const s=String(n||'').toLowerCase().replace(/_/g,' ');if(!s)return'';
 if(/dumez|madeline|natcom company|head office|company'|kcs|stocks?\.?\s*noc|\bnoc\b|liquidat|thanh l/.test(s))return'CTY';
 if(/nord ouest|\bnot\b|^not[_ ']/.test(s))return'NOT';
 if(/ouest ?1\b|oue0?1\b|ouest1/.test(s))return'OUE01';if(/ouest ?2\b|oue0?2\b|ouest2/.test(s))return'OUE02';if(/ouest ?3\b|oue0?3\b|ouest3/.test(s))return'OUE03';
 if(/artibonite|\bart\b|^art[_ ']/.test(s))return'ART';if(/centre|\bcen\b|^cen[_ ']/.test(s))return'CEN';if(/\bsud\b|^sud[_ ']/.test(s))return'SUD';if(/\bnord\b|\bnor\b|^nor[_ ']/.test(s))return'NOR';
 if(/natcom/.test(s))return'CTY';return'?'}
const grpBr=g=>{const m=/(OUE0?[123]|ART|CEN|NORD?|NOT|SUD)\b/i.exec(String(g||'').replace(/_/g,' '));if(!m)return'';const x=m[1].toUpperCase();return x==='NORD'?'NOR':NB(x.replace(/^OUE([123])$/,'OUE0$1'))};
/* số quyết định (DC) và PO */
const DCR=/\b(20\d{2})_(\d{5,7})\b(?:\s*[\/ ]\s*([A-Z]{2,3}-[A-Z0-9_]+))?/i,POR=/\b(?:PO\d?|contract no:?|DC)\s*[:\-–]?\s*(\d{2,6}\/20\d{2}\/[A-Z0-9\-\/]+)/i;
function dcOf(...t){const s=t.filter(Boolean).join(' ');let m=DCR.exec(s);if(m)return[m[1]+'_'+m[2],(m[3]||'').toUpperCase()];m=POR.exec(s);if(m)return['PO '+m[1].toUpperCase(),''];return['','']}
/* mã tương đương: mã → nhóm */
let EQ=new Map();function buildEQ(){EQ=new Map();for(const g of S.cfg.eq||[])for(const c of g)EQ.set(mc(c),g.map(mc))}
const eqc=c=>EQ.get(c)||[c];

/* tên kho gọn */
function whShort(n){const s=String(n||'').trim();const m=/madeline/i.test(s)?'Madeline '+(/rotational/i.test(s)?'luân chuyển':/new/i.test(s)?'mới':''):/dumez/i.test(s)?'Kho Dumez':'';if(m)return m;
 const p=s.split(/[\\\/]/).map(x=>x.trim()).filter(Boolean);let t=p.length>1?p[p.length-1]:s;t=t.replace(/^Kho\s+/i,'Kho ').replace(/^Stocks?\.?\s*/i,'');return t.length>34?t.slice(0,33)+'…':t}
/* tên hàng theo ngôn ngữ: file gốc dạng 'tiếng Việt | English' */
function nmL(c){const n=String((D.names&&D.names[c]||[''])[0]||'');if(S.lang==='vi')return n;const p=n.split('|');return(p.length>1?p.slice(1).join('|'):p[0]).trim()}

/* ===== Dữ liệu ===== */
const D={idx:{snaps:[],cov:{x:[],w:[]},months:{x:[],w:[]},locks:[],plans:[],dcs:{},log:[],upd:0},master:null,snaps:{},mov:{},plans:{},norm:null,names:{},gk:null,gkmap:{}};
const IDX0=()=>({snaps:[],cov:{x:[],w:[]},months:{x:[],w:[]},locks:[],plans:[],dcs:{},log:[],upd:0});
async function loadSnap(d){if(!d)return null;if(!D.snaps[d])D.snaps[d]=await ST.get('snap:'+d);return D.snaps[d]}
async function loadMov(t,ym){const k=t+':'+ym;if(!(k in D.mov))D.mov[k]=await ST.get('mov:'+k);return D.mov[k]}
async function loadPlan(dc){if(!(dc in D.plans)){const p=await ST.get('plan:'+dc);if(p&&!p.dv2&&p.items){for(const it of p.items)if(it.dir==='x'&&/remove|thu h[ồo]i|tháo/i.test(it.n||''))it.dir='w';p.dv2=1}D.plans[dc]=p}return D.plans[dc]}
const monthsBetween=(a,b)=>{const o=[];let y=+a.slice(0,4),m=+a.slice(5,7);const ey=+b.slice(0,4),em=+b.slice(5,7);while(y<ey||(y===ey&&m<=em)){o.push(y+'-'+p2(m));if(++m>12){m=1;y++}}return o};
/* dòng phiếu trong khoảng (a,b] */
async function movIn(t,a,b){const out=[];if(!b)return out;const ms=D.idx.months[t].filter(m=>(!a||m>=a.slice(0,7))&&m<=b.slice(0,7));
 const docs=await Promise.all(ms.map(m=>loadMov(t,m)));for(const doc of docs){if(!doc)continue;for(const l of doc.l)if((!a||l[0]>a)&&l[0]<=b)out.push(l)}return out}
/* tỷ lệ ngày có phiếu trong (a,b] */
function coverage(t,a,b){if(!a||!b||b<=a)return{p:0,miss:[]};const n=dayDiff(a,b);let c=0;const miss=[];let ms=null;
 for(let i=1;i<=n;i++){const d=addDay(a,i);const ok=D.idx.cov[t].some(r=>d>=r[0]&&d<=r[1]);if(ok){c++;if(ms){miss.push([ms,addDay(d,-1)]);ms=null}}else if(!ms)ms=d}
 if(ms)miss.push([ms,b]);return{p:c/n,miss}}
/* ===== Đọc file ===== */
async function readWB(f){return XLSX.read(await f.arrayBuffer(),{type:'array',cellDates:false,dense:true,cellStyles:false,cellHTML:false})}
const rows=ws=>XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:''});
const lc=v=>String(v??'').replace(/\s+/g,' ').trim().toLowerCase();
function hdrAt(rs,must,lim=25){for(let i=0;i<Math.min(lim,rs.length);i++){const h=rs[i].map(lc);if(must.every(m=>h.includes(m)))return i}return -1}
function objRows(rs,hi){const h=rs[hi].map(lc);return rs.slice(hi+1).map(r=>{const o={};h.forEach((k,j)=>{if(k&&!(k in o))o[k]=r[j]});return o})}
const CODE_CELL=/^\s*\d{5,6}(\s*[\n,;\/]+\s*\d{5,6})*\s*$/;
async function detect(f){const n=f.name.toLowerCase();
 if(n.endsWith('.csv')){const head=lc(await f.slice(0,4000).text());if(head.includes('cat_mer_code')&&head.includes('count'))return{t:'asset'};
  if(head.includes('cabinet code')&&head.includes('site'))return{t:'mau'};return{t:'?',why:'CSV không có cột CAT_MER_CODE/COUNT hoặc site/cabinet code'}}
 if(!/\.(xlsx|xlsm|xls|xlsb)$/.test(n))return{t:'?',why:'Không phải file Excel/CSV'};
 const wb=await readWB(f);
 for(const sn of wb.SheetNames){const rs=rows(wb.Sheets[sn]);
  if(hdrAt(rs,['me name','sn'])>=0)return{t:'onz',rs};
  if(hdrAt(rs,['device','chassis_serial'])>=0)return{t:'onj',rs};
  if(hdrAt(rs,['station code','staff name'])>=0)return{t:'gk',wb,sn,rs};
  if(rs.slice(0,5).some(r=>{const h=r.map(lc).join('|');return h.includes('xác nhận')&&h.includes('mã trạm')}))return{t:'kk',wb};
  if(hdrAt(rs,['warehouse code','product name','code'])>=0&&hdrAt(rs,['amount'])<0)return{t:'tk',rs};
  if(hdrAt(rs,['stock out','equipment code'])>=0)return{t:'x',wb,sn,rs};
  if(hdrAt(rs,['ware house','product name','code','amount'])>=0)return{t:'x',wb,sn,rs};
  if(hdrAt(rs,['import warehouse','equipment code','quantity real import'])>=0)return{t:'w',wb,sn,rs};
  if(hdrAt(rs,['stock import','equipment code'])>=0)return{t:'w',wb,sn,rs};
  if(/ma_chua_gan/i.test(sn)||hdrAt(rs,['mã trong file'])>=0)return{t:'sup',wb,sn:wb.SheetNames.find(s=>/ma_chua_gan/i.test(s))||sn};
  if(rs.slice(0,8).some(r=>r.some(c=>/định mức|dinh muc|\bnorm\b/i.test(String(c)))))return{t:'norm',wb,sn,rs};
  if(hdrAt(rs,['site','cabinet code','branch'])>=0)return{t:'mau',wb,sn,rs};
  if(hdrAt(rs,['site','branch'])>=0&&rs.slice(0,6).some(r=>r.some(c=>/^(2g|3g|4g|radio config)$/i.test(String(c).trim()))))return{t:'ds',wb,sn,rs}}
 for(const sn of wb.SheetNames){const rs=rows(wb.Sheets[sn]);for(let i=0;i<Math.min(12,rs.length);i++){if(rs[i].filter(c=>CODE_CELL.test(String(c))).length>=3)return{t:'plan',wb}}}
 /* danh sách serial (cột A) – chuyển sang tab Tra serial */
 {const rs=rows(wb.Sheets[wb.SheetNames[0]]);const a=rs.map(r=>String(r[0]??'').trim()).filter(Boolean);
  if(a.length&&!/serial|s\/n|^sn$/i.test(a[0])){const m=tkGuess(wb,mhKnown(D.snaps[S.B]));if(m&&m.k!==.5)return{t:'mh',wb}}
  if(a.length&&(/serial|s\/n|^sn$/i.test(a[0])||(a.length>=3&&a.slice(0,30).every(x=>/^[A-Z0-9._\-\/]{5,40}$/i.test(x))))&&rs.slice(0,5).every(r=>r.filter(c=>String(c).trim()).length<=3))return{t:'ser',list:/serial|s\/n|^sn$/i.test(a[0])?a.slice(1):a}}
 return{t:'?',why:'Không nhận ra loại file (không thấy tiêu đề cột quen thuộc)'}}
const LBL={asset:'Tổng tài sản trạm',x:'Tổng xuất',w:'Thu hồi (Import)',ds:'Danh sách trạm',mau:'Mau_Tram_Tu',sup:'Bổ sung mã chưa gán',plan:'Kế hoạch',norm:'Định mức',kk:'Kiểm kê trạm',onz:'Serial online ZTE',onj:'Serial online Juniper',gk:'Giao khoán trạm',ser:'Danh sách serial',mh:'Danh sách mã hàng',tk:'Báo cáo tồn kho','?':'Không nhận ra'};
const ORDER={ds:1,mau:2,sup:3,norm:4,gk:4.5,kk:4.7,onz:4.8,onj:4.8,asset:5,x:6,w:7,plan:8,ser:8.5,mh:8.6,tk:8.7,'?':9};
/* --- danh sách trạm --- */
function parseDS(rs){const hi=hdrAt(rs,['site','branch']);const h0=rs[hi].map(lc),h1=(rs[hi+1]||[]).map(lc);const col=k=>{let i=h0.indexOf(k);if(i<0)i=h1.indexOf(k);return i};
 const cs=col('site'),cb=col('branch'),cp=col('position'),cg=['2g','3g','4g','5g'].map(col).filter(i=>i>=0),cc=col('radio config');
 const out=[],seen=new Map(),bad=[],dup=[];
 for(const r of rs.slice(hi+1)){const s=cl(r[cs]);if(!s||/^(site|2g)$/i.test(s))continue;const b=NB(r[cb]);
  const cabs=new Set();for(const i of cg){const v=cl(r[i]);if(v&&v!=='0')cabs.add(v)}if(cp>=0){const v=cl(r[cp]);if(v&&v!=='0')cabs.add(v)}if(cs+1!==cb&&cs+1!==cp){const v=cl(r[cs+1]);if(v&&/^[A-Z]{2,4}\d{3,5}$/.test(v))cabs.add(v)}
  if(!BRS.includes(b)&&b!=='NATCOM')bad.push(s+' ('+r[cb]+')');if(seen.has(s))dup.push(s);seen.set(s,b);out.push([s,b,[...cabs],cc>=0?String(r[cc]||''):''])}
 const L=[],lvl=bad.length?'warn':'ok';const by={};out.forEach(r=>by[r[1]]=(by[r[1]]||0)+1);
 L.push(['ok',`${out.length.toLocaleString('vi-VN')} trạm · `+Object.entries(by).map(([k,v])=>k+' '+v).join(', ')]);
 L.push(['ok',`${out.reduce((a,r)=>a+r[2].length,0).toLocaleString('vi-VN')} mã tủ 2G/3G/4G/5G`]);
 if(dup.length)L.push(['warn',`${dup.length} trạm lặp dòng (giữ dòng sau): ${[...new Set(dup)].slice(0,8).join(', ')}`]);
 if(bad.length)L.push(['warn',`${bad.length} trạm có chi nhánh lạ: ${bad.slice(0,8).join(', ')}`]);
 return{data:out,lvl,L}}
/* --- Mau_Tram_Tu --- */
function parseMau(rs){const hi=hdrAt(rs,['site','cabinet code','branch']);const h=rs[hi].map(lc),cs=h.indexOf('site'),cc=h.indexOf('cabinet code'),cb=h.indexOf('branch');
 const out=[];let dirty=0;const cab=new Map(),conf=new Set();
 for(const r of rs.slice(hi+1)){const s=cl(r[cs]),raw=String(r[cc]??''),c=cl(raw);if(!s||!c)continue;if(raw!==raw.trim()||/[.,;]\s*$/.test(raw.trim()))dirty++;const b=NB(r[cb]);
  if(cab.has(c)&&cab.get(c)!==b)conf.add(c);cab.set(c,b);out.push([s,c,b])}
 const L=[['ok',`${out.length.toLocaleString('vi-VN')} dòng mã tủ → trạm → chi nhánh`]];
 if(dirty)L.push(['ok',`Tự sửa ${dirty} mã tủ dính dấu cách/dấu chấm/dấu phẩy`]);
 if(conf.size)L.push(['warn',`${conf.size} mã tủ bị gán 2 chi nhánh: ${[...conf].slice(0,8).join(', ')}`]);
 L.push(['ok','Dùng bổ sung: mã nào đã có trong Danh sách trạm thì lấy theo Danh sách trạm']);
 return{data:out,lvl:conf.size?'warn':'ok',L}}
/* --- bổ sung mã chưa gán --- */
function parseSup(wb,sn){const rs=rows(wb.Sheets[sn]);const hi=hdrAt(rs,['mã trong file']);if(hi<0)return{lvl:'err',L:[['err','Không thấy cột "Mã trong file"']]};
 const h=rs[hi].map(lc),ci=h.indexOf('mã trong file'),cs=h.findIndex(x=>x.startsWith('trạm')),cb=h.findIndex(x=>x.startsWith('chi nhánh (anh')),cg=h.findIndex(x=>x.startsWith('chi nhánh gợi'));
 const ok=[],L=[],errs=[];let skip=0;
 rs.slice(hi+1).forEach((r,i)=>{const raw=cl(r[ci]);if(!raw)return;const b=NB(r[cb]||'');if(!b){skip++;return}
  if(!BRS.includes(b)&&b!=='NATCOM'){errs.push(`Dòng ${hi+i+2}: ${raw} – chi nhánh "${r[cb]}" không hợp lệ`);return}
  let s=cl(r[cs]||'').replace(/\*$/,'');if(!s)s=raw;ok.push([raw,s,b])});
 L.push([ok.length?'ok':'warn',`${ok.length} mã hợp lệ sẽ được thêm vào danh sách trạm`]);if(skip)L.push(['warn',`${skip} mã chưa điền chi nhánh (bỏ qua)`]);
 errs.slice(0,15).forEach(e=>L.push(['err',e]));if(errs.length>15)L.push(['err',`… và ${errs.length-15} lỗi khác`]);
 return{data:ok,lvl:errs.length?(ok.length?'warn':'err'):ok.length?'ok':'warn',L,errs}}
/* --- định mức --- */
function parseNorm(rs){let hi=-1;for(let i=0;i<10&&i<rs.length;i++){const h=rs[i].map(lc);if(h.some(x=>/định mức|dinh muc|norm/.test(x))&&h.some(x=>/mã hàng|ma hang|code/.test(x))){hi=i;break}}
 if(hi<0)return{lvl:'err',L:[['err','Cần các cột: Loại trạm (hoặc Mã trạm), Mã hàng, Định mức']]};
 const h=rs[hi].map(lc),cq=h.findIndex(x=>/định mức|dinh muc|norm/.test(x)),cc=h.findIndex(x=>/mã hàng|ma hang|code/.test(x)),ct=h.findIndex(x=>/loại|loai|type|config|cấu hình/.test(x)),cs=h.findIndex(x=>/mã trạm|ma tram|site|trạm/.test(x)&&!/loại/.test(x)),cn=h.findIndex(x=>/tên hàng|ten hang|name/.test(x));
 const out=[];for(const r of rs.slice(hi+1)){const c=mc(r[cc]),q=num(r[cq]);if(!c||!q)continue;const key=cs>=0&&String(r[cs]).trim()?'S:'+cl(r[cs]):'T:'+String(ct>=0?r[ct]:'*').trim().toUpperCase().replace(/\s+/g,'');out.push([key,c,q,cn>=0?String(r[cn]||''):''])}
 return{data:out,lvl:out.length?'ok':'err',L:[[out.length?'ok':'err',`${out.length} dòng định mức`]]}}
/* --- tổng tài sản trạm (CSV rất lớn, đọc theo luồng) --- */
function csvSplit(s){const o=[];let cur='',q=false;for(let i=0;i<s.length;i++){const ch=s[i];if(q){if(ch==='"'){if(s[i+1]==='"'){cur+='"';i++}else q=false}else cur+=ch}else if(ch==='"')q=true;else if(ch===','){o.push(cur);cur=''}else cur+=ch}o.push(cur);return o}
async function streamCsv(f,onRow,prog){const rd=f.stream().getReader(),dec=new TextDecoder('windows-1252');let rest='',pend='',h=null,n=0,t0=Date.now(),got=0;
 const line=s=>{if(s.endsWith('\r'))s=s.slice(0,-1);if(pend){s=pend+'\n'+s;pend=''}if((s.split('"').length-1)%2){pend=s;return}if(!h){h=csvSplit(s.replace(/^﻿|^ï»¿/,'')).map(x=>x.trim().toLowerCase());return}if(!s)return;const a=csvSplit(s),o={};for(let j=0;j<h.length;j++)o[h[j]]=a[j];onRow(o);n++};
 for(;;){const{done,value}=await rd.read();if(value)got+=value.length;const ch=rest+(done?dec.decode():dec.decode(value,{stream:true})),ps=ch.split('\n');rest=done?'':ps.pop();for(const s of ps)line(s);if(done){if(rest)line(rest);break}
  if(Date.now()-t0>700){t0=Date.now();prog&&prog(got/f.size,n);await tick()}}return h}
async function parseAsset(f,prog){const A=new Map(),M=new Map(),G={},names={};const SR=[],SRi=new Map(),SC=[],SCi=new Map(),SW=[],SWi=new Map(),SL=[];const ix=(arr,mp,v)=>{let i=mp.get(v);if(i==null){i=arr.length;arr.push(v);mp.set(v,i)}return i};let n=0,liq=0,nost=0,st=0,t=0,tv=0,d='',nmgr=0,dates=new Map();
 const onRow=r=>{n++;const q=num(r['count']),v=q*num(r['unit_price']);tv+=v;const ds=r['insert_date'];if(ds&&dates.size<5)dates.set(ds,(dates.get(ds)||0)+1);
  const liqd=/liquidat|thanh l/i.test(String(r['status_name']||''));{const sn=String(r['serial_number']||'').trim();if(sn){const raw0=String(r['cabinet_code']||r['station_code']||r['node_code']||'').trim(),c0=mc(r['cat_mer_code'])||String(r['cat_mer_code']||'');SL.push(sn+'\t'+ix(SR,SRi,raw0)+'\t'+ix(SC,SCi,c0)+'\t'+ix(SW,SWi,String(r['warehouse_code']||'').trim())+'\t'+String(r['manager_name']||'').trim()+(liqd?'\tL':''));if(!names[c0])names[c0]=[String(r['cat_mer_name']||''),String(r['unit_name']||'')]}}
  if(liqd){liq++;return}
  const raw=String(r['cabinet_code']||r['station_code']||r['node_code']||'').trim();if(!raw){nost++;return}const c=mc(r['cat_mer_code']);if(!c||!q)return;st++;t+=v;
  const k=raw+'\t'+c,o=A.get(k);if(o){o[2]+=q;o[3]+=v}else A.set(k,[raw,c,q,v]);
  if(!(raw in G)){const g=grpBr(r['group_code'])||grpBr(r['group_name']);G[raw]=g}
  const mg=String(r['manager_name']||'').trim();if(mg)nmgr++;const mk=mg+'\t'+raw;M.set(mk,(M.get(mk)||0)+v);
  if(!names[c])names[c]=[String(r['cat_mer_name']||''),String(r['unit_name']||'')]};
 const h=await streamCsv(f,onRow,prog);
 if(!h||!h.includes('count'))return{lvl:'err',L:[['err','File không có cột COUNT/CAT_MER_CODE']]};
 const dd=[...dates.keys()].map(pdate).filter(Boolean);d=dd[0]||'';
 const a=[...A.values()].map(r=>[r[0],r[1],Math.round(r[2]*1000)/1000,Math.round(r[3]*100)/100]);
 const m=[...M].map(([k,v])=>{const[g,raw]=k.split('\t');return[g,raw,Math.round(v*100)/100]});
 /* kiểm tra */
 const L=[],un=new Map();let unv=0,ttv=0;
 for(const r of a){const z=res(r[0],G[r[0]]);if(!z)continue;if(z.b===TT)ttv+=r[3];if(z.k==='guess'||z.k==='unk'){unv+=r[3];un.set(r[0],(un.get(r[0])||0)+r[3])}}
 let lvl='ok';if(!d){lvl='err';L.push(['err','Không đọc được ngày chốt (cột INSERT_DATE)'])}else L.push(['ok','Ngày chốt: '+vnd(d)]);
 if(D.idx.locks.includes(d)){lvl='err';L.push(['err','Kỳ '+vnd(d)+' đã khóa sổ. Mở khóa ở tab Nạp dữ liệu nếu cần nạp lại.'])}
 L.push(['ok',`${n.toLocaleString('vi-VN')} dòng · tổng giá trị ${C(tv)} ${uName()}`]);
 L.push(['ok',`Tại trạm: ${st.toLocaleString('vi-VN')} dòng · ${C(t)} (trong đó tổng trạm NAT_TT ${C(ttv)})`]);
 L.push(['info',`Bỏ qua ${liq.toLocaleString('vi-VN')} dòng đã thanh lý, ${nost.toLocaleString('vi-VN')} dòng không có mã trạm (hàng trong kho, cấp nhân viên)`]);
 L.push([nmgr?'ok':'warn',nmgr?`Có người quản lý: ${new Set(m.map(x=>x[0]).filter(Boolean)).size} nhân viên`:'Không có cột MANAGER_NAME: tab Nhân viên sẽ trống']);
 if(un.size){if(lvl==='ok')lvl='warn';L.push(['warn',`${un.size} mã trạm chưa có trong danh sách (${C(unv)}, ${nf1.format(unv/t*100)}%). Xem tab Mã chưa gán.`])}
 if(SL.length)L.push(['ok',`${SL.length.toLocaleString('vi-VN')} serial được lưu để tra cứu (tab Tìm kiếm tài sản, chỉ admin)`]);
 return{data:{d,file:f.name,a,m,g:G,n,tot:t},names,lvl,L,ser:SL.length?{d,file:f.name,R:SR,C:SC,W:SW,L:SL.join('\n')}:null}}
/* --- phiếu xuất / thu hồi --- */
const SKIP_X=/transfer|chuyển kho|lost|mất an toàn|internal|nội bộ|debit|báo nợ|customer|khách hàng|warranty|bảo hành/i;
function periodOf(rs){for(const r of rs.slice(0,12))for(const c of r){const m=/from date\s*(\d+)\s*month\s*(\d+)\s*year\s*(\d{4})\s*to date\s*(\d+)\s*month\s*(\d+)\s*year\s*(\d{4})/i.exec(String(c));
 if(m)return[m[3]+'-'+p2(m[2])+'-'+p2(m[1]),m[6]+'-'+p2(m[5])+'-'+p2(m[4])];
  const k=/from\s*:?\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*to\s*:?\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/i.exec(String(c));if(k)return[k[3]+'-'+p2(k[2])+'-'+p2(k[1]),k[6]+'-'+p2(k[5])+'-'+p2(k[4])]}return null}
/* mẫu báo cáo mới của WMS: STOCK OUT SUMMARY REPORT / REPORT GENERAL STOCK IN → đổi tên cột về mẫu cũ */
function movNorm(t,rs){let hi=hdrAt(rs,[t==='x'?'stock out':'stock import','equipment code']);if(hi>=0)return{hi,R0:objRows(rs,hi),fmt:0};
 if(t==='x'){hi=hdrAt(rs,['ware house','product name','code','amount']);if(hi<0)return null;const h=rs[hi].map(lc),h1=(rs[hi+1]||[]).map(lc);
  const M={'ware house':'stock out','date':'date out','product name':'equipment name','code':'equipment code','amount':'cash total','construction':'construction code','address':'group receiver'};
  const iq=h1.indexOf('reality')>=0?h1.indexOf('reality'):h.indexOf('quantity');
  const H=h.map((k,j)=>j===iq?'quantity real export':(M[k]||k));
  return{hi,R0:rs.slice(hi+1).map(r=>{const o={};H.forEach((k,j)=>{if(k&&!(k in o))o[k]=r[j]});return o}),fmt:1}}
 hi=hdrAt(rs,['import warehouse','equipment code','quantity real import']);if(hi<0)return null;
 const H=rs[hi].map(lc).map(k=>k==='import warehouse'?'stock import':k);
 const ia=(typeof IMP!=='undefined'?IMP.items:[]).filter(i=>i.t==='asset'&&i.r&&i.r.data).map(i=>i.r.data).sort((a,b)=>a.d<b.d?1:-1)[0];let sk=Object.keys(D.snaps||{}).filter(k=>D.snaps[k]&&D.snaps[k].a).sort().pop(),sn=sk&&D.snaps[sk];if(ia&&(!sk||ia.d>=sk)){sn=ia;sk=ia.d}const PR=new Map();if(sn)for(const[,c,q,v]of sn.a){const o=PR.get(c)||[0,0];o[0]+=q;o[1]+=v;PR.set(c,o)}
 let miss=0;const R0=rs.slice(hi+1).map(r=>{const o={};H.forEach((k,j)=>{if(k&&!(k in o))o[k]=r[j]});const c=mc(o['equipment code']),p=PR.get(c);
  if(c&&!('cash total' in o&&num(o['cash total']))){if(p&&p[0]>0)o['cash total']=num(o['quantity real import'])*p[1]/p[0];else{o['cash total']=0;miss++}}return o});
 return{hi,R0,fmt:2,pd:sk||'',miss}}
function parseMov(t,rs){const NM=movNorm(t,rs);if(!NM)return{lvl:'err',L:[['err','Không tìm thấy dòng tiêu đề cột']]};const{hi,R0}=NM;
 const K=t==='x'?{wh:'stock out',d:'date out',q:'quantity real export',v:'cash total',st:'construction code',gr:'group receiver',why:'reason',note:'interpretation'}
  :{wh:'stock import',d:'date import',q:'quantity real import',v:'cash total',st:'withdraw from station',gr:'withdraw from unit',why:'reason',note:'interpretation'};
 const tfm=new Map();const per=periodOf(rs),out=new Map(),names={},whs=new Map(),depts={},badD=[],byWhy=new Map();let n=0,tv=0,skipV=0,nostV=0,stV=0,ttV=0,dcV=0,unV=0,dmin='9',dmax='0';const un=new Map();
 for(const r of R0){const c=mc(r['equipment code']);const wh=String(r[K.wh]??'').trim();if(!c||!wh)continue;n++;
  const q=num(r[K.q]),v=num(r[K.v]);tv+=v;const why=String(r[K.why]||'').trim(),note=String(r[K.note]||'');
  const d=pdate(r[K.d]);if(!d){badD.push(n);continue}if(d<dmin)dmin=d;if(d>dmax)dmax=d;
  if(!names[c])names[c]=[String(r['equipment name']||''),String(r['unit']||'')];
  byWhy.set(why.slice(0,70),(byWhy.get(why.slice(0,70))||0)+v);
  {let fw='',tw='',dn='';if(t==='x'&&/transfer|chuyển kho/i.test(why)){fw=wh;tw=String(r['ware house receive']??'').trim();dn=String(r['number stock in']??r['export code']??'').trim()}else if(t==='w'&&!String(r[K.st]??'').trim()){const sp=String(r['supplier name']??'').trim();if(sp&&/stock|kho|dumez|madeline|natcom|_new|rotational/i.test(sp)){fw=sp;tw=wh;dn=String(r['inport note code']??r['export code']??'').trim()}}
   if(fw&&tw){const tdc=(dcOf(String(r[K.note]??'')+' '+String(r['name construction']??'')+' '+why+' '+String(r['address']??''),t==='w'?why:'',String(r['export request']||''))||[])[0]||'';const k=[d,fw,tw,c,dn,tdc].join('\t'),o=tfm.get(k);if(o)o[4]+=q;else tfm.set(k,[d,fw,tw,c,q,dn,tdc])}}
  if(t==='x'&&SKIP_X.test(why)){skipV+=v;continue}
  const raw=String(r[K.st]??'').trim();if(!raw){nostV+=v;continue}
  const gb=grpBr(r[K.gr])||(()=>{const b=whBr(wh);return b==='CTY'||b==='?'?'':b})();
  const[dc,dep]=dcOf(note+(t==='x'?' '+String(r['name construction']??'')+' '+why+' '+String(r['address']??''):''),t==='w'?why:'',String(r['export request']||''));if(dc&&dep)depts[dc]=dep;
  const z=res(raw,gb);stV+=v;if(z&&z.b===TT)ttV+=v;if(dc&&!dc.startsWith('PO'))dcV+=v;if(z&&(z.k==='guess'||z.k==='unk')){unV+=v;un.set(cl(raw),(un.get(cl(raw))||0)+v)}
  whs.set(wh,whBr(wh));
  const k=[d,raw,c,wh,dc,gb].join('\t'),o=out.get(k);if(o){o[3]+=q;o[4]+=v}else out.set(k,[d,raw,c,q,v,wh,dc,gb])}
 const lines=[...out.values()].map(l=>{l[3]=Math.round(l[3]*1000)/1000;l[4]=Math.round(l[4]*100)/100;return l});
 const cov=per||(n?[dmin,dmax]:null);const L=[];let lvl='ok';
 if(!n)return{lvl:'err',L:[['err','Không có dòng dữ liệu nào']]};
 if(NM.fmt===1)L.push(['info','Mẫu báo cáo mới (Stock out summary report): giá trị lấy theo cột Amount; mẫu này không có cột diễn giải nên ít đọc được số quyết định (DC)']);
 if(NM.fmt===2){L.push(['info','Mẫu báo cáo mới (Report general stock in): file không có cột giá trị, tool tính giá trị = số lượng × đơn giá bình quân theo file tài sản'+(NM.pd?' ngày '+vnd(NM.pd):'')]);if(NM.miss){lvl='warn';L.push(['warn',`${NM.miss.toLocaleString('vi-VN')} dòng không có đơn giá trong file tài sản (giá trị tính bằng 0)`])}}
 L.push(['ok',`${n.toLocaleString('vi-VN')} dòng · ${cov?vnd(cov[0])+' → '+vnd(cov[1]):''}${per?'':' (lấy theo ngày nhỏ/lớn nhất)'} · tổng ${C(tv)} ${uName()}`]);
 if(badD.length){lvl='warn';L.push(['warn',`${badD.length} dòng không đọc được ngày (bỏ qua)`])}
 if(t==='x')L.push(['info',`Bỏ chuyển kho, mất tài sản, xuất nội bộ, bảo hành: ${C(skipV)}`]);
 L.push(['ok',`${t==='x'?'Xuất ra trạm':'Thu hồi từ trạm'}: ${C(stV)}${ttV?` (tổng trạm NAT_TT ${C(ttV)})`:''}${nostV?` · không có mã trạm ${C(nostV)}`:''}`]);
 const dcp=stV-ttV>0?dcV/(stV-ttV)*100:0;L.push([dcp>=60?'ok':'warn',`Đọc được số quyết định (DC) cho ${nf1.format(dcp)}% giá trị (không tính tổng trạm)`]);
 if(un.size){lvl='warn';L.push(['warn',`${un.size} mã trạm chưa có trong danh sách (${C(unV)}). Xem tab Mã chưa gán.`])}
 const ukw=[...whs].filter(([,b])=>b==='?').map(([w])=>w);if(ukw.length)L.push(['warn',`${ukw.length} kho chưa nhận ra chi nhánh: ${ukw.slice(0,4).join('; ')}`]);
 if(cov&&cov[1]<monthEnd(cov[1]))L.push(['info',`Tháng ${vnm(cov[1])} mới có đến ngày ${cov[1].slice(8)}: nạp file đủ tháng sau sẽ thay phần trùng ngày`]);
 if(tfm.size)L.push(['info',`Phiếu chuyển kho: ${tfm.size.toLocaleString('vi-VN')} dòng (dùng cho tab Kế hoạch Phase 3)`]);
 return{data:{t,lines,cov,depts,tf:[...tfm.values()]},names,lvl,L}}
const monthEnd=s=>{const d=new Date(Date.UTC(+s.slice(0,4),+s.slice(5,7),0));return d.toISOString().slice(0,10)};
/* --- kế hoạch --- */
function parsePlan(wb){let best=null;
 for(const sn of wb.SheetNames){const rs=rows(wb.Sheets[sn]);
  for(let r=0;r<Math.min(15,rs.length);r++){const cols=[];rs[r].forEach((c,j)=>{if(CODE_CELL.test(String(c)))cols.push(j)});if(cols.length<3)continue;
   /* cột mã tủ: cột có nhiều giá trị khớp danh sách trạm nhất */
   const cnt=new Map();const body=rs.slice(r+1,r+500);
   for(const row of body)row.forEach((c,j)=>{if(cols.includes(j))return;const v=cl(c);if(!v||v.length<4)return;if(R.cab.has(v)||R.site.has(v))cnt.set(j,(cnt.get(j)||0)+1)});
   let cc=-1,cn=0;for(const[j,n]of cnt)if(n>cn||(n===cn&&j>cc)){cc=j;cn=n}
   if(cc<0)continue;const sc=cn*10+cols.length;if(!best||sc>best.sc)best={sc,sn,rs,r,cols,cc,cn}}}
 if(!best)return{lvl:'err',L:[['err','Không tìm thấy dòng mã hàng (≥3 ô mã 6 số) và cột mã tủ khớp danh sách trạm']]};
 const{sn,rs,r,cols,cc}=best;
 const nameOf=j=>{for(let i=r-1;i>=0;i--){const v=String(rs[i][j]??'').trim();if(v&&!/^\d+([.,]\d+)?$/.test(v))return v}return''};
 const items=cols.map(j=>{const n=nameOf(j),codes=String(rs[r][j]).split(/[\n,;\/]+/).map(mc).filter(Boolean);return{j,n,codes,dir:/recall|remove|thu h[ồo]i|tháo/i.test(n)?'w':'x',ex:codes.some(c=>(S.cfg.excl||[]).includes(c))}});
 /* khối cột thu hồi: mã nằm giữa các cột recall/remove cũng là thu hồi; cột thu hồi không ghi mã thì lấy mã của mặt hàng cùng loại (ví dụ Module) */
 {const wj=items.filter(i=>i.dir==='w').map(i=>i.j);if(wj.length>1){const a=Math.min(...wj),b=Math.max(...wj);const t0=n=>lc(n).split(/[^a-z0-9]+/).filter(Boolean)[0]||'';
  for(const it of items)if(it.dir==='x'&&it.j>a&&it.j<b){it.dir='w';it.inb=1}
  for(let j=a+1;j<b;j++){if(items.some(i=>i.j===j))continue;const n=nameOf(j);if(!n||String(rs[r][j]??'').trim())continue;const src=items.find(i=>i.dir==='x'&&t0(i.n)&&t0(i.n)===t0(n));if(src)items.push({j,n,codes:src.codes.slice(),dir:'w',ex:src.ex,inf:src.n})}
  items.sort((x,y)=>x.j-y.j)}}
 const prow=[],miss=[];
 for(const row of rs.slice(r+1)){const cab=cl(row[cc]);if(!cab)continue;const q=items.map(it=>num(row[it.j]));if(!q.some(x=>x))continue;
  if(!(R.cab.has(cab)||R.site.has(cab)))miss.push(cab);prow.push([cab,q])}
 const L=[['ok',`Sheet "${sn}": cột mã tủ ${XLSX.utils.encode_col(cc)}, dòng mã hàng ${r+1}`],
  ['ok',`${prow.length} tủ/trạm có kế hoạch · ${items.filter(i=>i.dir==='x').length} mã xuất, ${items.filter(i=>i.dir==='w').length} mã thu hồi (cột có chữ "recall" hoặc "remove")`]];
 if(items.some(i=>i.inb||i.inf))L.push(['info','Xếp vào thu hồi vì nằm trong khối cột thu hồi: '+items.filter(i=>i.inb||i.inf).map(i=>(i.n||i.codes[0])+(i.inf?' (không ghi mã, lấy mã của '+i.inf+')':'')).join('; ')]);
 if(items.some(i=>i.ex))L.push(['info','Mã không tính % (chỉ báo đỏ): '+items.filter(i=>i.ex).map(i=>i.n||i.codes[0]).join(', ')]);
 if(miss.length)L.push(['warn',`${miss.length} mã tủ không có trong danh sách trạm: ${miss.slice(0,8).join(', ')}`]);
 L.push(['info','Đã xuất = phiếu có mã trạm/tủ + mã hàng trùng kế hoạch. Số QĐ (nếu nhập) dùng để đặt tên và xem trạm xuất ngoài kế hoạch.']);
 return{data:{sheet:sn,items:items.map(({j,...o})=>o),rows:prow},lvl:miss.length?'warn':'ok',L}}

/* ===== Tính toán ===== */
const CMP={key:'',r:null};
const usd=v=>v/(S.cfg.rate||1);
async function prep(){const A=S.A,B=S.B;if(!B)return null;const key=A+'|'+B+'|'+R.ver+'|'+D.idx.upd+'|'+S.cfg.rate;if(CMP.key===key)return CMP.r;
 ld('Đang tính so sánh…');await tick();
 const sb=await loadSnap(B),sa=A?await loadSnap(A):null;if(!sb){ld('');return null}
 const cx=coverage('x',A,B),cw=coverage('w',A,B),full=!!sa&&cx.p>=.999&&cw.p>=.999;
 const X=sa?await movIn('x',A,B):[],W=sa?await movIn('w',A,B):[];
 const st=new Map();
 const g=z=>{let o=st.get(z.s);if(!o){o={s:z.s,b:z.b,k:z.k,pv:0,cv:0,ev:0,wv:0,it:new Map(),raws:new Set()};st.set(z.s,o)}return o};
 const it=(o,c)=>{let x=o.it.get(c);if(!x){x={c,pq:0,pv:0,cq:0,cv:0,eq:0,ev:0,wq:0,wv:0};o.it.set(c,x)}return x};
 for(const[raw,c,q,v]of sb.a){const z=res(raw,sb.g[raw]);if(!z)continue;const o=g(z);o.raws.add(raw);o.cv+=v;const x=it(o,c);x.cq+=q;x.cv+=v}
 if(sa)for(const[raw,c,q,v]of sa.a){const z=res(raw,sa.g[raw]);if(!z)continue;const o=g(z);o.raws.add(raw);o.pv+=v;const x=it(o,c);x.pq+=q;x.pv+=v}
 for(const l of X){const z=res(l[1],l[7]);if(!z)continue;const o=g(z);o.ev+=l[4];const x=it(o,l[2]);x.eq+=l[3];x.ev+=l[4]}
 for(const l of W){const z=res(l[1],l[7]);if(!z)continue;const o=g(z);o.wv+=l[4];const x=it(o,l[2]);x.wq+=l[3];x.wv+=l[4]}
 const rows=[...st.values()];
 for(const o of rows){o.dv=o.cv-o.pv;o.gv=null;
  if(full){let gv=0;for(const x of o.it.values()){const pr=x.cq?x.cv/x.cq:x.pq?x.pv/x.pq:x.eq?x.ev/x.eq:x.wq?x.wv/x.wq:0;x.gq=(x.cq-x.pq)-(x.eq-x.wq);x.gv=x.gq*pr;gv+=x.gv}o.gv=gv}
  o.st=o.b===TT?'Tổng trạm':o.s.startsWith(RT)?'Tuyến':!sa?'':o.pv<=.5&&o.cv>.5?'Trạm mới':o.cv<=.5&&o.pv>.5?'Hết tài sản':o.gv!=null&&Math.abs(usd(o.gv))>=10?'Lệch phiếu':Math.abs(usd(o.dv))<1?'Không đổi':o.dv>0?'Tăng':'Giảm'}
 const br=new Map();for(const o of rows){let b=br.get(o.b);if(!b){b={b:o.b,n:0,pv:0,cv:0,ev:0,wv:0,gv:0,nw:0,gone:0,lech:0};br.set(o.b,b)}
  b.n+=o.cv>.5?1:0;b.pv+=o.pv;b.cv+=o.cv;b.ev+=o.ev;b.wv+=o.wv;b.gv+=o.gv||0;if(o.st==='Trạm mới')b.nw++;if(o.st==='Hết tài sản')b.gone++;if(o.st==='Lệch phiếu')b.lech++}
 const alerts=sa?rows.filter(o=>o.b!==TT&&usd(o.dv)>=S.cfg.thr).sort((a,b)=>b.dv-a.dv):[];
 const r={A,B,sa:!!sa,full,cx,cw,rows,br:[...br.values()],alerts,X,W};CMP.key=key;CMP.r=r;ld('');return r}
const inBr=b=>!S.br||b===S.br;
/* chi nhánh để vẽ: 8 chi nhánh + nhóm khác */
const brOrder=b=>{const i=BRS.indexOf(b);return i<0?(b===TT?20:b==='?'?30:10):i};
/* ===== Quyết định (DC) ===== */
async function dcLines(dc){const m=D.idx.dcs[dc];const X=[],W=[];if(!m)return{X,W};
 for(const t of['x','w']){const ms=D.idx.months[t].filter(x=>x>=m.d0.slice(0,7)&&x<=m.d1.slice(0,7));for(const ym of ms){const doc=await loadMov(t,ym);if(!doc)continue;for(const l of doc.l)if(l[6]===dc)(t==='x'?X:W).push(l)}}
 return{X,W}}
function planProg(plan,L,dir){const N=plan.items.length;const items=plan.items.map((it,i)=>({...it,i,set:new Set(it.codes.flatMap(eqc))})).filter(it=>it.dir===dir);
 const P=new Map();for(const[cab,q]of plan.rows){const z=res(cab);const s=z?z.s:cab,b=z?z.b:'?';let o=P.get(s);if(!o){o={s,b,cab,q:Array(N).fill(0),a:Array(N).fill(0)};P.set(s,o)}q.forEach((v,i)=>o.q[i]+=v)}
 const A=new Map(),Av=new Map();for(const l of L){const z=res(l[1],l[7]);const s=z?z.s:cl(l[1]);let m=A.get(s);if(!m){m=new Map();A.set(s,m)}m.set(l[2],(m.get(l[2])||0)+l[3]);Av.set(s,(Av.get(s)||0)+l[4])}
 const planCodes=new Set(items.flatMap(it=>[...it.set]));
 for(const o of P.values()){const m=A.get(o.s);if(!m)continue;for(const it of items){let a=0;for(const c of it.set)a+=m.get(c)||0;o.a[it.i]=a}}
 for(const it of items){let pq=0,cap=0,over=0,act=0;for(const o of P.values()){const q=o.q[it.i],a=o.a[it.i];pq+=q;act+=a;cap+=Math.min(a,q);over+=Math.max(0,a-q)}Object.assign(it,{pq,cap,over,act,pct:pq?cap/pq*100:null})}
 const cnt=items.filter(it=>!it.ex&&it.pq>0);const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
 const total=avg(cnt.map(it=>it.pct));
 const byB=new Map();for(const o of P.values()){let b=byB.get(o.b);if(!b){b={b:o.b,n:0,q:Array(N).fill(0),c:Array(N).fill(0)};byB.set(o.b,b)}b.n++;for(const it of items){b.q[it.i]+=o.q[it.i];b.c[it.i]+=Math.min(o.a[it.i],o.q[it.i])}}
 const brs=[...byB.values()].map(b=>({b:b.b,n:b.n,pct:avg(cnt.filter(it=>b.q[it.i]>0).map(it=>b.c[it.i]/b.q[it.i]*100))})).sort((a,b)=>(b.pct??-1)-(a.pct??-1));
 const sites=[...P.values()].map(o=>{const c=cnt.filter(it=>o.q[it.i]>0);const p=avg(c.map(it=>Math.min(o.a[it.i],o.q[it.i])/o.q[it.i]*100));const any=items.some(it=>o.a[it.i]>0);
  return{...o,pct:p,over:items.some(it=>o.a[it.i]>o.q[it.i]&&o.q[it.i]>=0&&o.a[it.i]>0&&o.a[it.i]-o.q[it.i]>0),st:p==null?'':p>=99.99?'Đủ':any?'Thiếu':'Chưa '+(dir==='x'?'xuất':'thu')}});
 const outside=[...A.keys()].filter(s=>!P.has(s)).map(s=>({s,v:Av.get(s)||0,b:(res(s)||{}).b||'?'}));
 let otherV=0;const other=new Map();for(const l of L){if(planCodes.has(l[2]))continue;otherV+=l[4];other.set(l[2],(other.get(l[2])||0)+l[4])}
 return{items,total,brs,sites,outside,otherV,other:[...other].sort((a,b)=>b[1]-a[1]).slice(0,10),n:P.size,
  done:sites.filter(s=>s.st==='Đủ').length,part:sites.filter(s=>s.st==='Thiếu').length,none:sites.filter(s=>s.st.startsWith('Chưa')).length}}
/* kế hoạch: dòng phiếu có mã trạm/tủ + mã hàng trùng kế hoạch (không phụ thuộc số QĐ), tính từ ngày plan.from */
async function planLines(plan){const sites=new Set(plan.rows.map(([c])=>{const z=res(c);return z?z.s:cl(c)}));const codes={x:new Set(),w:new Set()};
 for(const it of plan.items)for(const c of it.codes.flatMap(eqc))codes[it.dir].add(c);const from=plan.from||'',out={x:[],w:[]};
 for(const t of['x','w'])for(const ym of D.idx.months[t]){if(from&&ym<from.slice(0,7))continue;/* chỉ tính phiếu SAU ngày quyết định */const doc=await loadMov(t,ym);if(!doc)continue;
  for(const l of doc.l){if(from&&l[0]<=from)continue;if(!codes[t].has(l[2]))continue;const z=res(l[1],l[7]);if(z&&sites.has(z.s))out[t].push(l)}}return{X:out.x,W:out.w}}
async function planCalc(key){const p=await loadPlan(key);if(!p)return null;const{X,W}=await planLines(p);const dk=p.dcn||String(key).split(' · ')[0];const dm=D.idx.dcs[dk],dl=dm&&(dm.xv||dm.wv||dm.xn||dm.wn)?await dcLines(dk):{X:[],W:[]};
 const PX=planProg(p,X,'x'),PW=p.items.some(i=>i.dir==='w')?planProg(p,W,'w'):null;
 const ext=(P,L,t)=>{if(!P)return;if(L.length){const o=planProg(p,L,t);P.outside=o.outside;P.other=o.other;P.otherV=o.otherV}else{P.outside=[];P.other=[];P.otherV=0}};ext(PX,dl.X,'x');ext(PW,dl.W,'w');
 return{p,X,W,DX:dl.X,DW:dl.W,PX,PW}}
function dcActual(L){const byS=new Map(),byB=new Map(),byC=new Map(),byD=new Map();let v=0;
 for(const l of L){const z=res(l[1],l[7])||{s:l[1],b:'?'};v+=l[4];byS.set(z.s,{s:z.s,b:z.b,v:((byS.get(z.s)||{}).v||0)+l[4]});byB.set(z.b,(byB.get(z.b)||0)+l[4]);
  const c=byC.get(l[2])||{c:l[2],q:0,v:0};c.q+=l[3];c.v+=l[4];byC.set(l[2],c);byD.set(l[0],(byD.get(l[0])||0)+l[4])}
 return{v,sites:[...byS.values()].sort((a,b)=>b.v-a.v),brs:[...byB].sort((a,b)=>b[1]-a[1]),items:[...byC.values()].sort((a,b)=>b.v-a.v),days:[...byD].sort()}}
/* chỉ mục DC + tổng hợp, chạy lại sau mỗi lần nạp */
async function rebuildDC(){const dcs={};for(const t of['x','w'])for(const ym of D.idx.months[t]){const doc=await loadMov(t,ym);if(!doc)continue;
 for(const l of doc.l){const dc=l[6];if(!dc)continue;let o=dcs[dc];if(!o){o=dcs[dc]={xv:0,wv:0,xs:{},ws:{},d0:l[0],d1:l[0],dept:''};}o[t+'v']+=l[4];o[t+'s'][l[1]]=1;if(l[0]<o.d0)o.d0=l[0];if(l[0]>o.d1)o.d1=l[0]}}
 const depts={};for(const t of['x','w'])for(const ym of D.idx.months[t]){const doc=D.mov[t+':'+ym];if(doc&&doc.dept)Object.assign(depts,doc.dept)}
 for(const k in dcs){const o=dcs[k];o.xn=Object.keys(o.xs).length;o.wn=Object.keys(o.ws).length;delete o.xs;delete o.ws;o.dept=depts[k]||'';o.xv=Math.round(o.xv);o.wv=Math.round(o.wv)}
 for(const p0 of D.idx.plans){const p=String(p0).split(' · ')[0];if(!dcs[p])dcs[p]={xv:0,wv:0,xn:0,wn:0,d0:'',d1:'',dept:''}}
 D.idx.dcs=dcs}
/* ===== Báo cáo kho ===== */
function whAgg(L,gran){const per=d=>gran==='d'?d:gran==='m'?d.slice(0,7):d.slice(0,4);const wh=new Map(),pb=new Map(),ps=new Set();let tot=0;const sts=new Set();
 for(const l of L){const z=res(l[1],l[7])||{s:l[1],b:'?'};if(!inBr(z.b))continue;const p=per(l[0]);ps.add(p);tot+=l[4];sts.add(z.s);
  const w=wh.get(l[5])||{w:l[5],b:whBr(l[5]),v:0,n:new Set(),p:{}};w.v+=l[4];w.n.add(z.s);w.p[p]=(w.p[p]||0)+l[4];wh.set(l[5],w);
  const wb=whBr(l[5]);const k=wb;const m=pb.get(k)||{};m[p]=(m[p]||0)+l[4];pb.set(k,m)}
 return{tot,ws:[...wh.values()].sort((a,b)=>b.v-a.v),pb,ps:[...ps].sort(),nst:sts.size}}
/* người quản lý từng trạm: Map trạm → [[tên, giá trị],…] (nhiều nhất trước) */
const MGRC={k:'',m:null};
function stMgr(sn){if(!sn)return new Map();const k=sn.d+'|'+R.ver;if(MGRC.k===k)return MGRC.m;const m=new Map();
 for(const[g,raw,v]of sn.m||[]){if(!g)continue;const z=res(raw,sn.g[raw]);if(!z)continue;let o=m.get(z.s);if(!o){o=new Map();m.set(z.s,o)}o.set(g,(o.get(g)||0)+v)}
 const out=new Map();for(const[s,o]of m)out.set(s,[...o].sort((a,b)=>b[1]-a[1]));MGRC.k=k;MGRC.m=out;return out}
const mgr1=(M,s)=>{const a=M.get(s);return a&&a.length?a[0][0]+(a.length>1?' +'+(a.length-1):''):''};
const noAcc=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toUpperCase();
/* ===== Nhân viên ===== */
function empAgg(sn,exTT){const M=new Map();if(!sn)return M;for(const[g,raw,v]of sn.m||[]){const z=res(raw,sn.g[raw]);if(!z)continue;if(exTT&&z.b===TT)continue;if(!inBr(z.b))continue;
 const name=g||'(Không ghi người quản lý)';let o=M.get(name);if(!o){o={g:name,v:0,s:new Map(),b:{}};M.set(name,o)}o.v+=v;o.s.set(z.s,(o.s.get(z.s)||0)+v);o.b[z.b]=(o.b[z.b]||0)+v}return M}
/* ===== Định mức ===== */
function normCheck(sn){if(!D.norm||!sn)return null;const byKey=new Map();for(const[k,c,q,n]of D.norm.rows){if(!byKey.has(k))byKey.set(k,[]);byKey.get(k).push([c,q,n])}
 const site=new Map();for(const[raw,c,q,v]of sn.a){const z=res(raw,sn.g[raw]);if(!z||z.b===TT||z.s.startsWith(RT)||!inBr(z.b))continue;let o=site.get(z.s);if(!o){o={s:z.s,b:z.b,q:new Map(),v:new Map()};site.set(z.s,o)}o.q.set(c,(o.q.get(c)||0)+q);o.v.set(c,(o.v.get(c)||0)+v)}
 const out=[];for(const o of site.values()){const cfg=(R.cfg.get(o.s)||'').toUpperCase().replace(/\s+/g,'');const ns=byKey.get('S:'+o.s)||byKey.get('T:'+cfg)||byKey.get('T:*');if(!ns)continue;
  for(const[c,q,n]of ns){let a=0,v=0;for(const cc of eqc(c)){a+=o.q.get(cc)||0;v+=o.v.get(cc)||0}if(a>q){const pr=a?v/a:0;out.push({s:o.s,b:o.b,cfg,c,n,a,q,ex:a-q,v:(a-q)*pr})}}}
 return out.sort((a,b)=>b.v-a.v)}
/* ===== Mã chưa gán ===== */
async function unassigned(){const m=new Map();const add=(raw,v,src,gb)=>{const z=res(raw,gb);if(!z||!(z.k==='guess'||z.k==='unk'))return;const k=cl(raw);let o=m.get(k);if(!o){o={raw:k,s:z.s,b:z.b,v:0,n:0,src:new Set()};m.set(k,o)}o.v+=v;o.n++;o.src.add(src)};
 const sb=await loadSnap(S.B);if(sb)for(const[raw,c,q,v]of sb.a)add(raw,v,'Tài sản '+vnd(S.B),sb.g[raw]);
 for(const t of['x','w'])for(const ym of D.idx.months[t].slice(-3)){const doc=await loadMov(t,ym);if(doc)for(const l of doc.l)add(l[1],l[4],(t==='x'?'Xuất ':'Thu hồi ')+vnm(ym),l[7])}
 return[...m.values()].sort((a,b)=>b.v-a.v)}

/* ===== Thành phần giao diện ===== */
const BRC={ART:'#F26F21',CEN:'#33415C',NOR:'#2F7FC1',NOT:'#13A37F',OUE01:'#8B5CF6',OUE02:'#D946A6',OUE03:'#E0533D',SUD:'#0EA5C6',CTY:'#7A8699',[TT]:'#B9C4D6','?':'#C9CED8',NATCOM:'#7A8699'};
const bc=b=>BRC[b]||'#9AA3B2';
const FIGQ=[];const FIGS=new Map();
const RO=new ResizeObserver(es=>{for(const e of es){const f=FIGS.get(e.target);if(f&&e.contentRect.width>0)e.target.innerHTML=f(Math.round(e.contentRect.width))}});
const fig=(fn,h)=>{const id='f'+Math.random().toString(36).slice(2,9);FIGQ.push([id,fn]);return`<div class="fig" id="${id}" style="height:${h}px"></div>`};
function flushFigs(){while(FIGQ.length){const[id,fn]=FIGQ.shift();const el=document.getElementById(id);if(!el)continue;FIGS.set(el,fn);RO.observe(el);el.innerHTML=fn(el.clientWidth||600)}}
const tip=(e,t)=>{const x=$('#tt');if(!t){x.style.display='none';return}x.textContent=t;x.style.display='block';x.style.left=Math.min(e.clientX+12,innerWidth-x.offsetWidth-8)+'px';x.style.top=(e.clientY+14)+'px'};
document.addEventListener('mousemove',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');tip(e,t?t.getAttribute('data-tip'):'')});
/* cột theo thời gian */
function colChart(data,H,{lab=true,hl}={}){return W=>{if(!data.length)return'';const pl=8,pr=8,pt=18,pb=22,ih=H-pt-pb,mx=Math.max(...data.map(d=>d.v),1),bw=(W-pl-pr)/data.length,narrow=W<520;
 let s=`<svg viewBox="0 0 ${W} ${H}" role="img">`;for(let i=0;i<=3;i++){const y=pt+ih*i/3;s+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" stroke="#EEF1F5"/>`}
 data.forEach((d,i)=>{const h=Math.max(1,ih*d.v/mx),x=pl+i*bw+bw*.18,w=bw*.64;s+=`<rect x="${x}" y="${pt+ih-h}" width="${w}" height="${h}" rx="4" fill="${d.cur?'#F26F21':'#33415C'}" opacity="${d.cur?1:.82}" data-tip="${esc(d.l+': '+C(d.v)+' '+uName())}"/>`;
  if(lab&&(!narrow||d.cur||i===data.length-1))s+=`<text x="${x+w/2}" y="${pt+ih-h-5}" text-anchor="middle" font-size="10.5" fill="#1C2333">${C(d.v)}</text>`;
  if(!narrow||i%Math.ceil(data.length/6)===0||i===data.length-1)s+=`<text x="${x+w/2}" y="${H-6}" text-anchor="middle" font-size="10.5" fill="#5E6779">${esc(d.l)}</text>`});
 return s+'</svg>'}}
/* cột chồng theo nhóm */
function stackChart(per,series,H){return W=>{if(!per.length)return'';const pl=6,pr=6,pt=10,pb=22,ih=H-pt-pb;const tot=per.map(p=>series.reduce((a,s)=>a+(s.v[p]||0),0)),mx=Math.max(...tot,1),bw=(W-pl-pr)/per.length;
 let s=`<svg viewBox="0 0 ${W} ${H}" role="img">`;for(let i=0;i<=3;i++){const y=pt+ih*i/3;s+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" stroke="#EEF1F5"/>`}
 per.forEach((p,i)=>{let y=pt+ih;const x=pl+i*bw+bw*.15,w=Math.max(2,bw*.7);for(const se of series){const v=se.v[p]||0;if(!v)continue;const h=ih*v/mx;y-=h;s+=`<rect x="${x}" y="${y}" width="${w}" height="${Math.max(h,.5)}" fill="${se.c}" data-tip="${esc(p+' · '+se.n+': '+C(v))}"/>`}
  const step=Math.ceil(per.length/(W<520?5:12));if(i%step===0||i===per.length-1)s+=`<text x="${x+w/2}" y="${H-6}" text-anchor="middle" font-size="10.5" fill="#5E6779">${esc(p.length===10?p.slice(8)+'/'+p.slice(5,7):p.length===7?p.slice(5)+'/'+p.slice(2,4):p)}</text>`});
 return s+'</svg>'}}
/* cột hai chiều: xuất lên, thu hồi xuống, đường lũy kế */
function divChart(days,H){return W=>{if(!days.length)return'';const pl=6,pr=6,pt=12,pb=22,ih=H-pt-pb,mx=Math.max(...days.map(d=>Math.max(d.up,d.dn)),1),bw=(W-pl-pr)/days.length;
 let cum=0;const cs=days.map(d=>cum+=d.up-d.dn),cm=Math.max(...cs.map(Math.abs),1);const mid=pt+ih/2;
 let s=`<svg viewBox="0 0 ${W} ${H}" role="img"><line x1="${pl}" x2="${W-pr}" y1="${mid}" y2="${mid}" stroke="#B9C4D6"/>`;
 days.forEach((d,i)=>{const x=pl+i*bw+bw*.18,w=Math.max(1.5,bw*.64);const hu=(ih/2)*d.up/mx,hd=(ih/2)*d.dn/mx;
  if(d.up)s+=`<rect x="${x}" y="${mid-hu}" width="${w}" height="${hu}" rx="2" fill="#13A37F" data-tip="${esc(vnd(d.d)+' · xuất '+C(d.up))}"/>`;
  if(d.dn)s+=`<rect x="${x}" y="${mid}" width="${w}" height="${hd}" rx="2" fill="#E0533D" data-tip="${esc(vnd(d.d)+' · thu hồi '+C(d.dn))}"/>`;
  const step=Math.ceil(days.length/(W<520?5:10));if(i%step===0||i===days.length-1)s+=`<text x="${x+w/2}" y="${H-6}" text-anchor="middle" font-size="10.5" fill="#5E6779">${d.d.slice(8)}/${d.d.slice(5,7)}</text>`});
 s+=`<polyline fill="none" stroke="#F26F21" stroke-width="2" points="${cs.map((c,i)=>(pl+i*bw+bw/2)+','+(mid-(ih/2-4)*c/cm)).join(' ')}"/>`;return s+'</svg>'}}
const ring=(p,sz=96,c='#F26F21')=>{const r=sz/2-9,L=2*Math.PI*r,v=Math.max(0,Math.min(100,p||0));return`<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" role="img" aria-label="${nf1.format(v)}%"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="#EEF1F5" stroke-width="11"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${L*v/100} ${L}" transform="rotate(-90 ${sz/2} ${sz/2})"/><text x="${sz/2}" y="${sz/2+6}" text-anchor="middle" font-size="${sz/5}" font-weight="600" fill="#1C2333">${p==null?'–':Math.round(v)+'%'}</text></svg>`};
/* thanh ngang */
const hbar=(label,w,val,right,{cls='',c,pv,click,tipT}={})=>`<div class="hb ${click?'c':''}" ${click?`data-go="${esc(click)}"`:''} ${tipT?`data-tip="${esc(tipT)}"`:''}><b>${esc(label)}</b><div class="tr">${pv!=null?`<i class="p" style="width:${Math.max(.5,pv)}%"></i>`:''}<i class="${cls}" style="width:${Math.max(.5,Math.min(100,w))}%;${c?'background:'+c:''}"></i></div><span>${val}</span><span>${right??''}</span></div>`;
/* bảng sắp xếp được */
const TB={};
function tbl(id,cols,rows,o={}){const s=TB[id]&&TB[id].keep?TB[id]:(TB[id]={sk:o.sk??null,sd:o.sd??-1,lim:o.lim||200,keep:true});s.cols=cols;s.rows=rows;s.o=o;return`<div id="tb-${id}">${tblHtml(id)}</div>`}
function tblHtml(id){const s=TB[id];let r=s.rows;if(s.sk!=null){const c=s.cols[s.sk];const v=c.v||(x=>x[c.k]);r=[...r].sort((a,b)=>{const x=v(a),y=v(b);return(typeof x==='string'||typeof y==='string'?String(x??'').localeCompare(String(y??''),'vi'):((x??-1e18)-(y??-1e18)))*s.sd})}s.view=r;
 const head=s.cols.map((c,i)=>`<th class="${c.l?'l':''}" data-tb="${id}" data-i="${i}" ${c.t?`data-tip="${esc(c.t)}"`:''}>${c.h}${s.sk===i?`<span class="ar">${s.sd>0?'▲':'▼'}</span>`:''}</th>`).join('');
 const body=r.slice(0,s.lim).map((x,i)=>`<tr class="${s.o.click?'c':''}" ${s.o.click?`data-tr="${id}" data-i="${i}"`:''}>${s.cols.map(c=>`<td class="${(c.l?'l ':'')+(c.cls?c.cls(x):'')}">${c.f?c.f(x):esc(x[c.k])}</td>`).join('')}</tr>`).join('');
 return`<div class="tw" ${s.o.h?`style="max-height:${s.o.h}px"`:''}><table><thead><tr>${head}</tr></thead><tbody>${body||`<tr><td class="l mu" colspan="${s.cols.length}">Không có dữ liệu</td></tr>`}</tbody>${s.o.foot?`<tfoot><tr>${s.o.foot}</tr></tfoot>`:''}</table></div>${r.length>s.lim?`<div class="more mu">Đang hiện ${s.lim.toLocaleString('vi-VN')} / ${r.length.toLocaleString('vi-VN')} dòng · <a href="#" data-more="${id}">xem thêm</a></div>`:''}`}
document.addEventListener('click',e=>{const th=e.target.closest('[data-tb]');if(th){const s=TB[th.dataset.tb],i=+th.dataset.i;if(s.sk===i)s.sd=-s.sd;else{s.sk=i;s.sd=-1}$('#tb-'+th.dataset.tb).innerHTML=tblHtml(th.dataset.tb);return}
 const tr=e.target.closest('[data-tr]');if(tr){const s=TB[tr.dataset.tr];s.o.click(s.view[+tr.dataset.i]);return}
 const mo=e.target.closest('[data-more]');if(mo){e.preventDefault();const s=TB[mo.dataset.more];s.lim+=500;$('#tb-'+mo.dataset.more).innerHTML=tblHtml(mo.dataset.more);return}
 const go=e.target.closest('[data-go]');if(go){e.preventDefault();GO(go.dataset.go)}});
/* điều hướng nội bộ: "st:ART017", "br:NOR", "dc:2026_392823", "emp:Tên", "tab:imp" */
function GO(x){const i=x.indexOf(':'),t=x.slice(0,i),v=x.slice(i+1);if(t==='st')openStation(v);else if(t==='br'){S.br=v;$('#fBr').value=v;show('st')}else if(t==='dc'){DCS.dc=v;show('dc')}else if(t==='emp')openEmp(v);else if(t==='tab')show(v);else if(t==='wh')openWh(v)}
const openDr=h=>{$('#drb').innerHTML=`<button class="btn s x" type="button" onclick="closeDr()">Đóng</button>`+h;$('#dr').classList.add('on');flushFigs()};
const closeDr=()=>$('#dr').classList.remove('on');$('#dr .ov').onclick=closeDr;document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDr();closeMd()}});
const openMd=h=>{$('#mdb').innerHTML=h;$('#md').classList.add('on')},closeMd=()=>$('#md').classList.remove('on');
const kpi=(l,v,sub,c='')=>`<div class="${c}"><span>${l}</span><b>${v}</b>${sub?`<small>${sub}</small>`:''}</div>`;
const emptyState=(t,s,btn)=>`<div class="card empty"><b>${t}</b>${s}${btn?`<div style="margin-top:12px">${btn}</div>`:''}</div>`;
const noData=()=>emptyState('Chưa có dữ liệu tài sản','Admin vào tab Nạp dữ liệu, kéo thả file Tổng tài sản trạm, Tổng xuất, Thu hồi, Danh sách trạm, Kế hoạch.',`<button class="btn p" type="button" data-go="tab:imp">Nạp dữ liệu</button>`);
const stTag=s=>{const m={'Trạm mới':'acc','Hết tài sản':'err','Lệch phiếu':'err','Tăng':'ok','Giảm':'warn','Khớp':'ok','Không đổi':'info','Tổng trạm':'info','Tuyến':'info'};return s?`<span class="tag ${m[s]||'info'}">${s}</span>`:''};
const exTT=o=>o.b!==TT;
/* ===== TỔNG QUAN ===== */
async function vDash(){const el=$('#p-dash');if(!D.idx.snaps.length){el.innerHTML=noData();return}
 const r=await prep();if(!r){el.innerHTML=noData();return}
 const rows=r.rows.filter(o=>exTT(o)&&inBr(o.b)),sum=(a,k)=>a.reduce((x,o)=>x+o[k],0);
 const cv=sum(rows,'cv'),pv=sum(rows,'pv'),ev=sum(rows,'ev'),wv=sum(rows,'wv'),ttv=r.rows.filter(o=>o.b===TT).reduce((a,o)=>a+o.cv,0);
 const nw=rows.filter(o=>o.st==='Trạm mới').length,gone=rows.filter(o=>o.st==='Hết tài sản').length,lech=rows.filter(o=>o.st==='Lệch phiếu').length;
 const okv=r.rows.filter(o=>o.k!=='guess'&&o.k!=='unk').reduce((a,o)=>a+o.cv,0),allv=r.rows.reduce((a,o)=>a+o.cv,0),unn=r.rows.filter(o=>o.k==='guess'||o.k==='unk').length;
 const al=r.alerts.filter(o=>inBr(o.b)),MG=stMgr(await loadSnap(S.B));
 let h='',av='';
 if(r.sa)av+=al.length?`<div class="al err"><b class="t dn">Cảnh báo: ${al.length} trạm tăng ≥ ${nf0.format(S.cfg.thr)} USD</b>${al.slice(0,3).map(o=>`<span class="chip" data-go="st:${esc(o.s)}" data-tip="${esc(o.b+(mgr1(MG,o.s)?' · '+mgr1(MG,o.s):''))}">${esc(o.s)} <b class="up">+${C(o.dv)}</b></span>`).join('')}${al.length>3?`<a href="#" data-go="tab:st" class="mu">xem tất cả</a>`:''}</div>`
  :`<div class="al ok"><b class="t">Không có trạm tăng đột biến</b>(ngưỡng ${nf0.format(S.cfg.thr)} USD so với kỳ trước)</div>`;
 av+=gkAlert(await loadSnap(S.B));
 if(r.sa&&!r.full){const ms=[...r.cx.miss.map(m=>'xuất '+vnd(m[0])+'–'+vnd(m[1])),...r.cw.miss.map(m=>'thu hồi '+vnd(m[0])+'–'+vnd(m[1]))];
  av+=`<div class="al warn"><b class="t wa">Chỉ so tồn, chưa đối soát phiếu</b>Phiếu xuất phủ ${nf0.format(r.cx.p*100)}%, thu hồi phủ ${nf0.format(r.cw.p*100)}% số ngày từ ${vnd(r.A)} đến ${vnd(r.B)}. Còn thiếu: ${ms.slice(0,4).join('; ')}${ms.length>4?'…':''}</div>`}
 h+=`<div class="k">${kpi('Tài sản tại trạm',C(cv),`${uName()} · ${rows.filter(o=>o.cv>.5).length.toLocaleString('vi-VN')} trạm`)}
 ${r.sa?kpi('So với '+vnd(r.A),sg(cv-pv),P(pct(cv,pv)),'o'):kpi('Kỳ so sánh','–','Nạp thêm kỳ trước để so sánh','o')}
 ${kpi('Xuất ra trạm trong kỳ',r.sa?C(ev):'–',r.sa?'thu hồi '+C(wv):'','g')}
 ${kpi('Trạm mới / hết tài sản',r.sa?nw+' / '+gone:'–',r.full?lech+' trạm lệch phiếu':'chưa đối soát phiếu','w')}
 ${kpi('Tổng trạm (NAT_TT)',C(ttv),'tính riêng, không cộng vào trạm')}
 ${kpi('Chất lượng dữ liệu',nf0.format(allv?okv/allv*100:0)+'%',`<a href="#" data-go="tab:un">${unn} mã chưa gán</a>`)}</div>`;
 if(av)h+=`<div class="card als">${av}</div>`;
 const tr=D.idx.snaps.slice(-12).map(s=>({l:vnd(s.d).slice(0,5)+'/'+s.d.slice(2,4),v:S.br?(s.br[S.br]||0):s.t,cur:s.d===r.B}));
 const brs=r.br.filter(b=>b.b!==TT&&(BRS.includes(b.b)||b.cv>0)).sort((a,b)=>brOrder(a.b)-brOrder(b.b));const bmx=Math.max(...brs.map(b=>Math.max(b.cv,b.pv)),1);
 let bridge='';if(r.sa){const res=cv-pv-ev+wv,mx=Math.max(pv,cv,1);bridge=hbar('Tồn đầu',pv/mx*100,C(pv),'',{c:'#B9C4D6'})+hbar('+ Xuất',ev/mx*100,'+'+C(ev),'',{cls:'g'})+hbar('− Thu hồi',wv/mx*100,'−'+C(wv),'',{cls:'r'})+hbar('± Chênh lệch',Math.abs(res)/mx*100,sg(res),'',{c:'#F26F21',tipT:'Phần tăng giảm không giải thích bằng phiếu: đổi đơn giá, điều chuyển giữa trạm, thiếu phiếu…'})+hbar('Tồn cuối',cv/mx*100,C(cv),'',{c:'#33415C'})}
 h+=`<div class="g2"><div class="card"><h3>Tài sản tại trạm theo kỳ chốt <small>${S.br||'tất cả chi nhánh'} · ${uName()}</small></h3>${fig(colChart(tr,210),210)}</div>
 <div class="card"><h3>Cầu nối tồn tài sản <small>${r.sa?vnd(r.A)+' → '+vnd(r.B):''}</small></h3>${r.sa?bridge+`<div class="lgd mu">${r.full?'Đủ phiếu xuất và thu hồi trong kỳ':'Thiếu phiếu trong kỳ nên phần chênh lệch còn lớn'}</div>`:'<div class="empty">Cần ít nhất 2 kỳ chốt tài sản</div>'}</div></div><div class="gap"></div>`;
 h+=`<div class="g2"><div class="card"><h3>Chi nhánh: kỳ trước và kỳ này <small>bấm để xem trạm</small></h3>${brs.map(b=>hbar(b.b,b.cv/bmx*100,C(b.cv),r.sa?sg(b.cv-b.pv):'',{pv:r.sa?b.pv/bmx*100:null,c:'#F26F21',click:'br:'+b.b})).join('')}<div class="lgd"><span><i style="background:#B9C4D6"></i>Kỳ trước</span><span><i style="background:#F26F21"></i>Kỳ này</span></div></div>
 <div class="card" id="dashPlan"><h3>Kế hoạch theo quyết định</h3><div class="mu">Đang tính…</div></div></div><div class="gap"></div>`;
 if(r.sa){const so=[...rows].sort((a,b)=>b.dv-a.dv),li=a=>a.map(o=>`<div class="hb c" data-go="st:${esc(o.s)}" style="grid-template-columns:minmax(0,1fr) 70px 90px"><b>${esc(o.s)} <span class="mu">${o.b}${mgr1(MG,o.s)?' · '+esc(mgr1(MG,o.s)):''}</span></b><span>${stTag(o.st)}</span><span>${sg(o.dv)}</span></div>`).join('')||'<span class="mu">Không có</span>';
  h+=`<div class="g2"><div class="card"><h3>Top 5 tăng</h3>${li(so.slice(0,5).filter(o=>o.dv>0))}</div><div class="card"><h3>Top 5 giảm</h3>${li(so.slice(-5).reverse().filter(o=>o.dv<0))}</div></div>`}
 el.innerHTML=h;flushFigs();
 /* tiến độ kế hoạch */
 const pl=$('#dashPlan');if(!D.idx.plans.length){pl.innerHTML='<h3>Kế hoạch theo quyết định</h3><div class="empty">Chưa có file kế hoạch. Nạp ở tab Nạp dữ liệu.</div>';return}
 let ph='<h3>Kế hoạch theo quyết định <small>% theo số lượng từng mã</small></h3>';
 for(const dc of D.idx.plans.slice(-4).reverse()){const c=await planCalc(dc);if(!c)continue;const p=c.p,px=c.PX,pw=c.PW;
  ph+=`<div class="ring c" data-go="dc:${esc(dc)}" style="cursor:pointer;margin-bottom:8px">${ring(px.total,74)}<div><b>${esc(dc)}</b> <span class="mu">${esc(p.name||'')}</span><br><span class="mu">${px.n} trạm · ${px.done} đủ · ${px.part} thiếu · <span class="dn">${px.none} chưa xuất</span>${pw?` · thu hồi ${pw.total==null?'–':Math.round(pw.total)+'%'}`:''}</span></div></div>`}
 if($('#dashPlan'))$('#dashPlan').innerHTML=ph}
/* ===== XU HƯỚNG ===== */
async function vTrend(){const el=$('#p-trend'),ss=D.idx.snaps;if(!ss.length){el.innerHTML=noData();return}
 const brs=[...new Set(ss.flatMap(s=>Object.keys(s.br)))].filter(b=>b!==TT).sort((a,b)=>brOrder(a)-brOrder(b));
 const data=ss.map(s=>({l:vnd(s.d),v:S.br?(s.br[S.br]||0):s.t,cur:s.d===S.B}));
 const cols=[{h:'Chi nhánh',k:'b',l:1}].concat(ss.map((s,i)=>({h:vnd(s.d),v:x=>x.v[i],f:x=>C(x.v[i])}))).concat(ss.length>1?[{h:'Thay đổi kỳ cuối',v:x=>x.v[x.v.length-1]-x.v[x.v.length-2],f:x=>sg(x.v[x.v.length-1]-x.v[x.v.length-2])},{h:'%',v:x=>pct(x.v[x.v.length-1],x.v[x.v.length-2]),f:x=>P(pct(x.v[x.v.length-1],x.v[x.v.length-2]))}]:[]);
 const rows=brs.map(b=>({b,v:ss.map(s=>s.br[b]||0)}));rows.push({b:'Tổng (không tính NAT_TT)',v:ss.map(s=>s.t)});
 el.innerHTML=`<div class="card"><h3>Tài sản tại trạm qua các kỳ chốt <small>${S.br||'tất cả chi nhánh'} · ${uName()}</small></h3>${fig(colChart(data,260),260)}</div>
 <div class="card"><h3>Theo chi nhánh</h3>${tbl('trend',cols,rows,{lim:50})}</div>
 <div class="card"><h3>Các kỳ đã nạp</h3>${tbl('snaps',[{h:'Ngày chốt',k:'d',l:1,f:x=>vnd(x.d)},{h:'File',k:'file',l:1},{h:'Số dòng',k:'n',f:x=>(x.n||0).toLocaleString('vi-VN')},{h:'Tài sản tại trạm',k:'t',f:x=>C(x.t)},{h:'NAT_TT',k:'tt',f:x=>C(x.tt||0)},{h:'Khóa sổ',l:1,v:x=>D.idx.locks.includes(x.d)?1:0,f:x=>D.idx.locks.includes(x.d)?'<span class="tag info">Đã khóa</span>':''}],[...ss].reverse(),{lim:50})}</div>`;flushFigs()}
/* ===== CHI NHÁNH ===== */
async function vBr(){const el=$('#p-br');const r=await prep();if(!r){el.innerHTML=noData();return}
 const brs=r.br.filter(b=>b.b!==TT).sort((a,b)=>brOrder(a.b)-brOrder(b.b)),mx=Math.max(...brs.map(b=>Math.abs(b.cv-b.pv)),1);
 const cols=[{h:'Chi nhánh',k:'b',l:1},{h:'Số trạm',k:'n',f:x=>x.n.toLocaleString('vi-VN')},{h:'Kỳ trước',k:'pv',f:x=>C(x.pv)},{h:'Kỳ này',k:'cv',f:x=>C(x.cv)},{h:'Tăng giảm',v:x=>x.cv-x.pv,f:x=>sg(x.cv-x.pv)},{h:'%',v:x=>pct(x.cv,x.pv),f:x=>P(pct(x.cv,x.pv))},
  {h:'Xuất ra trạm',k:'ev',f:x=>C(x.ev)},{h:'Thu hồi',k:'wv',f:x=>C(x.wv)},{h:'Chênh lệch',t:'Tăng giảm − (xuất − thu hồi)',v:x=>x.cv-x.pv-x.ev+x.wv,f:x=>r.sa?sg(x.cv-x.pv-x.ev+x.wv):''},{h:'Trạm mới',k:'nw'},{h:'Hết TS',k:'gone'},{h:'Lệch phiếu',k:'lech',f:x=>r.full?x.lech:'–'}];
 el.innerHTML=`<div class="g2"><div class="card"><h3>Tăng giảm theo chi nhánh <small>${vnd(r.A)} → ${vnd(r.B)}</small></h3>${brs.map(b=>{const d=b.cv-b.pv;return hbar(b.b,Math.abs(d)/mx*100,sg(d),P(pct(b.cv,b.pv)),{cls:d<0?'r':'a',click:'br:'+b.b})}).join('')}</div>
 <div class="card"><h3>Xuất và thu hồi theo chi nhánh</h3>${(()=>{const m=Math.max(...brs.map(b=>Math.max(b.ev,b.wv)),1);return brs.map(b=>hbar(b.b,b.ev/m*100,C(b.ev),'−'+C(b.wv),{pv:b.wv/m*100,cls:'g',click:'br:'+b.b,tipT:'Xuất '+C(b.ev)+' · thu hồi '+C(b.wv)})).join('')})()}<div class="lgd"><span><i style="background:#B9C4D6"></i>Thu hồi</span><span><i style="background:#0E7C5A"></i>Xuất</span></div></div></div><div class="gap"></div>
 <div class="card"><h3>Bảng chi nhánh <small>bấm một dòng để xem trạm</small></h3>${tbl('br',cols,brs,{click:x=>GO('br:'+x.b),sk:3})}</div>`;flushFigs()}
/* ===== TRẠM ===== */
const STF={st:'',q:''};
async function vSt(){const el=$('#p-st');const r=await prep();if(!r){el.innerHTML=noData();return}const MG=stMgr(await loadSnap(S.B));
 const sts=[...new Set(r.rows.map(o=>o.st).filter(Boolean))];
 el.innerHTML=`<div class="card"><h3>Trạm <small>${vnd(r.A)} → ${vnd(r.B)}${r.full?'':' · chưa đủ phiếu để đối soát'}</small><span class="r"><select id="stS"><option value="">Mọi trạng thái</option>${sts.map(s=>`<option value="${s}" ${STF.st===s?'selected':''}>${s}</option>`).join('')}</select><input type="search" id="stQ" placeholder="Lọc mã trạm" value="${esc(STF.q)}" style="width:150px"><label class="mu" style="display:flex;gap:4px;align-items:center"><input type="checkbox" id="stA"> Chỉ trạm tăng ≥ ${nf0.format(S.cfg.thr)} USD</label></span></h3><div id="stT"></div></div>`;
 const draw=()=>{STF.st=$('#stS').value;STF.q=$('#stQ').value.trim().toUpperCase();const a=$('#stA').checked;
  const rows=r.rows.filter(o=>inBr(o.b)&&(!STF.st||o.st===STF.st)&&(!STF.q||o.s.includes(STF.q))&&(!a||usd(o.dv)>=S.cfg.thr));
  const cols=[{h:'Trạm',k:'s',l:1,f:x=>`<b>${esc(x.s)}</b>`},{h:'CN',k:'b',l:1},{h:'Người quản lý',l:1,v:x=>mgr1(MG,x.s),f:x=>esc(mgr1(MG,x.s))},{h:'Kỳ trước',k:'pv',f:x=>C(x.pv)},{h:'Kỳ này',k:'cv',f:x=>C(x.cv)},{h:'Tăng giảm',k:'dv',f:x=>sg(x.dv),cls:x=>usd(x.dv)>=S.cfg.thr&&x.b!==TT?'redbg':''},{h:'%',v:x=>pct(x.cv,x.pv),f:x=>P(pct(x.cv,x.pv))},{h:'Xuất',k:'ev',f:x=>C(x.ev)},{h:'Thu hồi',k:'wv',f:x=>C(x.wv)},{h:'Chênh lệch phiếu',v:x=>x.gv==null?null:Math.abs(x.gv),f:x=>x.gv==null?'<span class="mu">–</span>':sg(x.gv)},{h:'Trạng thái',k:'st',l:1,f:x=>stTag(x.st)}];
  $('#stT').innerHTML=`<p class="mu" style="margin:0 0 8px">${rows.length.toLocaleString('vi-VN')} trạm. Dấu * là trạm tool đoán theo mã (chưa có trong danh sách trạm).</p>`+tbl('st',cols,rows,{click:x=>openStation(x.s),sk:4,h:620})};
 ['stS','stQ','stA'].forEach(i=>$('#'+i).oninput=draw);draw()}
async function openStation(s){const r=await prep();if(!r)return;const o=r.rows.find(x=>x.s===s);if(!o){toast('Không thấy trạm '+s+' trong kỳ đang xem');return}
 const its=[...o.it.values()].filter(x=>x.cq||x.pq||x.eq||x.wq).sort((a,b)=>Math.abs(b.cv-b.pv)-Math.abs(a.cv-a.pv));
 const mv=[...r.X.map(l=>['Xuất',l]),...r.W.map(l=>['Thu hồi',l])].filter(([,l])=>{const z=res(l[1],l[7]);return z&&z.s===s}).sort((a,b)=>a[1][0]<b[1][0]?-1:1);
 const hist=[];for(const sn of D.idx.snaps){const d=await loadSnap(sn.d);let v=0;if(d)for(const[raw,c,q,vv]of d.a)if(o.raws.has(raw))v+=vv;hist.push({l:vnd(sn.d),v,cur:sn.d===r.B})}
 const nm=c=>nmL(c);const MG=stMgr(await loadSnap(S.B)).get(s)||[];
 openDr(`<h2>Trạm ${esc(s)} <span class="tag info">${esc(o.b)}</span>${MG.slice(0,3).map(([g])=>` <span class="tag acc" data-go="emp:${esc(g)}" style="cursor:pointer" data-tip="Người quản lý">${esc(g)}</span>`).join('')} ${stTag(o.st)}</h2><div style="margin:4px 0 8px"><button class="btn p s" type="button" id="stDl">Tải danh sách tài sản trạm (.xlsx)</button></div><p class="mu" style="margin:0 0 10px">Mã trong file: ${[...o.raws].slice(0,12).map(esc).join(', ')}${o.raws.size>12?'…':''}${R.cfg.get(s)?' · cấu hình '+esc(R.cfg.get(s)):''}</p>
 <div class="k">${kpi('Kỳ trước',C(o.pv),vnd(r.A))}${kpi('Kỳ này',C(o.cv),vnd(r.B),'o')}${kpi('Tăng giảm',sg(o.dv),P(pct(o.cv,o.pv)))}${kpi('Xuất / thu hồi',C(o.ev)+' / '+C(o.wv),'trong kỳ','g')}${kpi('Chênh lệch phiếu',o.gv==null?'–':sg(o.gv),o.gv==null?'chưa đủ phiếu':'','w')}</div>
 <div class="card"><h3>Tài sản qua các kỳ</h3>${fig(colChart(hist,150),150)}</div>
 <div class="card"><h3>Từng mã vật tư <small>${its.length} mã</small></h3>${tbl('sti',[{h:'Mã',k:'c',l:1},{h:'Tên hàng',l:1,v:x=>nm(x.c),f:x=>`<span title="${esc(nm(x.c))}">${esc(nm(x.c).slice(0,46))}</span>`},{h:'SL trước',k:'pq',f:x=>Q(x.pq)},{h:'SL nay',k:'cq',f:x=>Q(x.cq)},{h:'Tăng giảm SL',v:x=>x.cq-x.pq,f:x=>sg(x.cq-x.pq,Q)},{h:'SL xuất',k:'eq',f:x=>Q(x.eq)},{h:'SL thu hồi',k:'wq',f:x=>Q(x.wq)},{h:'Lệch SL',v:x=>x.gq??null,f:x=>x.gq==null?'–':Math.abs(x.gq)<1e-6?'<span class="tag ok">Khớp</span>':sg(x.gq,Q)},{h:'Giá trị nay',k:'cv',f:x=>C(x.cv)}],its,{lim:300,h:360})}</div>
 <div class="card"><h3>Phiếu trong kỳ <small>${mv.length} dòng</small></h3>${tbl('stm',[{h:'Ngày',l:1,v:x=>x[1][0],f:x=>vnd(x[1][0])},{h:'Loại',l:1,v:x=>x[0],f:x=>`<span class="tag ${x[0]==='Xuất'?'ok':'warn'}">${x[0]}</span>`},{h:'Mã',l:1,v:x=>x[1][2],f:x=>x[1][2]},{h:'Tên hàng',l:1,v:x=>nm(x[1][2]),f:x=>esc(nm(x[1][2]).slice(0,40))},{h:'SL',v:x=>x[1][3],f:x=>Q(x[1][3])},{h:'Giá trị',v:x=>x[1][4],f:x=>C(x[1][4])},{h:'Kho',l:1,v:x=>x[1][5],f:x=>esc(x[1][5].slice(0,34))},{h:'DC',l:1,v:x=>x[1][6],f:x=>x[1][6]?`<a href="#" data-go="dc:${esc(x[1][6])}">${esc(x[1][6])}</a>`:''}],mv,{lim:300,h:340})}</div>`);$('#stDl').onclick=()=>xlsStation(o,its,mv,MG,r)}
/* ===== BÁO CÁO KHO ===== */
const WHF={g:'m',a:'',b:''};
async function vWh(){const el=$('#p-wh');const cov=D.idx.cov.x;if(!cov.length){el.innerHTML=emptyState('Chưa có phiếu xuất','Nạp file Tổng xuất (Export Summary) ở tab Nạp dữ liệu.','');return}
 const mn=cov.map(c=>c[0]).sort()[0],mx=cov.map(c=>c[1]).sort().slice(-1)[0];if(!WHF.a)WHF.a=mn;if(!WHF.b)WHF.b=mx;
 const L=await movIn('x',addDay(WHF.a,-1),WHF.b);const g=whAgg(L,WHF.g);
 const per=g.ps,ser=[...g.pb.keys()].sort((a,b)=>brOrder(a)-brOrder(b)).map(k=>({n:k==='CTY'?'Kho công ty':k,c:bc(k),v:g.pb.get(k)}));
 const top=g.ws.slice(0,15),tm=Math.max(...top.map(w=>w.v),1);const P12=per.slice(-12);
 const mat=[...g.pb.keys()].sort((a,b)=>brOrder(a)-brOrder(b)).map(k=>({b:k==='CTY'?'Kho công ty':k,v:P12.map(p=>g.pb.get(k)[p]||0)}));const mm=Math.max(...mat.flatMap(r=>r.v),1);
 el.innerHTML=`<div class="card"><h3>Báo cáo kho xuất ra trạm <span class="r"><input type="date" id="whA" value="${WHF.a}"> → <input type="date" id="whB" value="${WHF.b}"><span class="seg" id="whG">${[['d','Ngày'],['m','Tháng'],['y','Năm']].map(([k,l])=>`<button type="button" data-g="${k}" class="${WHF.g===k?'on':''}">${l}</button>`).join('')}</span></span></h3>
 <div class="k">${kpi('Xuất ra trạm',C(g.tot),uName(),'o')}${kpi('Số kho có xuất',g.ws.length)}${kpi('Kho xuất nhiều nhất',top[0]?esc(whShort(top[0].w)):'–',top[0]?C(top[0].v):'')}${kpi('Số trạm nhận hàng',g.nst.toLocaleString('vi-VN'),'','g')}</div>
 ${fig(stackChart(per,ser,240),240)}<div class="lgd">${ser.map(s=>`<span><i style="background:${s.c}"></i>${esc(s.n)}</span>`).join('')}</div></div>
 <div class="g2"><div class="card"><h3>Xếp hạng kho <small>bấm để xem trạm, DC</small></h3><div class="whb">${top.map(w=>hbar(whShort(w.w),w.v/tm*100,C(w.v),w.n.size+' trạm',{c:bc(w.b),click:'wh:'+w.w,tipT:w.w})).join('')}</div></div>
 <div class="card"><h3>Chi nhánh kho × ${WHF.g==='d'?'ngày':WHF.g==='m'?'tháng':'năm'} <small>màu càng đậm xuất càng nhiều</small></h3><div class="tw"><table><thead><tr><th class="l">Kho của</th>${P12.map(p=>`<th>${esc(p)}</th>`).join('')}</tr></thead><tbody>${mat.map(r=>`<tr><td class="l">${esc(r.b)}</td>${r.v.map(v=>`<td style="background:rgba(242,111,33,${(v/mm*.75).toFixed(2)})">${v?C(v):''}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div></div><div class="gap"></div>
 <div class="card"><h3>Tất cả kho</h3>${tbl('wh',[{h:'Kho',k:'w',l:1},{h:'Chi nhánh',k:'b',l:1,f:x=>x.b==='CTY'?'Kho công ty':esc(x.b)},{h:'Giá trị xuất ra trạm',k:'v',f:x=>C(x.v)},{h:'Số trạm',v:x=>x.n.size,f:x=>x.n.size}],g.ws,{click:x=>openWh(x.w),sk:2})}</div>`;
 $('#whA').onchange=e=>{WHF.a=e.target.value;vWh()};$('#whB').onchange=e=>{WHF.b=e.target.value;vWh()};$$('#whG button').forEach(b=>b.onclick=()=>{WHF.g=b.dataset.g;vWh()});flushFigs()}
async function openWh(w){const L=(await movIn('x',addDay(WHF.a,-1),WHF.b)).filter(l=>l[5]===w);const a=dcActual(L);const dc=new Map();for(const l of L)dc.set(l[6]||'(không có DC)',(dc.get(l[6]||'(không có DC)')||0)+l[4]);
 openDr(`<h2>${esc(w)}</h2><p class="mu">${vnd(WHF.a)} → ${vnd(WHF.b)} · ${whBr(w)==='CTY'?'Kho công ty':'Kho chi nhánh '+whBr(w)}</p><div class="k">${kpi('Xuất ra trạm',C(a.v),uName(),'o')}${kpi('Số trạm',a.sites.length)}${kpi('Số DC',dc.size)}</div>
 <div class="g2"><div class="card"><h3>Theo DC</h3>${tbl('whd',[{h:'DC',k:0,l:1,f:x=>x[0].startsWith('(')?x[0]:`<a href="#" data-go="dc:${esc(x[0])}">${esc(x[0])}</a>`},{h:'Giá trị',k:1,f:x=>C(x[1])}],[...dc],{sk:1,h:360})}</div>
 <div class="card"><h3>Theo trạm</h3>${tbl('whs',[{h:'Trạm',k:'s',l:1},{h:'CN',k:'b',l:1},{h:'Giá trị',k:'v',f:x=>C(x.v)}],a.sites,{click:x=>openStation(x.s),h:360})}</div></div>`)}
/* ===== THEO NGÀY ===== */
const DYF={a:'',b:''};
async function vDay(){const el=$('#p-day');const cx=D.idx.cov.x,cw=D.idx.cov.w;if(!cx.length&&!cw.length){el.innerHTML=emptyState('Chưa có phiếu xuất, thu hồi','Nạp file Tổng xuất và Thu hồi để xem theo ngày.','');return}
 const last=[...cx,...cw].map(c=>c[1]).sort().slice(-1)[0];if(!DYF.b)DYF.b=last;if(!DYF.a)DYF.a=last.slice(0,8)+'01';
 const X=(await movIn('x',addDay(DYF.a,-1),DYF.b)),W=(await movIn('w',addDay(DYF.a,-1),DYF.b));
 const dm=new Map(),sd=[];const f=(l,t)=>{const z=res(l[1],l[7])||{s:l[1],b:'?'};if(!inBr(z.b))return;const o=dm.get(l[0])||{d:l[0],up:0,dn:0,ns:new Set()};if(t)o.up+=l[4];else o.dn+=l[4];o.ns.add(z.s);dm.set(l[0],o);if(t)sd.push({d:l[0],s:z.s,b:z.b,v:l[4],dc:l[6]})};
 X.forEach(l=>f(l,1));W.forEach(l=>f(l,0));const n=dayDiff(DYF.a,DYF.b)+1,days=[];let cum=0;for(let i=0;i<n&&i<400;i++){const d=addDay(DYF.a,i);const o=dm.get(d)||{d,up:0,dn:0,ns:new Set()};cum+=o.up-o.dn;days.push({...o,cum})}
 const sdA=new Map();for(const x of sd){const k=x.d+'|'+x.s;const o=sdA.get(k)||{...x,v:0};o.v+=x.v;sdA.set(k,o)}const topSD=[...sdA.values()].sort((a,b)=>b.v-a.v).slice(0,10);
 const tu=days.reduce((a,d)=>a+d.up,0),td=days.reduce((a,d)=>a+d.dn,0),pk=[...days].sort((a,b)=>b.up-a.up)[0];
 el.innerHTML=`<div class="card"><h3>Tăng giảm tài sản trạm theo ngày <small>${S.br||'tất cả chi nhánh'} · tăng = xuất ra trạm, giảm = thu hồi</small><span class="r"><input type="date" id="dyA" value="${DYF.a}"> → <input type="date" id="dyB" value="${DYF.b}"></span></h3>
 <div class="k">${kpi('Tổng xuất ra trạm',C(tu),uName(),'g')}${kpi('Tổng thu hồi',C(td),'','w')}${kpi('Ròng',sg(tu-td),'','o')}${kpi('Ngày xuất nhiều nhất',pk&&pk.up?vnd(pk.d):'–',pk&&pk.up?C(pk.up):'')}</div>
 ${fig(divChart(days,260),260)}<div class="lgd"><span><i style="background:#13A37F"></i>Xuất (tăng)</span><span><i style="background:#E0533D"></i>Thu hồi (giảm)</span><span><i style="background:#F26F21"></i>Lũy kế ròng</span></div></div>
 <div class="g2"><div class="card"><h3>Từng ngày</h3>${tbl('day',[{h:'Ngày',k:'d',l:1,f:x=>vnd(x.d)},{h:'Xuất',k:'up',f:x=>x.up?C(x.up):''},{h:'Thu hồi',k:'dn',f:x=>x.dn?C(x.dn):''},{h:'Ròng',v:x=>x.up-x.dn,f:x=>sg(x.up-x.dn)},{h:'Lũy kế',k:'cum',f:x=>C(x.cum)},{h:'Số trạm',v:x=>x.ns.size,f:x=>x.ns.size||''}],days.filter(d=>d.up||d.dn),{sk:0,sd:1,h:420})}</div>
 <div class="card"><h3>10 lần xuất lớn nhất (trạm × ngày)</h3>${tbl('sdy',[{h:'Ngày',k:'d',l:1,f:x=>vnd(x.d)},{h:'Trạm',k:'s',l:1},{h:'CN',k:'b',l:1},{h:'Giá trị',k:'v',f:x=>C(x.v)},{h:'DC',k:'dc',l:1,f:x=>x.dc?`<a href="#" data-go="dc:${esc(x.dc)}">${esc(x.dc)}</a>`:''}],topSD,{click:x=>openStation(x.s),h:420})}</div></div>`;
 $('#dyA').onchange=e=>{DYF.a=e.target.value;vDay()};$('#dyB').onchange=e=>{DYF.b=e.target.value;vDay()};flushFigs()}
/* ===== NHÂN VIÊN ===== */
const EMF={tt:true};
async function vEmp(){const el=$('#p-emp');const sb=await loadSnap(S.B);if(!sb){el.innerHTML=noData();return}const sa=S.A?await loadSnap(S.A):null;
 const M=empAgg(sb,EMF.tt),Ma=empAgg(sa,EMF.tt);const rows=[...M.values()].map(o=>({g:o.g,v:o.v,n:o.s.size,b:Object.entries(o.b).sort((a,b)=>b[1]-a[1])[0][0],pv:(Ma.get(o.g)||{v:0}).v,pn:(Ma.get(o.g)||{s:new Map()}).s.size}));
 rows.sort((a,b)=>b.v-a.v);const top=rows.slice(0,12),mx=Math.max(...top.map(r=>r.v),1),big=rows.filter(r=>r.n>=50).length;
 el.innerHTML=`<div class="k">${kpi('Nhân viên giữ tài sản trạm',rows.length,'kỳ '+vnd(S.B))}${kpi('Giữ từ 50 trạm',big,'','w')}${kpi('Người giữ nhiều nhất',top[0]?esc(top[0].g):'–',top[0]?C(top[0].v)+' · '+top[0].n+' trạm':'','o')}</div>
 <div class="g2"><div class="card"><h3>Top nhân viên theo giá trị <label class="r mu" style="font-weight:400"><input type="checkbox" id="emT" ${EMF.tt?'checked':''}> Không tính tổng trạm NAT_TT</label></h3>${top.map(r=>hbar(r.g,r.v/mx*100,C(r.v),r.n+' trạm',{c:bc(r.b),click:'emp:'+r.g})).join('')}</div>
 <div class="card"><h3>Top nhân viên theo số trạm</h3>${(()=>{const t=[...rows].sort((a,b)=>b.n-a.n).slice(0,12),m=Math.max(...t.map(r=>r.n),1);return t.map(r=>hbar(r.g,r.n/m*100,r.n+' trạm',C(r.v),{c:bc(r.b),click:'emp:'+r.g})).join('')})()}</div></div><div class="gap"></div>
 <div class="card"><h3>Danh sách nhân viên</h3>${tbl('emp',[{h:'Nhân viên',k:'g',l:1},{h:'CN chính',k:'b',l:1},{h:'Số trạm',k:'n'},{h:'Giá trị',k:'v',f:x=>C(x.v)},{h:'Kỳ trước',k:'pv',f:x=>sa?C(x.pv):'–'},{h:'Tăng giảm',v:x=>x.v-x.pv,f:x=>sa?sg(x.v-x.pv):'–'},{h:'Số trạm thay đổi',v:x=>x.n-x.pn,f:x=>sa?sg(x.n-x.pn,v=>nf0.format(v)):'–'}],rows,{click:x=>openEmp(x.g),sk:3})}</div>`;
 $('#emT').onchange=e=>{EMF.tt=e.target.checked;vEmp()};flushFigs()}
async function openEmp(g){const sb=await loadSnap(S.B),sa=S.A?await loadSnap(S.A):null;const o=empAgg(sb,false).get(g);if(!o){toast('Không thấy nhân viên '+g);return}const pa=sa?empAgg(sa,false).get(g):null;
 const r=await prep();const st=new Map((r?r.rows:[]).map(x=>[x.s,x]));
 const rows=[...o.s].map(([s,v])=>{const x=st.get(s);let n=0,q=0;if(x)for(const it of x.it.values())if(it.cq>0){n++;q+=it.cq}return{s,v,b:(x||res(s)||{}).b||'',pv:pa?(pa.s.get(s)||0):0,n,q,tv:x?x.cv:0}});
 if(pa)for(const[s,v]of pa.s)if(!o.s.has(s))rows.push({s,v:0,pv:v,b:(res(s)||{}).b||'',n:0,q:0,tv:0});
 const brs=Object.entries(o.b).sort((a,b)=>b[1]-a[1]),nq=rows.reduce((a,x)=>a+x.q,0),ni=rows.reduce((a,x)=>a+x.n,0);
 openDr(`<h2>${esc(g)}</h2><p class="mu" style="margin:0 0 6px">Chi nhánh: ${brs.map(([b,v])=>`<b>${esc(b)}</b> (${C(v)})`).join(', ')}</p><div style="margin:0 0 10px"><button class="btn p s" type="button" id="emDl">Tải danh sách trạm, vật tư (.xlsx)</button></div>
 <div class="k">${kpi('Số trạm đang quản lý',o.s.size,pa?'kỳ trước '+pa.s.size:'','o')}${kpi('Giá trị đang giữ',C(o.v),uName())}${kpi('Tăng giảm',pa?sg(o.v-pa.v):'–',pa?P(pct(o.v,pa.v)):'','g')}${kpi('Thiết bị, vật tư tại các trạm',nf0.format(nq),ni.toLocaleString('vi-VN')+' dòng mã hàng','w')}</div>
 <div class="card"><h3>Các trạm đang quản lý <small>bấm để xem tài sản từng trạm</small></h3>${tbl('emps',[{h:'Trạm',k:'s',l:1},{h:'CN',k:'b',l:1},{h:'Số mã hàng',k:'n'},{h:'Số lượng thiết bị, vật tư',k:'q',f:x=>Q(x.q)},{h:'Giá trị nhân viên giữ',k:'v',f:x=>C(x.v)},{h:'Tổng tài sản trạm',k:'tv',f:x=>C(x.tv)},{h:'Kỳ trước',k:'pv',f:x=>C(x.pv)},{h:'Tăng giảm',v:x=>x.v-x.pv,f:x=>sg(x.v-x.pv)}],rows,{click:x=>openStation(x.s),sk:4,h:520})}</div>`);
 $('#emDl').onclick=()=>xlsEmp(g,o,rows,st)}

/* ===== QUYẾT ĐỊNH (DC) ===== */
const DCS={dc:'',t:'x'};
function dcSugg(q){q=q.trim().toUpperCase();const ks=Object.keys(D.idx.dcs);if(!q)return ks.sort((a,b)=>(D.idx.dcs[b].xv+D.idx.dcs[b].wv)-(D.idx.dcs[a].xv+D.idx.dcs[a].wv)).slice(0,12);
 return ks.filter(k=>k.toUpperCase().includes(q)||(D.idx.dcs[k].dept||'').toUpperCase().includes(q)).sort((a,b)=>(D.idx.plans.includes(b)?1:0)-(D.idx.plans.includes(a)?1:0)||D.idx.dcs[b].xv-D.idx.dcs[a].xv).slice(0,14)}
function bindSugg(inp,box,fn,pick){let on=-1;const draw=()=>{const l=fn(inp.value);on=-1;box.innerHTML=l.map((x,i)=>`<div data-k="${esc(x.k)}">${x.h}</div>`).join('')||(inp.value?'<div class="mu">Không tìm thấy</div>':'');box.style.display=document.activeElement===inp&&box.innerHTML?'block':'none'};
 inp.addEventListener('input',draw);inp.addEventListener('focus',draw);inp.addEventListener('blur',()=>setTimeout(()=>box.style.display='none',180));
 inp.addEventListener('keydown',e=>{const it=[...box.querySelectorAll('[data-k]')];if(!it.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();on=(on+(e.key==='ArrowDown'?1:-1)+it.length)%it.length;it.forEach((x,i)=>x.classList.toggle('on',i===on))}else if(e.key==='Enter'){e.preventDefault();const x=it[Math.max(on,0)];pick(x.dataset.k);box.style.display='none'}});
 box.addEventListener('mousedown',e=>{const d=e.target.closest('[data-k]');if(d){pick(d.dataset.k);box.style.display='none'}})}
async function vDc(){const el=$('#p-dc');const ks=Object.keys(D.idx.dcs);if(!ks.length){el.innerHTML=emptyState('Chưa có số quyết định nào','Số DC được đọc tự động từ cột Interpretation (phiếu xuất) và Reason (phiếu thu hồi) khi nạp file.','<button class="btn p" type="button" data-go="tab:imp">Nạp dữ liệu</button>');return}
 el.innerHTML=`<div class="card"><div class="srch" style="max-width:560px"><input type="search" id="dcQ" placeholder="Gõ số quyết định hoặc mã phòng, ví dụ 392823 hoặc AP-DAO" value="${esc(DCS.dc)}" autocomplete="off" style="width:100%;height:38px;font-size:14px"><div class="sug" id="dcS"></div></div></div><div id="dcB"></div>`;
 bindSugg($('#dcQ'),$('#dcS'),q=>dcSugg(q).map(k=>{const m=D.idx.dcs[k];return{k,h:`<span><b>${esc(k)}</b> <span class="mu">${esc(m.dept||'')}</span>${D.idx.plans.includes(k)?' <span class="tag acc">có kế hoạch</span>':''}</span><small>xuất ${C(m.xv)} · ${m.xn} trạm${m.wv?' · thu hồi '+C(m.wv):''}</small>`}}),k=>{DCS.dc=k;DCS.t='x';$('#dcQ').value=k;dcBody()});
 dcBody()}
async function dcBody(){const el=$('#dcB');const dc=DCS.dc;
 if(!dc||!D.idx.dcs[dc]){const rows=Object.entries(D.idx.dcs).map(([k,m])=>({k,...m,pl:D.idx.plans.includes(k)}));
  el.innerHTML=`<div class="card"><h3>Tất cả quyết định <small>${rows.length} số · bấm để xem tiến độ</small></h3>${tbl('dcl',[{h:'Số quyết định',k:'k',l:1,f:x=>`<b>${esc(x.k)}</b>`},{h:'Phòng',k:'dept',l:1},{h:'Xuất ra trạm',k:'xv',f:x=>C(x.xv)},{h:'Số trạm xuất',k:'xn'},{h:'Thu hồi',k:'wv',f:x=>x.wv?C(x.wv):''},{h:'Số trạm thu',k:'wn',f:x=>x.wn||''},{h:'Từ ngày',k:'d0',f:x=>vnd(x.d0)},{h:'Đến ngày',k:'d1',f:x=>vnd(x.d1)},{h:'Kế hoạch',v:x=>x.pl?1:0,l:1,f:x=>x.pl?'<span class="tag acc">Có</span>':''}],rows,{click:x=>{DCS.dc=x.k;$('#dcQ').value=x.k;dcBody()},sk:2})}</div>`;return}
 ld('Đang tính quyết định…');const m=D.idx.dcs[dc],plan=D.idx.plans.includes(dc)?await loadPlan(dc):null;const{X,W}=await dcLines(dc);ld('');
 const hasW=plan?plan.items.some(i=>i.dir==='w'):false;
 const PC=plan?await planCalc(dc):null,PX=PC?PC.PX:null,PW=PC?PC.PW:null;
 const tg=(p,L)=>p?`<span class="tag ${p.total>=99.9?'ok':p.total>=50?'acc':'err'}">${p.total==null?'–':Math.round(p.total)+'%'}</span>`:L.length?`<span class="tag info">${C(dcActual(L).v)}</span>`:'<span class="tag info">0</span>';
 let h=`<div class="card"><h3 style="font-size:16px">${esc(dc)} <small>${esc(m.dept||'')}${plan?' · '+esc(plan.name||''):''} · ${m.d0?vnd(m.d0)+' → '+vnd(m.d1):'chưa có phiếu'}</small><span class="r">${plan?`<button class="btn s p" type="button" id="dcU">Tải kế hoạch đã cập nhật</button>`:''}<button class="btn s" type="button" id="dcX">Xuất Excel quyết định</button><button class="btn s" type="button" id="dcC">Danh sách DC</button></span></h3>
 <div class="sub"><button type="button" data-t="x" class="${DCS.t==='x'?'on':''}">Xuất ra trạm ${tg(PX,X)}</button><button type="button" data-t="w" class="${DCS.t==='w'?'on':''}">Thu hồi ${tg(PW,W)}</button></div><div id="dcT"></div></div>`;
 el.innerHTML=h;$$('#dcB .sub button').forEach(b=>b.onclick=()=>{DCS.t=b.dataset.t;dcBody()});$('#dcC').onclick=()=>{DCS.dc='';$('#dcQ').value='';dcBody()};$('#dcX').onclick=()=>xlsDC(dc,plan,X,W,PC);if($('#dcU'))$('#dcU').onclick=()=>xlsPlanUpd(dc);
 const t=DCS.t,L=t==='x'?X:W,PP=t==='x'?PX:PW,verb=t==='x'?'xuất':'thu hồi';const box=$('#dcT');
 if(PP){const its=PP.items,bm=PP.brs;
  box.innerHTML=`<div class="g3"><div class="card"><h3>Tổng quyết định</h3><div class="ring">${ring(PP.total,112)}<div class="k" style="flex:1;grid-template-columns:repeat(2,minmax(0,1fr));margin:0">${kpi('Trạm kế hoạch',PP.n)}${kpi('Đủ',PP.done,'','g')}${kpi('Thiếu',PP.part,'','o')}${kpi('Chưa '+verb,PP.none,'','w')}</div></div>
   <p class="mu" style="margin:8px 0 0">Đã ${verb} = mọi phiếu ${verb} có mã trạm/tủ và mã hàng trùng kế hoạch${plan.from?' từ '+vnd(plan.from):''} (${(t==='x'?PC.X:PC.W).length.toLocaleString('vi-VN')} dòng), không cần ghi số QĐ. % = trung bình % các mã. Mỗi trạm, mỗi mã tối đa 100%; ${verb} vượt kế hoạch bôi đỏ, không cộng thêm.${PP.outside.length?` <b class="dn">${PP.outside.length} trạm ${verb} theo QĐ này nhưng ngoài kế hoạch.</b>`:''}</p></div>
  <div class="card"><h3>Từng mặt hàng</h3>${its.map(it=>hbar(it.n||it.codes[0],it.pct||0,it.ex?'<span class="red">không tính</span>':it.pct==null?'–':nf0.format(it.pct)+'%',`${nf0.format(it.cap)}/${nf0.format(it.pq)}`,{cls:it.ex?'r':'a',tipT:`${it.codes.join(', ')} · KH ${nf0.format(it.pq)} · đã ${verb} ${nf0.format(it.act)}${it.over?' · thừa '+nf0.format(it.over):''}`})+(it.over?`<div class="red" style="font-size:11px;margin:-2px 0 4px 100px">${verb[0].toUpperCase()+verb.slice(1)} thừa ${nf0.format(it.over)}</div>`:'')).join('')}</div>
  <div class="card"><h3>Từng chi nhánh <small>bấm để lọc trạm</small></h3>${bm.map(b=>`<div class="hb c" data-bf="${esc(b.b)}"><b>${esc(b.b)}</b><div class="tr"><i class="a" style="width:${Math.max(.5,b.pct||0)}%"></i></div><span>${b.pct==null?'–':nf0.format(b.pct)+'%'}</span><span>${b.n} trạm</span></div>`).join('')}</div></div><div class="gap"></div>
  <div class="card"><h3>Từng trạm <small id="dcF"></small><span class="r"><select id="dcSt"><option value="">Mọi trạng thái</option><option value="Đủ">Đủ</option><option value="Thiếu">Thiếu</option><option value="Chưa ${verb}">Chưa ${verb}</option><option value="over">Có ${verb} thừa</option></select></span></h3><div id="dcTT"></div></div>
  ${PP.outside.length||PP.otherV?`<div class="g2"><div class="card"><h3>Trạm ${verb} ngoài kế hoạch <small>${PP.outside.length} trạm</small></h3>${tbl('dco',[{h:'Trạm',k:'s',l:1},{h:'CN',k:'b',l:1},{h:'Giá trị',k:'v',f:x=>C(x.v)}],PP.outside,{click:x=>openStation(x.s),sk:2,h:300})}</div><div class="card"><h3>Mã ${verb} không có trong kế hoạch <small>${C(PP.otherV)}</small></h3>${tbl('dcm',[{h:'Mã',k:0,l:1},{h:'Tên hàng',l:1,v:x=>(D.names[x[0]]||[''])[0],f:x=>esc(((D.names[x[0]]||[''])[0]).slice(0,50))},{h:'Giá trị',k:1,f:x=>C(x[1])}],PP.other,{h:300})}</div></div>`:''}`;
  let bf='';const drawT=()=>{const sv=$('#dcSt').value;const rows=PP.sites.filter(s=>(!bf||s.b===bf)&&(!sv||(sv==='over'?s.over:s.st===sv)));$('#dcF').textContent=(bf?bf+' · ':'')+rows.length+' trạm';
   const cols=[{h:'Trạm',k:'s',l:1,f:x=>`<b>${esc(x.s)}</b>`},{h:'Mã tủ',k:'cab',l:1},{h:'CN',k:'b',l:1},{h:'%',k:'pct',f:x=>x.pct==null?'–':nf0.format(x.pct)+'%',cls:x=>x.pct!=null&&x.pct<100?'':''},{h:'Trạng thái',k:'st',l:1,f:x=>`<span class="tag ${x.st==='Đủ'?'ok':x.st==='Thiếu'?'warn':'err'}">${x.st}</span>`}]
    .concat(its.map(it=>({h:esc((it.n||it.codes[0]).replace(/^#\s*/,'').slice(0,16)),t:it.n,v:x=>x.a[it.i]-x.q[it.i],f:x=>x.q[it.i]||x.a[it.i]?`${nf0.format(x.a[it.i])}/${nf0.format(x.q[it.i])}`:'',cls:x=>x.a[it.i]>x.q[it.i]?'redbg':x.a[it.i]<x.q[it.i]?'mu':''})));
   $('#dcTT').innerHTML=tbl('dcs',cols,rows,{click:x=>openStation(x.s),sk:3,sd:1,h:520})};
  $('#dcSt').onchange=drawT;$$('[data-bf]').forEach(d=>d.onclick=()=>{bf=bf===d.dataset.bf?'':d.dataset.bf;$$('[data-bf]').forEach(x=>x.style.background=x.dataset.bf===bf?'var(--acc-soft)':'');drawT()});drawT()}
 else{if(!L.length){box.innerHTML=`<div class="empty"><b>${t==='w'?'Chưa có phiếu thu hồi':'Chưa có phiếu xuất'} theo quyết định này</b>${plan&&t==='w'&&!hasW?'Kế hoạch chưa có hàng recall.':''}</div>`;return}
  const a=dcActual(L),bm=Math.max(...a.brs.map(b=>b[1]),1),days=a.days.map(([d,v])=>({d,up:t==='x'?v:0,dn:t==='w'?v:0}));
  box.innerHTML=`${plan&&t==='w'&&!hasW?'<div class="al info">Kế hoạch chưa có hàng recall nên không tính %. Đây là số đã thu hồi thực tế.</div>':!plan?'<div class="al info">Quyết định này chưa có file kế hoạch nên chỉ hiện số thực tế. Nạp file kế hoạch để có % hoàn thành.</div>':''}
  <div class="k">${kpi('Giá trị '+verb,C(a.v),uName(),'o')}${kpi('Số trạm',a.sites.length)}${kpi('Số mã hàng',a.items.length)}${kpi('Số ngày có phiếu',a.days.length,'','g')}</div>
  <div class="g2"><div class="card"><h3>Theo chi nhánh</h3>${a.brs.map(([b,v])=>hbar(b,v/bm*100,C(v),'',{c:bc(b)})).join('')}</div><div class="card"><h3>Theo ngày</h3>${fig(divChart(days,200),200)}</div></div><div class="gap"></div>
  <div class="g2"><div class="card"><h3>Theo trạm</h3>${tbl('dsa',[{h:'Trạm',k:'s',l:1},{h:'CN',k:'b',l:1},{h:'Giá trị',k:'v',f:x=>C(x.v)}],a.sites,{click:x=>openStation(x.s),h:380})}</div>
  <div class="card"><h3>Theo mã hàng</h3>${tbl('dia',[{h:'Mã',k:'c',l:1},{h:'Tên hàng',l:1,v:x=>nmL(x.c),f:x=>esc((nmL(x.c)).slice(0,46))},{h:'SL',k:'q',f:x=>Q(x.q)},{h:'Giá trị',k:'v',f:x=>C(x.v)}],a.items,{h:380})}</div></div>`}
 flushFigs()}
/* ===== KẾ HOẠCH ===== */
function normDC(v){v=String(v||'').trim();if(!v)return'';const d=dcOf(v)[0];if(d&&!d.startsWith('PO'))return d;const m=/(\d{5,7})/.exec(v);if(m){const k=Object.keys(D.idx.dcs).find(k=>k.endsWith('_'+m[1]));if(k)return k;const y=/(20\d{2})/.exec(v);return(y?y[1]:new Date().getFullYear())+'_'+m[1]}return v.toUpperCase()}
async function vPlan(){const el=$('#p-plan');if(!D.idx.plans.length){el.innerHTML=emptyState('Chưa có file kế hoạch','Nạp file kế hoạch (ví dụ Annex …phase_3…xlsx) ở tab Nạp dữ liệu. Tool tự tìm cột mã tủ và dòng mã hàng; cột có chữ "recall" là kế hoạch thu hồi.','<button class="btn p" type="button" data-go="tab:imp">Nạp dữ liệu</button>');return}
 ld('Đang tính kế hoạch…');const rows=[];for(const dc of D.idx.plans){const c=await planCalc(dc);if(!c)continue;const p=c.p,X=c.X,W=c.W,px=c.PX,pw=c.PW;
  const r={dc,name:p.name,n:px.n,px:px.total,pw:pw?pw.total:null,done:px.done,part:px.part,none:px.none,out:px.outside.length,upd:p.upd,ni:p.items.length,nx:X.length,nw:W.length,from:p.from||''};
  if(!X.length&&!W.length)r.sug=(await planSugg(p)).filter(s=>s[0]!==dc).slice(0,4);rows.push(r)}ld('');
 const xMax=[...D.idx.cov.x].map(c=>c[1]).sort().slice(-1)[0];
 el.innerHTML=`<div class="al info"><b class="t">Cách tool tính:</b> dòng phiếu xuất (Export Summary) nào có <b>mã tủ/mã trạm</b> và <b>mã hàng</b> (kể cả mã tương đương) trùng với kế hoạch thì tính là đã xuất theo kế hoạch, không cần ghi số QĐ; chỉ tính phiếu từ ngày lập kế hoạch trở đi. Thu hồi tính tương tự với các mã recall. Phiếu xuất hiện có đến ngày ${xMax?vnd(xMax):'–'}.</div>
 <div class="g3">${rows.map(r=>`<div class="card"><h3><a href="#" data-go="dc:${esc(r.dc)}">${esc(r.dc)}</a><small>${esc(r.name||'')}</small>${S.admin?`<span class="r"><button class="btn s" type="button" data-rdc="${esc(r.dc)}">Đổi số QĐ</button><button class="btn s" type="button" data-cls="${esc(r.dc)}">Sửa kế hoạch</button></span>`:''}</h3>
  ${r.nx||r.nw?`<div class="ring" style="cursor:pointer" data-go="dc:${esc(r.dc)}">${ring(r.px,96)}<div><div class="mu">Xuất ra trạm · ${r.nx.toLocaleString('vi-VN')} dòng phiếu khớp${r.from?' · từ '+vnd(r.from):''}</div><b>${r.n} trạm</b> · ${r.done} đủ · ${r.part} thiếu · <span class="dn">${r.none} chưa</span><div class="mu" style="margin-top:4px">Thu hồi: ${r.pw==null?'không có kế hoạch recall':'<b>'+Math.round(r.pw)+'%</b> · '+r.nw+' dòng phiếu'}${r.out?` · <span class="dn">${r.out} trạm ngoài KH</span>`:''}</div></div></div>`
  :`<div class="al err" style="margin:0"><b class="t">Chưa có phiếu xuất nào trùng mã trạm + mã hàng của kế hoạch${r.from?' từ '+vnd(r.from):''}</b><br>Kiểm tra ngày bắt đầu tính (nút Sửa kế hoạch), hoặc nạp file Export Summary của giai đoạn thực hiện.${r.sug&&r.sug.length?`<br>Số QĐ trong file xuất có nhiều trạm trùng kế hoạch nhất: ${r.sug.map(s=>`<b>${esc(s[0])}</b> (${s[1]} trạm)`).join(', ')}${S.admin?' → bấm "Đổi số QĐ".':''}`:''}</div>`}
  <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap"><button class="btn s p" type="button" data-upd="${esc(r.dc)}">Tải kế hoạch đã cập nhật số xuất</button><button class="btn s" type="button" data-go="dc:${esc(r.dc)}">Xem chi tiết</button></div></div>`).join('')}</div><div class="gap"></div>
 <div class="card"><h3>Danh sách kế hoạch</h3>${tbl('pl',[{h:'Số quyết định',k:'dc',l:1},{h:'File',k:'name',l:1},{h:'Số trạm',k:'n'},{h:'Số mã',k:'ni'},{h:'Dòng phiếu khớp',k:'nx'},{h:'% xuất',k:'px',f:x=>x.px==null?'–':nf0.format(x.px)+'%'},{h:'% thu hồi',k:'pw',f:x=>x.pw==null?'–':nf0.format(x.pw)+'%'},{h:'Ngoài KH',k:'out'},{h:'Ngày nạp',k:'upd',f:x=>x.upd?new Date(x.upd).toLocaleDateString('vi-VN'):''}],rows,{click:x=>GO('dc:'+x.dc)})}</div>`;
 $$('[data-upd]').forEach(b=>b.onclick=()=>xlsPlanUpd(b.dataset.upd));
 $$('[data-rdc]').forEach(b=>b.onclick=()=>renameDC(b.dataset.rdc));$$('[data-cls]').forEach(b=>b.onclick=()=>editCls(b.dataset.cls))}
async function editCls(dc){const p=await loadPlan(dc);openMd(`<h3>Sửa kế hoạch – ${esc(dc)}</h3><div class="fm" style="margin-bottom:10px"><label>Ngày quyết định (chỉ tính phiếu cấp mới, thu hồi từ ngày hôm sau; để trống = mọi ngày)<input type="date" id="pfrom" value="${esc(p.from||'')}"></label></div><div class="tw" style="max-height:55vh"><table><thead><tr><th class="l">Tên hàng</th><th class="l">Mã</th><th class="l">Loại</th><th class="l">Tính %</th></tr></thead><tbody>${p.items.map((x,j)=>`<tr><td class="l">${esc(x.n)}</td><td class="l">${esc(x.codes.join(', '))}</td><td class="l"><select data-cd="${j}"><option value="x" ${x.dir==='x'?'selected':''}>Xuất</option><option value="w" ${x.dir==='w'?'selected':''}>Thu hồi</option></select></td><td class="l"><input type="checkbox" data-ce="${j}" ${x.ex?'':'checked'}></td></tr>`).join('')}</tbody></table></div><div class="act"><button class="btn" type="button" onclick="closeMd()">Hủy</button><button class="btn p" type="button" id="clsOk">Lưu</button></div>`);
 $('#clsOk').onclick=async()=>{p.from=$('#pfrom').value||'';p.dv2=1;$$('[data-cd]').forEach(x=>p.items[+x.dataset.cd].dir=x.value);$$('[data-ce]').forEach(x=>p.items[+x.dataset.ce].ex=!x.checked);p.upd=Date.now();ld('Đang lưu…');await ST.set('plan:'+dc,p);D.plans[dc]=p;ld('');closeMd();toast('Đã lưu phân loại');show(S.tab)}}
function renameDC(old){openMd(`<h3>Đổi số quyết định cho kế hoạch</h3><div class="fm"><label>Số QĐ hiện tại<input type="text" value="${esc(old)}" disabled></label><label>Số QĐ đúng (có thể gõ 392823 hoặc 2026_392823/AP-DAO_DEPT)<input type="text" id="ndc" list="dcl" value="${esc((D.plans[old]&&D.plans[old].dcn)||String(old).split(' · ')[0])}"></label><label>Ngày quyết định (chỉ tính phiếu từ ngày hôm sau)<input type="date" id="ndt" value="${esc((D.plans[old]&&D.plans[old].from)||'')}"></label><datalist id="dcl">${Object.keys(D.idx.dcs).map(k=>`<option value="${esc(k)}">`).join('')}</datalist><div class="dn" id="ndcE"></div></div><div class="act"><button class="btn" type="button" onclick="closeMd()">Hủy</button><button class="btn p" type="button" id="ndcOk">Lưu</button></div>`);
 $('#ndcOk').onclick=async()=>{const nd0=normDC($('#ndc').value);if(!nd0){$('#ndcE').textContent='Nhập số quyết định';return}const sfx=String(old).includes(' · ')?' · '+String(old).split(' · ').slice(1).join(' · '):'';const nd=nd0+sfx,dt=$('#ndt').value;
  ld('Đang lưu…');const p=await loadPlan(old);if(nd===old){p.dcn=nd0;if(dt)p.from=dt;p.upd=Date.now();await ST.set('plan:'+old,p);D.plans[old]=p;await rebuildDC();ld('');closeMd();toast('Đã lưu');show(S.tab);return}p.dc=nd;p.dcn=nd0;if(dt)p.from=dt;p.upd=Date.now();await ST.set('plan:'+nd,p);D.plans[nd]=p;await ST.del('plan:'+old);delete D.plans[old];
  D.idx.plans=D.idx.plans.filter(x=>x!==old);if(!D.idx.plans.includes(nd))D.idx.plans.push(nd);await rebuildDC();D.idx.upd=Date.now();await ST.set('idx',D.idx);ld('');closeMd();toast('Đã đổi sang '+nd);if(P3.cfg){if(P3.cfg.p3===old)P3.cfg.p3=nd;if(P3.cfg.p2===old)P3.cfg.p2=nd;p3SaveCfg().catch(()=>0)}show(S.tab)}}
/* tải file kế hoạch đã điền số đã xuất / đã thu hồi */
async function xlsPlanUpd(dc){ld('Đang tạo file…');try{const c=await planCalc(dc);const p=c.p,X=c.X,W=c.W,PX=c.PX,PW=c.PW;const wb=XLSX.utils.book_new();
const by=new Map();for(const s of PX.sites)by.set(s.s,{x:s});if(PW)for(const s of PW.sites){const o=by.get(s.s)||{};o.w=s;by.set(s.s,o)}
 const its=p.items.map((it,i)=>({...it,i}));
 const head=['Mã tủ','Trạm','Chi nhánh','% xuất','Trạng thái xuất'].concat(PW?['% thu hồi','Trạng thái thu hồi']:[]).concat(its.flatMap(it=>{const n=(it.n||it.codes[0]).replace(/^#\s*/,'');const v=it.dir==='w'?'thu':'xuất';return[n+' – KH',n+' – đã '+v,n+' – còn thiếu']}));
 const sum=['','TỔNG','','','',...(PW?['','']:[])];const tot=its.map(()=>[0,0,0]);
 const body=[...by.values()].map(({x,w})=>{const s=x||w;const row=[s.cab,s.s,s.b,x&&x.pct!=null?Math.round(x.pct*10)/10:'',x?x.st:''].concat(PW?[w&&w.pct!=null?Math.round(w.pct*10)/10:'',w?w.st:'']:[]);
  its.forEach((it,k)=>{const src=it.dir==='w'?w:x;const q=src?src.q[it.i]:0,a=src?src.a[it.i]:0;tot[k][0]+=q;tot[k][1]+=a;tot[k][2]+=Math.max(0,q-a);row.push(q,a,Math.max(0,q-a))});return row});
 tot.forEach(t=>sum.push(t[0],t[1],t[2]));
 const ws=aoaS([['KẾ HOẠCH '+dc+' – ĐÃ CẬP NHẬT SỐ XUẤT/THU HỒI TỪ PHIẾU ('+new Date().toLocaleDateString('vi-VN')+')'],['Nguồn: '+(p.name||'')+' · Đã xuất = phiếu có mã trạm/tủ + mã hàng trùng kế hoạch'+(p.from?' từ '+vnd(p.from):'')+' · % tối đa 100% mỗi mã; đã xuất lớn hơn KH là xuất thừa'],head,...body,sum]);
 ws['!cols']=[{wch:10},{wch:10},{wch:9},{wch:8},{wch:12}].concat(PW?[{wch:9},{wch:12}]:[]).concat(its.flatMap(()=>[{wch:12},{wch:12},{wch:12}]));
 XLSX.utils.book_append_sheet(wb,ws,'Ke hoach cap nhat');
 const out=[['Trạm xuất theo QĐ nhưng ngoài kế hoạch','CN','Giá trị ('+uName()+')']].concat(PX.outside.map(o=>[o.s,o.b,xv(o.v)]));XLSX.utils.book_append_sheet(wb,aoaS(out),'Ngoai ke hoach');
 const det=[['Ngày','Mã trạm/tủ trong phiếu','Trạm','CN','Mã hàng','Tên hàng','SL','Giá trị ('+uName()+')','Kho','Loại']].concat([...X.map(l=>['Xuất',l]),...W.map(l=>['Thu hồi',l])].map(([t,l])=>{const z=res(l[1],l[7])||{s:'',b:''};return[vnd(l[0]),l[1],z.s,z.b,l[2],(D.names[l[2]]||[''])[0],l[3],xv(l[4]),l[5],t]}));
 XLSX.utils.book_append_sheet(wb,aoaS(det),'Phieu khop ke hoach');
 xWrite(wb,'KeHoach_'+dc.replace(/[\/\\]/g,'-')+'_cap_nhat.xlsx')}catch(e){console.error(e);toast('Lỗi: '+e.message,5000)}finally{ld('')}}
/* ===== THỪA TÀI SẢN ===== */
async function vNorm(){const el=$('#p-norm');if(!D.norm){el.innerHTML=emptyState('Chưa có file định mức','Tab này so số lượng từng mã hàng tại trạm với định mức (ví dụ 1 tủ BBU có 3 RRU, 3 anten…). File định mức cần các cột: <b>Loại trạm</b> (theo Radio Config trong Danh sách trạm, ví dụ 2G+4G; hoặc <b>Mã trạm</b> cho định mức riêng), <b>Mã hàng</b>, <b>Định mức</b>, có thể thêm Tên hàng.','<button class="btn p" type="button" data-go="tab:imp">Nạp file định mức</button>');return}
 const sb=await loadSnap(S.B);const L=normCheck(sb)||[];const tv=L.reduce((a,x)=>a+x.v,0),ns=new Set(L.map(x=>x.s));const byC=new Map();for(const x of L){const o=byC.get(x.c)||{c:x.c,n:x.n||nmL(x.c),v:0,ex:0};o.v+=x.v;o.ex+=x.ex;byC.set(x.c,o)}const tc=[...byC.values()].sort((a,b)=>b.v-a.v).slice(0,10),m=Math.max(...tc.map(x=>x.v),1);
 el.innerHTML=`<div class="k">${kpi('Trạm vượt định mức',ns.size,'kỳ '+vnd(S.B),'w')}${kpi('Giá trị thừa',C(tv),uName(),'w')}${kpi('Số dòng định mức',D.norm.rows.length)}</div>
 <div class="card"><h3>Mã hàng thừa nhiều nhất</h3>${tc.map(x=>hbar(x.n||x.c,x.v/m*100,C(x.v),'+'+nf0.format(x.ex),{cls:'r',tipT:x.c})).join('')||'<span class="mu">Không có trạm vượt định mức</span>'}</div>
 <div class="card"><h3>Chi tiết</h3>${tbl('nm',[{h:'Trạm',k:'s',l:1},{h:'CN',k:'b',l:1},{h:'Loại',k:'cfg',l:1},{h:'Mã hàng',k:'c',l:1},{h:'Tên hàng',l:1,v:x=>x.n||nmL(x.c),f:x=>esc((x.n||nmL(x.c)).slice(0,44))},{h:'Thực tế',k:'a',f:x=>Q(x.a)},{h:'Định mức',k:'q',f:x=>Q(x.q)},{h:'Thừa',k:'ex',f:x=>`<span class="red">+${Q(x.ex)}</span>`},{h:'Giá trị thừa',k:'v',f:x=>C(x.v)}],L,{click:x=>openStation(x.s),sk:8})}</div>`}
/* ===== MÃ CHƯA GÁN ===== */
async function vUn(){const el=$('#p-un');if(!D.idx.snaps.length&&!D.idx.months.x.length){el.innerHTML=noData();return}
 ld('Đang dò mã…');const L=await unassigned();ld('');const tv=L.reduce((a,x)=>a+x.v,0);
 el.innerHTML=`<div class="al info"><b class="t">Đã tự tra:</b>Mã nào chưa có trong Danh sách trạm, Mau_Tram_Tu thì tool lấy chi nhánh theo file giao khoán (cột F)${D.gk?` – đang dùng ${R.gks.size} trạm từ file giao khoán`:' – chưa nạp file giao khoán'}. Danh sách dưới đây là mã còn lại.</div><div class="al info"><b class="t">Cách bổ sung:</b> 1) Bấm <b>Tải file bổ sung</b>. 2) Điền cột "Chi nhánh (anh điền)" (ART, CEN, NOR, NOT, OUE01, OUE02, OUE03, SUD), sửa cột "Trạm" nếu tool đoán sai. 3) Nạp lại file ở đây hoặc tab Nạp dữ liệu: tool kiểm tra, báo Đạt/Lỗi và tính lại ngay.</div>
 <div class="k">${kpi('Mã chưa gán',L.length,'','w')}${kpi('Giá trị liên quan',C(tv),uName(),'w')}${kpi('Đoán được trạm',L.filter(x=>x.s.endsWith('*')).length,'tool đoán theo ký tự đầu')}</div>
 <div class="card"><h3>Danh sách <span class="r"><button class="btn p s" type="button" id="unD">Tải file bổ sung (.xlsx)</button><label class="btn s" style="display:inline-flex;align-items:center">Nạp file đã điền<input type="file" id="unU" accept=".xlsx,.xls" hidden></label></span></h3>
 ${tbl('un',[{h:'Mã trong file',k:'raw',l:1},{h:'Trạm đoán',k:'s',l:1},{h:'CN gợi ý',k:'b',l:1,f:x=>x.b==='?'?'<span class="mu">chưa rõ</span>':esc(x.b)},{h:'Giá trị',k:'v',f:x=>C(x.v)},{h:'Số dòng',k:'n'},{h:'Xuất hiện ở',l:1,v:x=>[...x.src].join(', '),f:x=>esc([...x.src].join(', '))}],L,{sk:3})}</div>`;
 $('#unD').onclick=()=>dlSup(L);$('#unU').onchange=e=>{if(!S.admin){e.target.value='';adminLogin();return}if(e.target.files.length){show('imp');IMP.add([...e.target.files])}}}
function dlSup(L){const wb=XLSX.utils.book_new();
 const g=[['HƯỚNG DẪN BỔ SUNG MÃ TRẠM CHƯA GÁN'],[''],['1. Sheet Ma_chua_gan liệt kê các mã trạm/tủ trong file tài sản, xuất, thu hồi chưa có trong Danh sách trạm.'],['2. Điền cột "Chi nhánh (anh điền)": một trong ART, CEN, NOR, NOT, OUE01, OUE02, OUE03, SUD (hoặc NATCOM).'],['3. Cột "Trạm (anh điền)": mã trạm chuẩn (ví dụ OUE1151). Để trống thì lấy theo "Trạm đoán".'],['4. Dòng nào chưa biết thì để trống chi nhánh, tool sẽ bỏ qua dòng đó.'],['5. Lưu file, vào tool → tab Mã chưa gán → Nạp file đã điền (hoặc kéo vào tab Nạp dữ liệu). Tool báo số mã Đạt và dòng lỗi.'],['6. Mã đã bổ sung được lưu vào danh sách trạm chuẩn và áp dụng cho mọi kỳ đã nạp.']];
 XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(g),'Huong_dan');
 const a=[['Mã trong file','Trạm đoán','Chi nhánh gợi ý','Trạm (anh điền)','Chi nhánh (anh điền)','Giá trị ('+uName()+')','Xuất hiện ở']].concat(L.map(x=>[x.raw,x.s.replace(/\*$/,''),x.b==='?'?'':x.b,'','',Math.round(x.v/rt()),[...x.src].join(', ')]));
 const ws=XLSX.utils.aoa_to_sheet(a);ws['!cols']=[{wch:22},{wch:16},{wch:14},{wch:16},{wch:20},{wch:16},{wch:40}];XLSX.utils.book_append_sheet(wb,ws,'Ma_chua_gan');
 xWrite(wb,'Bo_sung_ma_tram_'+ymd(new Date())+'.xlsx')}

/* ===== GIAO KHOÁN TRẠM ===== */
/* D.gk={file,upd,rows:[[maTram,btsId,bts4g,ten,maNV,team,cn,dt]]} · D.gkmap={tenGiaoKhoan:tenTrongFileTaiSan} */
function parseGK(rs){const hi=hdrAt(rs,['station code','staff name']);const h=rs[hi].map(lc);const c=k=>h.indexOf(k);
 const ca=c('station code'),cb=c('bts id'),ce=c('bts 4g'),cn=c('staff name'),cc=c('staff code'),ct=c('team name'),cr=c('branch'),cp=c('staff phone');
 const out=[],noName=[],unk=[],brx=[];const seen=new Map(),dup=new Set();
 let nst=0;const nds=[];for(const r of rs.slice(hi+1)){const a=cl(r[ca]),b=cb>=0?cl(r[cb]):'',e=ce>=0?cl(r[ce]):'';if(!a&&!b)continue;if(/STOCK/i.test(a||b)){nst++;continue}const nm=String(r[cn]??'').replace(/\s+/g,' ').trim();
  const row=[a,b,e,nm,String(r[cc]??'').trim(),ct>=0?String(r[ct]??'').trim():'',cr>=0?NB(r[cr]):'',cp>=0?String(r[cp]??'').trim():''];
  if(!nm)noName.push(a||b);const z=gkSite(row);if(!z)unk.push(a||b);else if(z.k==='gk')nds.push(z.s);else if(row[6]&&z.b&&row[6]!==z.b&&BRS.includes(row[6]))brx.push(`${z.s} (${row[6]}→${z.b})`);
  const k=z?z.s:a;if(seen.has(k)&&seen.get(k)!==nm)dup.add(k);seen.set(k,nm);out.push(row)}
 const nv=new Set(out.map(r=>r[3]).filter(Boolean)),L=[['ok',`${out.length.toLocaleString('vi-VN')} trạm giao khoán · ${nv.size} nhân viên`+(nst?` · bỏ qua ${nst} dòng kho (STOCK)`:'')]];
 const by={};out.forEach(r=>{const z=gkSite(r);const b=z?z.b:(r[6]||'?');by[b]=(by[b]||0)+1});L.push(['ok',Object.entries(by).map(([k,v])=>k+' '+v).join(', ')]);
 if(noName.length)L.push(['warn',`${noName.length} trạm chưa có tên nhân viên (cột Q): ${noName.slice(0,8).join(', ')}`]);
 if(unk.length)L.push(['warn',`${unk.length} mã trạm không đọc được: ${unk.slice(0,8).join(', ')}`]);
 if(nds.length)L.push(['info',`${nds.length} mã trạm chưa có trong Danh sách trạm, vẫn so theo mã trong file giao khoán: ${nds.slice(0,8).join(', ')}`]);
 if(dup.size)L.push(['warn',`${dup.size} trạm giao cho 2 người trở lên: ${[...dup].slice(0,8).join(', ')}`]);
 if(brx.length)L.push(['info',`${brx.length} trạm ghi chi nhánh khác Danh sách trạm (tool lấy theo Danh sách trạm): ${brx.slice(0,6).join(', ')}`]);
 L.push(['ok','Tên nhân viên được ghép với tên người đứng tên trong file tài sản (bỏ dấu, không phân biệt thứ tự họ tên, gần đúng). Tên nào chưa ghép được thì sửa ở tab Giao khoán → Ghép tên.']);
 return{data:{rows:out},lvl:noName.length||unk.length||dup.size?'warn':'ok',L}}
function gkSite(r){for(const c of[r[0],r[1],r[2]]){if(!c)continue;const z=res(c);if(z&&z.k!=='guess'&&z.k!=='unk')return z}
 /* mã trạm trong file giao khoán là mã chuẩn: chưa có trong Danh sách trạm thì vẫn dùng, chi nhánh lấy theo file */
 const c=r[0]||r[1];if(/^[A-Z]{2,4}\d{3,4}$/.test(c)){const z=res(c);const b=BRS.includes(r[6])?r[6]:(z&&z.b!=='?'?z.b:'?');return{s:(z?z.s:c).replace(/\*$/,''),b,k:'gk'}}return null}
const gkStock=r=>/STOCK/i.test(r[0]||r[1]);
/* so tên */
const gkTok=s=>noAcc(s).replace(/[^A-Z ]+/g,' ').split(/\s+/).filter(w=>w.length>1&&!/^(MR|MME|MLLE|MRS)$/.test(w));
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const q=[i];for(let j=1;j<=n;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[n]}
function nameSim(A,B){if(!A.length||!B.length)return 0;const[s,l]=A.length<=B.length?[A,B]:[B,A];const used=new Set();let t=0;
 for(const w of s){let bi=-1,bv=0;l.forEach((x,i)=>{if(used.has(i))return;const r=w===x?1:(w.length>=4&&x.startsWith(w))||(x.length>=4&&w.startsWith(x))?.9:1-lev(w,x)/Math.max(w.length,x.length);if(r>bv){bv=r;bi=i}});if(bv>=.75){used.add(bi);t+=bv}}
 return t/Math.max(s.length,Math.min(l.length,s.length+1))}
const GKC={k:'',v:null};
function gkCalc(sn){if(!D.gk||!sn)return null;const key=sn.d+'|'+R.ver+'|'+D.gk.upd+'|'+JSON.stringify(D.gkmap||{}).length+'|'+(D.gkmapU||0);if(GKC.k===key)return GKC.v;
 const un=s=>s.replace(/\*$/,''),SBR=new Map(),M0=new Map();for(const[g,raw,v]of sn.m||[]){if(!g)continue;const z=res(raw,sn.g[raw]);if(!z)continue;const s=un(z.s);if(z.b!=='?')SBR.set(s,z.b);let o=M0.get(s);if(!o){o=new Map();M0.set(s,o)}o.set(g,(o.get(g)||0)+v)}
 const MG=new Map([...M0].map(([s,o])=>[s,[...o].sort((a,b)=>b[1]-a[1])]));const sv=new Map();for(const[raw,c,q,v]of sn.a){const z=res(raw,sn.g[raw]);if(!z)continue;const s=un(z.s);if(z.b!=='?')SBR.set(s,z.b);sv.set(s,(sv.get(s)||0)+v)}
 /* nhân viên giao khoán */
 const ST2=new Map(),EMP=new Map();
 for(const r of D.gk.rows){if(gkStock(r))continue;const z=gkSite(r);const s=z?z.s:(r[0]||r[1]);const b=z&&z.b!=='?'?z.b:(SBR.get(s)||r[6]||'?');const nm=r[3]||'(Chưa có tên)';
  let o=ST2.get(s);if(!o){o={s,b,raw:r[0]||r[1],staff:[],team:r[5],known:!!z};ST2.set(s,o)}if(!r[3]){o.noname=1;continue}if(!o.staff.includes(nm))o.staff.push(nm);
  let e=EMP.get(nm);if(!e){e={g:nm,code:r[4],team:r[5],phone:r[7],b,sites:new Set()};EMP.set(nm,e)}e.sites.add(s)}
 /* người đứng tên tài sản */
 const HOLD=new Map();for(const[s,a]of MG)for(const[g,v]of a){let h=HOLD.get(g);if(!h){h={g,t:gkTok(g),s:new Map(),v:0};HOLD.set(g,h)}h.s.set(s,v);h.v+=v}
 const keyOf=t=>[...t].sort().join(' '),HK=new Map();for(const h of HOLD.values()){const k=keyOf(h.t);if(!HK.has(k))HK.set(k,h.g)}
 const map=D.gkmap||{};
 for(const e of EMP.values()){const t=gkTok(e.g);let best=null,bs=0,ov=0;
  if(map[e.g]!=null){e.link=map[e.g]||'';e.kind=map[e.g]?'tay':'khong';e.sc=1}
  else{const ex=HK.get(keyOf(t));if(ex){e.link=ex;e.kind='khop';e.sc=1}
   else{for(const h of HOLD.values()){const sc=nameSim(t,h.t);if(sc<.5)continue;let o=0;for(const s of e.sites)if(h.s.has(s))o++;const f=sc+(o?Math.min(.25,o/e.sites.size*.5):0);if(f>bs){bs=f;best=h;ov=o}}
    if(best&&(bs>=.85||(bs>=.6&&ov>0))){e.link=best.g;e.kind='gan';e.sc=Math.min(1,bs)}else{e.link='';e.kind='chua';e.sc=0}}}
  /* gợi ý: người giữ nhiều trạm nhất trong số trạm giao */
  const cnt=new Map();for(const s of e.sites)for(const[g]of MG.get(s)||[])cnt.set(g,(cnt.get(g)||0)+1);e.sug=[...cnt].sort((a,b)=>b[1]-a[1]).slice(0,3)}
 /* so từng trạm */
 const rows=[];const linkOf=nm=>(EMP.get(nm)||{}).link||'';
 for(const o of ST2.values()){if(!inBr(o.b))continue;const hs=MG.get(o.s)||[],tv=sv.get(o.s)||0,hv=hs.reduce((a,x)=>a+x[1],0);const L=o.staff.map(linkOf).filter(Boolean);
  const mine=hs.filter(([g])=>L.includes(g)),others=hs.filter(([g])=>!L.includes(g)),ov=others.reduce((a,x)=>a+x[1],0),mv=mine.reduce((a,x)=>a+x[1],0);
  let st;if(!o.known)st='unk';else if(!o.staff.length)st='noname';else if(!hs.length)st=tv>0?'nomgr':'noas';else if(!L.length)st='nohold';else if(!mine.length)st='diff';else if(others.length)st='multi';else st='ok';
  rows.push({s:o.s,b:o.b,raw:o.raw,gk:o.staff.join(', '),link:L.join(', '),hold:hs.map(([g,v])=>g).join(', '),hs,n:hs.length,tv,hv,mv,ov,st,team:o.team})}
 /* trạm có tài sản nhưng không có trong giao khoán */
 const out=[];for(const[s,hs]of MG){if(ST2.has(s))continue;const b=SBR.get(s)||'?';if(b===TT||s.startsWith(RT)||!inBr(b))continue;const hv=hs.reduce((a,x)=>a+x[1],0);if(hv<=0)continue;
  out.push({s,b,raw:s,gk:'',link:'',hold:hs.map(([g])=>g).join(', '),hs,n:hs.length,tv:sv.get(s)||hv,hv,mv:0,ov:hv,st:'out'})}
 /* theo nhân viên */
 const emps=[];for(const e of EMP.values()){if(!inBr(e.b))continue;const mine=rows.filter(r=>r.st!=='noname'&&r.gk.split(', ').includes(e.g));const h=e.link?HOLD.get(e.link):null;
  let xn=0,xv=0;if(h)for(const[s,v]of h.s){const t=ST2.get(s);if(!t||!t.staff.some(n=>linkOf(n)===e.link)){xn++;xv+=v}}
  emps.push({g:e.g,code:e.code,team:e.team,phone:e.phone,b:e.b,link:e.link,kind:e.kind,sc:e.sc,sug:e.sug,n:e.sites.size,ok:mine.filter(r=>r.st==='ok').length,diff:mine.filter(r=>r.st==='diff'||r.st==='nohold').length,multi:mine.filter(r=>r.st==='multi').length,
   none:mine.filter(r=>r.st==='noas'||r.st==='nomgr').length,ov:mine.reduce((a,r)=>a+(r.st==='diff'||r.st==='multi'||r.st==='nohold'?r.ov:0),0),mv:mine.reduce((a,r)=>a+r.mv,0),xn,xv})}
 /* người đứng tên tài sản không có trong giao khoán */
 const linked=new Set([...EMP.values()].map(e=>e.link).filter(Boolean));const free=[...HOLD.values()].filter(h=>!linked.has(h.g)).map(h=>({g:h.g,n:h.s.size,v:h.v})).sort((a,b)=>b.v-a.v);
 const v={MG,SBR,rows,out,emps,free,holders:[...HOLD.keys()].sort((a,b)=>a.localeCompare(b,'vi'))};GKC.k=key;GKC.v=v;return v}
const GKS={t:'st',f:'bad'};
const GKST={ok:['Khớp','ok'],diff:['Khác người','err'],multi:['Nhiều người đứng tên','warn'],nomgr:['Có tài sản, chưa ghi người','warn'],noas:['Chưa có tài sản','info'],nohold:['NV giao khoán không đứng tên TS','err'],noname:['Chưa ghi tên NV giao khoán','warn'],unk:['Mã trạm lạ','info'],out:['Ngoài giao khoán','acc']};
const gkTag=s=>`<span class="tag ${GKST[s][1]}">${GKST[s][0]}</span>`;
const GKK={khop:['Khớp tên','ok'],gan:['Gần đúng','acc'],tay:['Ghép tay','info'],khong:['Không đứng tên tài sản','warn'],chua:['Chưa ghép','err']};
async function vGk(){const el=$('#p-gk');
 if(!D.gk){el.innerHTML=emptyState('Chưa có file giao khoán trạm','Nạp file giao khoán (ListStation…xls): mã trạm cột A, B; tên nhân viên cột Q. Tool so người được giao khoán với người đang đứng tên tài sản tại từng trạm và cảnh báo trạm lệch.','<button class="btn p" type="button" data-go="tab:imp">Nạp file giao khoán</button>');return}
 const sb=await loadSnap(S.B);if(!sb){el.innerHTML=noData();return}ld('Đang so giao khoán…');const G=gkCalc(sb);ld('');
 const R0=G.rows,cnt=k=>R0.filter(r=>r.st===k).length,val=k=>R0.filter(r=>r.st===k).reduce((a,r)=>a+r.ov,0);
 const nd=cnt('diff'),nm=cnt('multi'),nh=cnt('nohold'),nch=G.emps.filter(e=>e.kind==='chua').length;
 el.innerHTML=`${nd||nm||nh?`<div class="al err"><b class="t dn">Cảnh báo lệch giao khoán</b>${nd} trạm người đứng tên tài sản khác người được giao (${C(val('diff'))}) · ${nh} trạm giao cho nhân viên không đứng tên tài sản nào (${C(val('nohold'))}) · ${nm} trạm có thêm người khác đứng tên (${C(val('multi'))})${G.out.length?` · ${G.out.length} trạm có tài sản nhưng không có trong giao khoán`:''}</div>`:`<div class="al ok"><b class="t">Khớp giao khoán</b>Không có trạm lệch người đứng tên.</div>`}
 ${nch?`<div class="al warn"><b class="t wa">${nch} nhân viên giao khoán không tìm thấy tên trong file tài sản</b>Tool coi là chưa đứng tên tài sản nào. Nếu thực ra tên viết khác, vào <a href="#" id="gkGo">Ghép tên</a> chọn tên tương ứng, tool tính lại ngay.</div>`:''}
 <div class="k">${kpi('Trạm giao khoán',R0.length,D.gk.rows.length+' dòng · '+G.emps.length+' nhân viên')}${kpi('Khớp',cnt('ok'),R0.length?nf0.format(cnt('ok')/R0.length*100)+'%':'','g')}${kpi('Khác người',nd,C(val('diff')),'w')}${kpi('NV giao khoán không đứng tên TS',nh,C(val('nohold')),'w')}${kpi('Nhiều người đứng tên',nm,C(val('multi')),'o')}${kpi('Chưa có tài sản / chưa ghi người',cnt('noas')+cnt('nomgr'),cnt('noname')?cnt('noname')+' trạm chưa ghi tên NV':'')}${kpi('Có tài sản ngoài giao khoán',G.out.length,C(G.out.reduce((a,r)=>a+r.hv,0)),'w')}</div>
 <div class="card"><h3>So giao khoán với người đứng tên tài sản <small>kỳ ${vnd(S.B)} · file ${esc(D.gk.file||'')}</small><span class="r"><button class="btn s p" type="button" id="gkX">Xuất Excel</button></span></h3>
 <div class="sub"><button type="button" data-t="st" class="${GKS.t==='st'?'on':''}">Theo trạm</button><button type="button" data-t="nv" class="${GKS.t==='nv'?'on':''}">Theo nhân viên</button><button type="button" data-t="map" class="${GKS.t==='map'?'on':''}">Ghép tên ${nch?`<span class="tag err">${nch}</span>`:''}</button></div><div id="gkB"></div></div>`;
 $$('#p-gk .sub button').forEach(b=>b.onclick=()=>{GKS.t=b.dataset.t;vGk()});$('#gkX').onclick=()=>xlsGk(G);if($('#gkGo'))$('#gkGo').onclick=e=>{e.preventDefault();GKS.t='map';vGk()};
 const box=$('#gkB');
 if(GKS.t==='st'){const F={bad:r=>r.st==='diff'||r.st==='multi'||r.st==='nohold',diff:r=>r.st==='diff',nohold:r=>r.st==='nohold',multi:r=>r.st==='multi',none:r=>r.st==='noas'||r.st==='nomgr',nolink:r=>r.st==='unk'||r.st==='noname',ok:r=>r.st==='ok',out:r=>r.st==='out',all:()=>true};
  const L=GKS.f==='out'||GKS.f==='all'?R0.concat(G.out).filter(F[GKS.f]):R0.filter(F[GKS.f]);
  box.innerHTML=`<div style="margin-bottom:8px"><select id="gkF">${[['bad','Tất cả trạm lệch'],['diff','Khác người'],['nohold','NV giao khoán không đứng tên TS'],['multi','Nhiều người đứng tên'],['none','Chưa có tài sản / chưa ghi người'],['nolink','Chưa ghi tên NV, mã trạm lạ'],['out','Có tài sản ngoài giao khoán'],['ok','Khớp'],['all','Tất cả']].map(([k,t])=>`<option value="${k}" ${GKS.f===k?'selected':''}>${t}</option>`).join('')}</select> <span class="mu">${L.length.toLocaleString('vi-VN')} trạm · bấm dòng để xem tài sản trạm</span></div>
  ${tbl('gks',[{h:'Trạm',k:'s',l:1},{h:'CN',k:'b',l:1},{h:'Trạng thái',l:1,v:x=>GKST[x.st][0],f:x=>gkTag(x.st)},{h:'Giao khoán cho',k:'gk',l:1,f:x=>x.gk?`<a href="#" data-gke="${esc(x.gk.split(', ')[0])}">${esc(x.gk)}</a>`:'<span class="mu">–</span>'},{h:'Đang đứng tên tài sản',k:'hold',l:1,f:x=>x.hs.map(([g,v])=>`<span class="${x.link.split(', ').includes(g)?'':'red'}">${esc(g)}</span> <span class="mu">${C(v)}</span>`).join('<br>')||'<span class="mu">–</span>'},{h:'Giá trị người khác giữ',k:'ov',f:x=>x.ov?`<b class="${x.st==='out'?'':'red'}">${C(x.ov)}</b>`:''},{h:'Tổng tài sản trạm',k:'tv',f:x=>C(x.tv)}],L,{click:x=>openStation(x.s),sk:5})}`;
  $('#gkF').onchange=e=>{GKS.f=e.target.value;vGk()}}
 else if(GKS.t==='nv'){box.innerHTML=tbl('gkn',[{h:'Nhân viên giao khoán',k:'g',l:1},{h:'Mã NV',k:'code',l:1},{h:'Đội',k:'team',l:1},{h:'Tên trong file tài sản',k:'link',l:1,f:x=>x.link?esc(x.link)+(x.kind==='gan'?` <span class="tag acc">${nf0.format(x.sc*100)}%</span>`:''):`<span class="tag ${GKK[x.kind][1]}">${GKK[x.kind][0]}</span>`},{h:'Trạm được giao',k:'n'},{h:'Khớp',k:'ok'},{h:'Khác người',k:'diff',f:x=>x.diff?`<b class="red">${x.diff}</b>`:''},{h:'Nhiều người',k:'multi',f:x=>x.multi||''},{h:'Chưa có TS',k:'none',f:x=>x.none||''},{h:'Người khác giữ',k:'ov',f:x=>x.ov?`<span class="red">${C(x.ov)}</span>`:''},{h:'Đứng tên ngoài trạm giao',k:'xn',t:'Số trạm nhân viên đang đứng tên tài sản nhưng không được giao khoán',f:x=>x.xn?`<span class="red">${x.xn}</span> · ${C(x.xv)}`:''}],G.emps,{click:x=>openGkEmp(x.g),sk:9})}
 else{const dl=`<datalist id="gkDL">${G.holders.map(h=>`<option value="${esc(h)}">`).join('')}</datalist>`;const L=[...G.emps].sort((a,b)=>(a.kind==='chua'?0:a.kind==='gan'?1:2)-(b.kind==='chua'?0:b.kind==='gan'?1:2)||b.n-a.n);
  box.innerHTML=`<p class="mu" style="margin:0 0 8px">Tên trong file giao khoán và file tài sản viết khác nhau (dấu, thứ tự họ tên, chính tả). Tool tự ghép: <b>Khớp tên</b> = giống hệt khi bỏ dấu và đảo thứ tự; <b>Gần đúng</b> = giống phần lớn và có đứng tên tài sản ở trạm được giao. Kiểm tra cột "Gần đúng", chọn tên cho dòng "Chưa ghép" (gõ để tìm), hoặc chọn "Không đứng tên tài sản" nếu người này không có tên trong file tài sản.${S.admin?'':' <b>Đăng nhập admin để lưu.</b>'}</p>${dl}
  <div class="tw" style="max-height:560px"><table><thead><tr><th class="l">Nhân viên giao khoán</th><th class="l">CN</th><th>Số trạm</th><th class="l">Tình trạng</th><th class="l">Tên trong file tài sản</th><th class="l">Gợi ý (người giữ nhiều trạm được giao)</th></tr></thead><tbody>
  ${L.map((e,i)=>`<tr><td class="l"><b>${esc(e.g)}</b><br><span class="mu">${esc(e.code||'')} ${esc(e.team||'')}</span></td><td class="l">${esc(e.b)}</td><td>${e.n}</td><td class="l"><span class="tag ${GKK[e.kind][1]}">${GKK[e.kind][0]}${e.kind==='gan'?' '+nf0.format(e.sc*100)+'%':''}</span></td>
   <td class="l"><input type="text" list="gkDL" data-gkm="${i}" value="${esc(e.kind==='khong'?'':e.link)}" placeholder="${e.kind==='khong'?'không đứng tên tài sản':'gõ tên…'}" style="width:230px" ${S.admin?'':'disabled'}> <label class="mu" style="white-space:nowrap"><input type="checkbox" data-gkn="${i}" ${e.kind==='khong'?'checked':''} ${S.admin?'':'disabled'}> Không đứng tên</label></td>
   <td class="l">${e.sug.map(([g,n])=>`<span class="chip" ${S.admin?`data-gks="${i}" data-v="${esc(g)}"`:''}>${esc(g)} · ${n}/${e.n}</span>`).join(' ')||'<span class="mu">–</span>'}</td></tr>`).join('')}</tbody></table></div>
  ${S.admin?`<div style="display:flex;gap:8px;margin-top:10px"><button class="btn p" type="button" id="gkSave">Lưu ghép tên</button><button class="btn" type="button" id="gkAuto">Bỏ ghép tay, để tool tự ghép lại</button></div>`:''}`;
  $$('[data-gks]').forEach(c=>c.onclick=()=>{const x=$(`[data-gkm="${c.dataset.gks}"]`);x.value=c.dataset.v;$(`[data-gkn="${c.dataset.gks}"]`).checked=false});
  if(S.admin){$('#gkSave').onclick=async()=>{const m={...(D.gkmap||{})};let n=0;L.forEach((e,i)=>{const v=$(`[data-gkm="${i}"]`).value.trim(),no=$(`[data-gkn="${i}"]`).checked;
     if(no){if(m[e.g]!==''){m[e.g]='';n++}}else if(v&&v!==e.link){m[e.g]=v;n++}else if(v&&e.kind==='tay'){m[e.g]=v}else if(!v&&e.kind==='tay'){delete m[e.g];n++}});
    const bad=Object.values(m).filter(v=>v&&!G.holders.includes(v));if(bad.length){toast('Tên không có trong file tài sản: '+bad.slice(0,3).join(', '),5000);return}
    await gkSaveMap(m);toast('Đã lưu '+n+' thay đổi ghép tên');vGk()};
   $('#gkAuto').onclick=async()=>{await gkSaveMap({});toast('Đã bỏ ghép tay');vGk()}}}
 $$('[data-gke]').forEach(a=>a.onclick=e=>{e.preventDefault();e.stopPropagation();openGkEmp(a.dataset.gke)});flushFigs()}
async function gkSaveMap(m){D.gkmap=m;D.gkmapU=Date.now();GKC.k='';await ST.set('gkmap',m)}
async function openGkEmp(g){const sb=await loadSnap(S.B);const G=gkCalc(sb);const e=G&&G.emps.find(x=>x.g===g);if(!e){toast('Không thấy '+g);return}
 const mine=G.rows.filter(r=>r.gk.split(', ').includes(g));const xs=[];if(e.link)for(const[s,hs]of G.MG){const h=hs.find(x=>x[0]===e.link);if(h&&!mine.some(r=>r.s===s)){xs.push({s,b:G.SBR.get(s)||'',v:h[1],gk:(G.rows.find(r=>r.s===s)||{}).gk||''})}}
 openDr(`<h2>${esc(g)}</h2><p class="mu" style="margin:0 0 6px">${esc(e.b)} · ${esc(e.team||'')} · Mã NV ${esc(e.code||'–')}${e.phone?' · ĐT '+esc(e.phone):''}<br>Tên trong file tài sản: ${e.link?`<a href="#" data-go="emp:${esc(e.link)}"><b>${esc(e.link)}</b></a>`:`<span class="tag ${GKK[e.kind][1]}">${GKK[e.kind][0]}</span>`}</p>
 <div class="k">${kpi('Trạm được giao',e.n,'','o')}${kpi('Khớp',e.ok,'','g')}${kpi('Khác người',e.diff,C(e.ov),'w')}${kpi('Đứng tên ngoài trạm giao',xs.length,C(xs.reduce((a,x)=>a+x.v,0)),'w')}</div>
 <div class="card"><h3>Trạm được giao khoán</h3>${tbl('gke',[{h:'Trạm',k:'s',l:1},{h:'CN',k:'b',l:1},{h:'Trạng thái',l:1,v:x=>GKST[x.st][0],f:x=>gkTag(x.st)},{h:'Đang đứng tên',k:'hold',l:1,f:x=>x.hs.map(([n,v])=>`<span class="${x.link.split(', ').includes(n)?'':'red'}">${esc(n)}</span> <span class="mu">${C(v)}</span>`).join('<br>')||'<span class="mu">–</span>'},{h:'Tổng tài sản trạm',k:'tv',f:x=>C(x.tv)}],mine,{click:x=>openStation(x.s),sk:4,h:380})}</div>
 ${xs.length?`<div class="card"><h3>Đang đứng tên tài sản ở trạm không được giao <small>${xs.length} trạm</small></h3>${tbl('gkx',[{h:'Trạm',k:'s',l:1},{h:'CN',k:'b',l:1},{h:'Giá trị đứng tên',k:'v',f:x=>`<span class="red">${C(x.v)}</span>`},{h:'Giao khoán cho',k:'gk',l:1,f:x=>esc(x.gk||'–')}],xs,{click:x=>openStation(x.s),sk:2,h:320})}</div>`:''}`)}
function xlsGk(G){const wb=XLSX.utils.book_new(),u=uName(),L=GKST;
 const st=r=>[r.s,r.b,L[r.st][0],r.gk,r.link,r.hs.map(([g,v])=>g+' ('+xv(v)+')').join('; '),xv(r.ov),xv(r.tv)];const H=['Trạm','CN','Trạng thái','Giao khoán cho','Tên trong file tài sản','Đang đứng tên tài sản ('+u+')','Giá trị người khác giữ ('+u+')','Tổng tài sản trạm ('+u+')'];
 {const A=[H].concat(G.rows.map(st));const sm=sumAoa(A,[1,2],[6,7],'Số trạm');addSheet(wb,'Tong hop',sm,[10,22,10,18,18])}
 addSheet(wb,'Lech',[['TRẠM LỆCH GIAO KHOÁN – kỳ '+vnd(S.B)],H].concat(G.rows.filter(r=>r.st==='diff'||r.st==='multi'||r.st==='nohold').sort((a,b)=>b.ov-a.ov).map(st)),[12,8,20,26,26,50,16,16]);
 addSheet(wb,'Ngoai giao khoan',[H].concat(G.out.sort((a,b)=>b.hv-a.hv).map(st)),[12,8,20,10,10,50,16,16]);
 addSheet(wb,'Tat ca tram',[H].concat(G.rows.map(st)),[12,8,20,26,26,50,16,16]);
 addSheet(wb,'Nhan vien',[['Nhân viên giao khoán','Mã NV','Đội','CN','Tên trong file tài sản','Cách ghép','Trạm được giao','Khớp','Khác người','Nhiều người','Chưa có TS','Người khác giữ ('+u+')','Số trạm đứng tên ngoài giao','Giá trị ngoài giao ('+u+')']].concat(G.emps.map(e=>[e.g,e.code,e.team,e.b,e.link,GKK[e.kind][0],e.n,e.ok,e.diff,e.multi,e.none,xv(e.ov),e.xn,xv(e.xv)])),[26,8,18,8,26,14,8,8,8,8,8,14,10,14]);
 addSheet(wb,'Nguoi giu TS khong giao',[['Người đứng tên tài sản không có trong giao khoán','Số trạm','Giá trị ('+u+')']].concat(G.free.map(f=>[f.g,f.n,xv(f.v)])),[40,10,16]);
 xWrite(wb,'GiaoKhoan_'+(S.B||'')+'_'+u+'.xlsx')}
/* dòng cảnh báo ở Tổng quan */
function gkAlert(sb){if(!D.gk||!sb)return'';const G=gkCalc(sb);if(!G)return'';const d=G.rows.filter(r=>r.st==='diff'||r.st==='nohold'),m=G.rows.filter(r=>r.st==='multi');if(!d.length&&!m.length)return'';
 return`<div class="al warn"><b class="t wa">Giao khoán: ${d.length} trạm khác người đứng tên, ${m.length} trạm nhiều người</b>${d.sort((a,b)=>b.ov-a.ov).slice(0,5).map(r=>`<span class="chip" data-go="st:${esc(r.s)}" data-tip="${esc('Giao: '+r.gk+' · Đứng tên: '+r.hold)}">${esc(r.s)} <b class="dn">${C(r.ov)}</b></span>`).join('')}<a href="#" data-go="tab:gk" class="mu">xem tab Giao khoán</a></div>`}

/* ===== BÁO CÁO ĐIỀU HÀNH (chỉ admin) ===== */
/* [mã nội bộ, diễn giải, màu, việc cần làm, tên ngắn dùng làm tiêu đề cột] – mã nội bộ không hiện cho người đọc */
const CAUSE=[['C2','Một người đứng tên quá nhiều trạm không được giao','#E0533D','Chuyển tài sản về nhân viên giao khoán từng trạm','Đứng tên quá nhiều trạm'],
 ['C5','Nhiều người cùng đứng tên một trạm','#F26F21','Gom tài sản về một người giao khoán','Nhiều người đứng tên'],
 ['C1','Nhân viên giao khoán chưa đứng tên tài sản nào','#8E5BD0','Cập nhật tên nhân viên trên hệ thống, bàn giao tài sản','Nhân viên giao khoán chưa đứng tên'],
 ['C4','Đổi giao khoán nhưng chưa chuyển tài sản','#2F80ED','Lập biên bản bàn giao giữa hai nhân viên','Đổi giao khoán chưa chuyển tài sản'],
 ['C3','Người đứng tên không còn trong danh sách giao khoán','#5E6779','Thu hồi, bàn giao lại cho nhân viên giao khoán','Người đứng tên ngoài giao khoán'],
 ['C6','Trạm có tài sản nhưng chưa giao khoán','#13A37F','Bổ sung trạm vào danh sách giao khoán','Trạm chưa giao khoán']];
const CMAP=new Map(CAUSE.map(c=>[c[0],c]));const cN=c=>CMAP.get(c)[4];
const CORD=Object.fromEntries(CAUSE.map((c,i)=>[c[0],i]));
const bcSort=L=>[...L].sort((a,b)=>CORD[a.c]-CORD[b.c]||b.ov-a.ov);
const bcThr=()=>+S.cfg.gkThr>0?+S.cfg.gkThr:20;
/* xếp mỗi trạm sai vào 1 nguyên nhân + thống kê người đứng tên */
function gkCause(G){if(!G)return null;const thr=bcThr();if(G.cz&&G.cz.thr===thr)return G.cz;
 const bySite=new Map(G.rows.map(r=>[r.s,r])),linked=new Set(G.emps.map(e=>e.link).filter(Boolean));
 const H=new Map();for(const[s,hs]of G.MG){const r=bySite.get(s);const L=r?r.link.split(', '):[];const b=G.SBR.get(s)||'?';
  for(const[g,v]of hs){const o=H.get(g)||{g,n:0,na:0,nx:0,v:0,vx:0,b:{}};o.n++;o.v+=v;o.b[b]=(o.b[b]||0)+1;if(L.includes(g))o.na++;else{o.nx++;o.vx+=v}H.set(g,o)}}
 for(const o of H.values()){o.gk=linked.has(o.g);const e=G.emps.find(x=>x.link===o.g);o.ng=e?e.n:0}
 const all=[];for(const r of G.rows.concat(G.out)){let c=null;
  if(r.st==='multi')c='C5';else if(r.st==='out')c='C6';else if(r.st==='diff'||r.st==='nohold'){const h=r.hs[0][0];if((H.get(h)||{nx:0}).nx>=thr)c='C2';else if(r.st==='nohold')c='C1';else c=linked.has(h)?'C4':'C3'}
  r.c=c;if(c)all.push(r)}
 const B={};for(const b of BRS)B[b]={b,gk:0,ok:0,bad:0,v:0,tv:0,c:{},h:{},rows:[]};
 for(const r of G.rows.concat(G.out)){const o=B[r.b];if(!o)continue;if(r.st!=='out'){o.gk++;o.tv+=r.tv}if(r.st==='ok')o.ok++;if(!r.c)continue;o.rows.push(r);const x=o.c[r.c]||(o.c[r.c]=[0,0]);x[0]++;x[1]+=r.ov;if(r.st!=='out'){o.bad++;o.v+=r.ov}const h=r.hs[0]&&r.hs[0][0];if(h&&r.c!=='C1')o.h[h]=(o.h[h]||0)+1}
 const T={gk:0,ok:0,bad:0,v:0,tv:0,c:{}};for(const o of Object.values(B)){for(const k of['gk','ok','bad','v','tv'])T[k]+=o[k];for(const k in o.c){const x=T.c[k]||(T.c[k]=[0,0]);x[0]+=o.c[k][0];x[1]+=o.c[k][1]}}
 const many=[...H.values()].filter(o=>o.n>=thr||o.nx>=thr).sort((a,b)=>b.n-a.n);
 G.cz={thr,B,T,many,all,H};return G.cz}
const rate=o=>o.gk?o.bad/o.gk*100:0;
const brTop=o=>Object.entries(o.b).sort((a,b)=>b[1]-a[1]);
const BCF={t:'pt',cn:''};
/* ngôn ngữ văn bản (tờ trình, thông báo, file gửi chi nhánh): vi / en / ht */
let DLG=(()=>{try{return localStorage.getItem('tts_doclg')||S.lang||'vi'}catch(e){return S.lang||'vi'}})();
const L3=(v,e,h)=>DLG==='en'?e:DLG==='ht'?h:v;
const DLOC={vi:'vi-VN',en:'en-US',ht:'fr-FR'};let dn0=nf0,dn1=nf1,dn2=nf2;
const fmtDoc=()=>{const l=DLOC[DLG]||'vi-VN';dn0=new Intl.NumberFormat(l,{maximumFractionDigits:0});dn1=new Intl.NumberFormat(l,{maximumFractionDigits:1});dn2=new Intl.NumberFormat(l,{maximumFractionDigits:2})};
const fmtVi=()=>{dn0=nf0;dn1=nf1;dn2=nf2};
const bkL=k=>(DLG==='vi'||/^(han|so|show)/.test(k))?k:k+'_'+DLG;
const dlgSel=()=>`<label class="mu dlg">Ngôn ngữ văn bản <select id="dlg">${[['vi','Tiếng Việt'],['en','English'],['ht','Kreyòl ayisyen']].map(([k,t])=>`<option value="${k}" ${DLG===k?'selected':''}>${t}</option>`).join('')}</select></label>`;
const dlgBind=()=>{const x=$('#dlg');if(x)x.onchange=()=>{DLG=x.value;try{localStorage.setItem('tts_doclg',DLG)}catch(e){}BCD=null;vBc()}};
const DOCT=[['CỘNG HOÀ HAITI','REPUBLIC OF HAITI','REPIBLIK DAYITI'],['Tự do – Bình đẳng – Bác ái','Liberty – Equality – Fraternity','Libète – Egalite – Fratènite'],['PHÊ DUYỆT','APPROVAL','APWOBASYON'],['TỜ TRÌNH','SUBMISSION','RAPÒ POU APWOBASYON'],['THÔNG BÁO','NOTICE','AVI'],['Kính gửi:','To:','Pou:'],['Số:','Ref. No.:','Nimewo:'],['Nơi nhận:','Distribution:','Destinatè:'],['Đơn vị tính:','Unit:','Inite:'],['PHỤ LỤC','APPENDIX','ANÈKS'],
 ['I. KẾT QUẢ ĐỐI SOÁT','I. RECONCILIATION RESULTS','I. REZILTA RAPWOCHMAN'],['I. KẾT QUẢ','I. RESULTS','I. REZILTA'],['II. ĐÁNH GIÁ','II. ASSESSMENT','II. EVALYASYON'],['III. GIẢI PHÁP VÀ PHÂN CÔNG THỰC HIỆN','III. SOLUTIONS AND RESPONSIBILITIES','III. SOLISYON AK REPATISYON TRAVAY'],['IV. KIẾN NGHỊ, ĐỀ XUẤT','IV. RECOMMENDATIONS','IV. REKÒMANDASYON'],['III. YÊU CẦU CHI NHÁNH THỰC HIỆN','III. ACTIONS REQUIRED FROM THE BRANCH','III. SA BRANCH LAN DWE FÈ'],['IV. THỜI HẠN VÀ BÁO CÁO KẾT QUẢ','IV. DEADLINE AND REPORTING','IV. DAT LIMIT AK RAPÒ REZILTA'],
 ['Tài sản tại trạm theo chi nhánh','Site assets by branch','Byen sou sit pa branch'],['Tài sản tại trạm của chi nhánh','Branch site assets','Byen sou sit branch lan'],['Tài sản tại trạm','Site assets','Byen sou sit'],['Tiến độ thực hiện quyết định theo kế hoạch','Progress of decisions against plan','Pwogrè desizyon yo dapre plan an'],['Đối soát giao khoán trạm theo chi nhánh','Site assignment reconciliation by branch','Rapwochman asiyasyon sit pa branch'],['Đối soát giao khoán trạm','Site assignment reconciliation','Rapwochman asiyasyon sit'],['Số trạm sai theo nguyên nhân và chi nhánh','Mismatched sites by cause and branch','Sit ki pa kòrèk pa koz ak pa branch'],['Nguyên nhân sai giao khoán','Causes of assignment mismatch','Koz erè asiyasyon'],
 ['Trạm được giao khoán (đứng tên/được giao)','Assigned sites (held/assigned)','Sit asiyen (sou non/asiyen)'],['Trạm có tài sản chưa giao khoán','Sites with assets not assigned','Sit ki gen byen men pa asiyen'],['Số trạm tăng đột biến','Sites with sharp increase','Sit ki monte sevè'],['Tổng giá trị tăng','Total increase','Total ogmantasyon'],['Trạm tăng nhiều nhất','Largest increase','Sit ki monte plis'],['Giá trị tăng','Increase','Ogmantasyon'],['Số trạm kế hoạch','Planned sites','Sit planifye'],['Đã xuất đủ','Fully issued','Livre nèt'],['Xuất còn thiếu','Partially issued','Livre an pati'],['Chưa xuất','Not issued','Poko livre'],['Tỷ lệ xuất','Issue rate','To livrezon'],['Tỷ lệ thu hồi','Recall rate','To rekiperasyon'],
 ['Tỷ lệ sai giao khoán','Assignment error rate','To erè asiyasyon'],['Số trạm giao khoán','Assigned sites','Sit asiyen'],['Giá trị đứng tên sai','Value under wrong holder','Valè sou move non'],['Số trạm tại chi nhánh','Sites in the branch','Sit nan branch lan'],['Nhân viên đứng tên','Holder','Moun ki gen non an'],['Chi nhánh (số trạm)','Branch (sites)','Branch (sit)'],['Tổng số trạm đứng tên','Total sites held','Total sit sou non li'],['Trạm không được giao','Sites not assigned to holder','Sit ki pa asiyen ba li'],['Giá trị đứng tên','Value held','Valè sou non li'],['Giao khoán cho','Assigned to','Asiyen bay'],['Đang đứng tên','Current holder','Moun ki gen non an kounye a'],['Giá trị sai','Value at issue','Valè ki an kòz'],['Người quản lý','Manager','Responsab'],['Việc cần làm','Action required','Aksyon pou fè'],['Quyết định','Decision','Desizyon'],['Chỉ tiêu','Indicator','Endikatè'],
 ['Tăng giảm','Change','Varyasyon'],['Kỳ trước','Previous period','Peryòd anvan'],['Kỳ này','Current period','Peryòd aktyèl'],['Toàn mạng','Whole network','Tout rezo a'],['Chi nhánh','Branch','Branch'],['Nguyên nhân','Cause','Koz'],['Số trạm','Sites','Sit'],['Tỷ lệ','Share','Pousantaj'],['Giá trị','Value','Valè'],['Không có','None','Pa genyen'],['Cộng','Total','Total'],['Đúng','Correct','Kòrèk'],['Sai','Mismatched','Pa kòrèk'],['STT','No.','Nº'],['Trạm','Site','Sit'],['Tăng','Increase','Ogmantasyon'],['Tuyến','Route','Wout'],
 ['Không có trạm tăng vượt ngưỡng.','No site increased beyond the threshold.','Pa gen sit ki depase limit la.'],['Chưa có kỳ trước để so sánh.','No previous period to compare.','Pa gen peryòd anvan pou konpare.'],['Chưa có kế hoạch nào được nạp.','No plan has been loaded.','Poko gen plan ki chaje.'],['Chi nhánh không có trạm tăng vượt ngưỡng.','The branch has no site above the threshold.','Branch lan pa gen sit ki depase limit la.'],
 ['Một người đứng tên quá nhiều trạm không được giao','One person holds assets at many non-assigned sites','Yon moun gen byen nan anpil sit ki pa asiyen ba li'],['Chuyển tài sản về nhân viên giao khoán từng trạm','Transfer assets to the assigned staff of each site','Transfere byen yo bay anplwaye ki asiyen nan chak sit'],['Đứng tên quá nhiều trạm','Holds too many sites','Gen twòp sit sou non li'],
 ['Nhiều người cùng đứng tên một trạm','Several holders at one site','Plizyè moun gen byen nan yon sèl sit'],['Gom tài sản về một người giao khoán','Consolidate assets under one assigned person','Mete tout byen yo sou yon sèl moun ki asiyen'],['Nhiều người đứng tên','Several holders','Plizyè moun'],
 ['Nhân viên giao khoán chưa đứng tên tài sản nào','Assigned staff holds no assets','Anplwaye asiyen an pa gen okenn byen sou non li'],['Cập nhật tên nhân viên trên hệ thống, bàn giao tài sản','Update the staff name in the system and hand over assets','Mete non anplwaye a ajou nan sistèm nan epi remèt byen yo'],['Nhân viên giao khoán chưa đứng tên','Assigned staff holds nothing','Anplwaye asiyen pa gen anyen'],
 ['Đổi giao khoán nhưng chưa chuyển tài sản','Reassigned but assets not transferred','Asiyasyon chanje men byen yo pa transfere'],['Lập biên bản bàn giao giữa hai nhân viên','Draw up a handover record between the two staff','Fè yon pwosè-vèbal remiz ant de anplwaye yo'],['Đổi giao khoán chưa chuyển tài sản','Reassigned, not transferred','Chanje asiyasyon, pa transfere'],
 ['Người đứng tên không còn trong danh sách giao khoán','Holder no longer on the assignment list','Moun ki gen non an pa sou lis asiyasyon an ankò'],['Thu hồi, bàn giao lại cho nhân viên giao khoán','Recover and hand over to the assigned staff','Rekipere epi remèt bay anplwaye ki asiyen an'],['Người đứng tên ngoài giao khoán','Holder outside assignment','Moun andeyò asiyasyon'],
 ['Trạm có tài sản nhưng chưa giao khoán','Site with assets but not assigned','Sit ki gen byen men ki pa asiyen'],['Bổ sung trạm vào danh sách giao khoán','Add the site to the assignment list','Ajoute sit la nan lis asiyasyon an'],['Trạm chưa giao khoán','Site not assigned','Sit pa asiyen'],
 ['Kính trình Tổng Giám đốc xem xét, phê duyệt./.','Respectfully submitted to the Chief Executive Officer for review and approval.','Nou soumèt rapò sa a bay Direktè Jeneral la pou li egzamine epi apwouve l.']];
const DOCRX={};
function docTr(html){if(DLG==='vi')return html;const li=DLG==='en'?1:2;let R=DOCRX[DLG];if(!R){const m=new Map(DOCT.map(x=>[x[0],x[li]]));const alts=[...m.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));R=DOCRX[DLG]={m,rx:new RegExp('(?<![\\p{L}])('+alts.join('|')+')(?![\\p{L}])','gu')}}
 return html.replace(/>([^<]+)</g,(a,t)=>'>'+t.replace(R.rx,x=>R.m.get(x)||x)+'<')}
const docTrS=v=>typeof v==='string'?docTr('>'+v+'<').slice(1,-1):v;
const bcStack=o=>{const n=Object.values(o.c).reduce((a,x)=>a+x[0],0)||1;return`<div class="cst">${CAUSE.filter(c=>o.c[c[0]]).map(c=>`<i style="width:${o.c[c[0]][0]/n*100}%;background:${c[2]}" data-tip="${esc(c[4]+': '+o.c[c[0]][0]+' trạm')}"></i>`).join('')}</div>`};
const rcol=p=>p>=50?'#E0533D':p>=30?'#F26F21':'#13A37F';
const cDot=c=>`<i class="cdot" style="background:${CMAP.get(c)[2]}"></i>`;
async function vBc(){const el=$('#p-bc');fmtVi();
 if(!S.admin){el.innerHTML=emptyState('Báo cáo điều hành chỉ dành cho admin','Đăng nhập admin để xem phân tích nguyên nhân, lập tờ trình và tải file gửi chi nhánh.','<button class="btn p" type="button" id="bcLg">Đăng nhập admin</button>');$('#bcLg').onclick=()=>adminLogin(()=>vBc());return}
 if(!D.gk){el.innerHTML=emptyState('Chưa có file giao khoán','Báo cáo điều hành phân tích nguyên nhân sai giao khoán, cần nạp file giao khoán trạm trước.','<button class="btn p" type="button" data-go="tab:imp">Nạp file giao khoán</button>');return}
 const sb=await loadSnap(S.B);if(!sb){el.innerHTML=noData();return}ld('Đang lập báo cáo…');const G=gkCalc(sb),Z=gkCause(G);ld('');
 el.innerHTML=`<div class="sub"><button type="button" data-t="pt" class="${BCF.t==='pt'?'on':''}">1. Phân tích nguyên nhân</button><button type="button" data-t="tt" class="${BCF.t==='tt'?'on':''}">2. Tờ trình Tổng Giám đốc</button><button type="button" data-t="cn" class="${BCF.t==='cn'?'on':''}">3. Gửi chi nhánh</button></div><div id="bcB"></div>`;
 $$('#p-bc .sub button').forEach(b=>b.onclick=()=>{BCF.t=b.dataset.t;vBc()});
 if(BCF.t==='pt')bcPt(G,Z);else if(BCF.t==='tt')await bcTt(G,Z);else await bcCnEd(G,Z,BCF.cn||Object.values(Z.B).filter(o=>o.rows.length).sort((a,b)=>rate(b)-rate(a)).map(o=>o.b)[0]);flushFigs()}
function bcPt(G,Z){const T=Z.T,B=Object.values(Z.B).filter(o=>o.gk||o.rows.length).sort((a,b)=>rate(b)-rate(a)),call=Object.values(T.c).reduce((a,x)=>a+x[0],0)||1,top=CAUSE.filter(c=>T.c[c[0]]).sort((a,b)=>T.c[b[0]][0]-T.c[a[0]][0])[0];
 const M=Z.many,m10=M.slice(0,12),mx=Math.max(...m10.map(o=>o.n),1);
 $('#bcB').innerHTML=`<div class="k">${kpi('Trạm giao khoán',T.gk,G.emps.length+' nhân viên','o')}${kpi('Đúng giao khoán',T.ok,T.gk?dn0.format(T.ok/T.gk*100)+'%':'','g')}${kpi('Tỷ lệ sai giao khoán',dn0.format(rate(T))+'%',T.bad+' trạm sai','w')}${kpi('Giá trị đứng tên sai',C(T.v),T.tv?dn0.format(T.v/T.tv*100)+'% tài sản trạm giao khoán':'','w')}${kpi('Nhân viên đứng tên quá nhiều trạm',M.length,'từ '+bcThr()+' trạm trở lên','w')}${kpi('Nguyên nhân chính',top?esc(top[4]):'–',top?T.c[top[0]][0]+' trạm · '+dn0.format(T.c[top[0]][0]/call*100)+'% số trạm sai':'')}</div>
 <div class="g2"><div class="card"><h3>Tỷ lệ sai và cơ cấu nguyên nhân theo chi nhánh <small>xếp từ sai nhiều nhất · bấm để xem trạm</small></h3>${B.map(o=>`<div class="csb c" data-bcb="${o.b}"><b>${o.b}</b>${bcStack(o)}<span>${o.bad} trạm · ${dn0.format(rate(o))}%</span></div>`).join('')}
  <div class="clg">${CAUSE.map(c=>`<span><i style="background:${c[2]}"></i>${c[4]}</span>`).join('')}</div></div>
 <div class="card"><h3>Nguyên nhân sai toàn mạng</h3>${tbl('bcc',[{h:'Nguyên nhân',l:1,v:x=>x[4],f:x=>`${cDot(x[0])}<b>${esc(x[4])}</b><br><span class="mu">${esc(x[1])}</span>`},{h:'Số trạm',v:x=>(T.c[x[0]]||[0])[0],f:x=>(T.c[x[0]]||[''])[0]},{h:'Tỷ lệ',v:x=>(T.c[x[0]]||[0])[0]/call,f:x=>dn0.format((T.c[x[0]]||[0])[0]/call*100)+'%'},{h:'Giá trị',v:x=>(T.c[x[0]]||[0,0])[1],f:x=>C((T.c[x[0]]||[0,0])[1])},{h:'Việc cần làm',k:3,l:1}],CAUSE,{sk:1})}</div></div><div class="gap"></div>
 <div class="card"><h3>Số liệu từng chi nhánh <small>bấm dòng để xem danh sách trạm sai</small></h3>${tbl('bcb',[{h:'Chi nhánh',k:'b',l:1,f:x=>`<b>${x.b}</b>`},{h:'Trạm giao khoán',k:'gk'},{h:'Đúng',k:'ok'},{h:'Sai',k:'bad',f:x=>`<b class="${rate(x)>=50?'red':''}">${x.bad}</b>`},{h:'Tỷ lệ sai',v:rate,f:x=>`<div class="rpb"><i style="width:${rate(x)}%;background:${rcol(rate(x))}"></i><span>${dn0.format(rate(x))}%</span></div>`},{h:'Giá trị sai',k:'v',f:x=>C(x.v)},...CAUSE.map(c=>({h:`${cDot(c[0])}${c[4]}`,t:c[1],v:x=>(x.c[c[0]]||[0])[0],f:x=>(x.c[c[0]]||[''])[0]})),{h:'Người đứng tên nhiều trạm sai nhất',l:1,v:x=>{const h=Object.entries(x.h).sort((a,b)=>b[1]-a[1])[0];return h?h[0]:''},f:x=>{const h=Object.entries(x.h).sort((a,b)=>b[1]-a[1])[0];return h?`${esc(h[0])} <span class="mu">(${h[1]} trạm)</span>`:''}}],B,{click:x=>bcBr(x.b),sk:4,
  foot:`<td class="l"><b>Toàn mạng</b></td><td><b>${T.gk}</b></td><td><b>${T.ok}</b></td><td><b class="red">${T.bad}</b></td><td><b>${dn0.format(rate(T))}%</b></td><td><b>${C(T.v)}</b></td>${CAUSE.map(c=>`<td><b>${(T.c[c[0]]||[''])[0]}</b></td>`).join('')}<td></td>`})}</div><div class="gap"></div>
 <div class="g2"><div class="card"><h3>Nhân viên đứng tên quá nhiều trạm <span class="r mu" style="font-weight:400">Ngưỡng <input type="number" id="bcThr" value="${bcThr()}" min="2" style="width:56px"> trạm</span></h3>${m10.map(o=>hbar(o.g,o.n/mx*100,o.n+' trạm',o.nx+' không được giao',{cls:o.gk?'a':'r',click:'emp:'+o.g,tipT:`${brTop(o).map(([b,n])=>b+' '+n).join(', ')} · ${C(o.v)}`})).join('')||'<span class="mu">Không có</span>'}
  <p class="mu" style="margin:8px 0 0;font-size:12px">Thanh cam: có trong danh sách giao khoán; thanh đỏ: không có trong giao khoán. Người giữ từ ${bcThr()} trạm không được giao trở lên làm các trạm đó bị xếp vào nguyên nhân "Đứng tên quá nhiều trạm".</p></div>
 <div class="card"><h3>Chi tiết <small>${M.length} người · bấm để xem các trạm</small></h3>${tbl('bch',[{h:'Người đứng tên',k:'g',l:1},{h:'Chi nhánh',l:1,v:x=>brTop(x)[0][0],f:x=>esc(brTop(x).map(([b,n])=>b+' '+n).join(', '))},{h:'Tổng số trạm đứng tên',k:'n'},{h:'Trạm được giao khoán',k:'na',f:x=>x.gk?x.na+' / '+x.ng:'–'},{h:'Trạm không được giao',k:'nx',f:x=>`<b class="red">${x.nx}</b>`},{h:'Giá trị đứng tên',k:'v',f:x=>C(x.v)},{h:'Trong giao khoán',l:1,v:x=>x.gk?1:0,f:x=>x.gk?'<span class="tag acc">Có</span>':'<span class="tag warn">Không</span>'}],M,{click:x=>openEmp(x.g),sk:2,h:430})}</div></div>`;
 $$('[data-bcb]').forEach(d=>d.onclick=()=>bcBr(d.dataset.bcb));
 $('#bcThr').onchange=async e=>{const v=Math.max(2,+e.target.value||20);S.cfg.gkThr=v;G.cz=null;try{await ST.set('cfg',S.cfg)}catch(x){}vBc()}}
function bcBr(b){const sb=D.snaps[S.B];const G=gkCalc(sb),Z=gkCause(G),o=Z.B[b];if(!o)return;
 openDr(`<h2>Chi nhánh ${esc(b)} <small class="mu">${o.bad} trạm sai / ${o.gk} trạm giao khoán · ${dn0.format(rate(o))}%</small></h2><div style="margin:0 0 10px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn p s" type="button" id="bcbE">Xem, chỉnh sửa thông báo</button><button class="btn s" type="button" id="bcbX">Tải file gửi chi nhánh (.xlsx)</button></div>
 <div class="k">${CAUSE.filter(c=>o.c[c[0]]).map(c=>kpi(c[4],o.c[c[0]][0],C(o.c[c[0]][1]))).join('')}</div>
 <div class="card"><h3>Trạm sai</h3>${tbl('bcd',[{h:'Trạm',k:'s',l:1},{h:'Nguyên nhân',l:1,v:x=>cN(x.c),f:x=>cDot(x.c)+esc(cN(x.c))},{h:'Giao khoán cho',k:'gk',l:1,f:x=>esc(x.gk||'–')},{h:'Đang đứng tên',k:'hold',l:1,f:x=>x.hs.map(([g,v])=>`${esc(g)} <span class="mu">${C(v)}</span>`).join('<br>')},{h:'Giá trị sai',k:'ov',f:x=>C(x.ov)},{h:'Việc cần làm',l:1,v:x=>x.c,f:x=>esc(CMAP.get(x.c)[3])}],o.rows,{click:x=>openStation(x.s),sk:4,h:520})}</div>`);
 $('#bcbX').onclick=()=>bcXlsBr(b);$('#bcbE').onclick=()=>{closeDr();BCF.t='cn';BCF.cn=b;show('bc')}}
/* ---- lưu phần chỉnh sửa (trên máy) ---- */
let BCK=(()=>{try{return JSON.parse(localStorage.getItem('tts_bc')||'{}')}catch(e){return{}}})(),BCD=null;
const bcSave=()=>{try{localStorage.setItem('tts_bc',JSON.stringify(BCK))}catch(e){}};
const bcHan=()=>{const d=new Date();d.setDate(d.getDate()+18);return d.toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'})};
const bcV=k=>BCK[bkL(k)]!=null&&BCK[bkL(k)]!==''?BCK[bkL(k)]:(BCD&&BCD.def[k]!=null?BCD.def[k]:k==='han'?bcHan():'');
const fmU=v=>dn0.format(xv(v)),fmM=v=>dn2.format(xv(v)/1e6);
const bcOn=k=>BCK['show'+k]!==false;
/* ---- file Excel gửi chi nhánh ---- */
function bcBrAoa(b,Z,G){fmtDoc();const o=Z.B[b],u=uName(),code=n=>((G.emps.find(e=>e.g===n)||{}).code||'');const han=bcV('han'),t=docTrS;
 const info=[[L3('THÔNG BÁO RÀ SOÁT TÀI SẢN TRẠM THEO GIAO KHOÁN – CHI NHÁNH ','SITE ASSET REVIEW AGAINST SITE ASSIGNMENT – BRANCH ','REVIZYON BYEN SOU SIT DAPRE ASIYASYON – BRANCH ')+b],[L3('Phòng Quản lý tài sản · số liệu tài sản chốt ngày ','Asset Management Department · asset data as of ','Sèvis Jesyon Byen · done byen nan dat ')+vnd(S.B)],[],
  [L3('Số trạm giao khoán','Assigned sites','Sit asiyen'),o.gk],[L3('Số trạm đúng','Correct sites','Sit kòrèk'),o.ok],[L3('Số trạm sai','Mismatched sites','Sit ki pa kòrèk'),o.bad],[t('Tỷ lệ sai giao khoán'),Math.round(rate(o)*10)/10+'%'],[L3('Giá trị tài sản đứng tên sai','Value under wrong holder','Valè sou move non')+' ('+u+')',xv(o.v)],[],[t('Nguyên nhân'),L3('Diễn giải','Description','Deskripsyon'),t('Số trạm'),t('Giá trị')+' ('+u+')',t('Việc cần làm')]].concat(CAUSE.filter(c=>o.c[c[0]]).map(c=>[t(c[4]),t(c[1]),o.c[c[0]][0],xv(o.c[c[0]][1]),t(c[3])])).concat([[],[L3('Yêu cầu: chi nhánh xử lý từng trạm ở sheet Danh_sach_tram, điền cột "Kết quả xử lý" và "Ngày hoàn thành", gửi lại Phòng Quản lý tài sản','Request: the branch processes each site in the Danh_sach_tram sheet, fills in the "Result" and "Completion date" columns and returns the file to the Asset Management Department','Demann: branch lan trete chak sit nan fèy Danh_sach_tram, ranpli kolòn "Rezilta" ak "Dat fini" epi voye fichye a tounen bay Sèvis Jesyon Byen')+(han?L3(' trước ngày ',' before ',' anvan ')+han:'')+'.']]);
 const det=[[t('STT'),t('Trạm'),t('Nguyên nhân'),L3('Diễn giải nguyên nhân','Cause description','Deskripsyon koz'),t('Giao khoán cho'),L3('Mã nhân viên','Staff code','Kòd anplwaye'),t('Đang đứng tên')+' ('+u+')',t('Giá trị sai')+' ('+u+')',L3('Tổng tài sản trạm','Total site assets','Total byen sit la')+' ('+u+')',t('Việc cần làm'),L3('Kết quả xử lý (chi nhánh điền)','Result (filled in by branch)','Rezilta (branch lan ranpli)'),L3('Ngày hoàn thành','Completion date','Dat fini'),L3('Ghi chú','Notes','Nòt')]].concat(bcSort(o.rows).map((r,i)=>[i+1,r.s,t(cN(r.c)),t(CMAP.get(r.c)[1]),r.gk,r.gk.split(', ').map(code).filter(Boolean).join(', '),r.hs.map(([g,v])=>g+' ('+xv(v)+')').join('; '),xv(r.ov),xv(r.tv),t(CMAP.get(r.c)[3]),'','','']));
 return{info,det}}
const DETW=[5,12,26,40,26,12,46,14,14,40,30,14,20];
function bcXlsBr(b){const sb=D.snaps[S.B],G=gkCalc(sb),Z=gkCause(G),{info,det}=bcBrAoa(b,Z,G),wb=XLSX.utils.book_new();addSheet(wb,'Thong_bao',info,[34,44,10,16,46]);addSheet(wb,'Danh_sach_tram',det,DETW);xWrite(wb,'GiaoKhoan_'+b+'_'+(S.B||'')+(DLG==='vi'?'':'_'+DLG.toUpperCase())+'.xlsx')}
function bcXlsAll(){const sb=D.snaps[S.B],G=gkCalc(sb),Z=gkCause(G),wb=XLSX.utils.book_new();const T=[['Chi nhánh','Trạm giao khoán','Đúng','Sai','Tỷ lệ sai giao khoán (%)','Giá trị sai ('+uName()+')',...CAUSE.map(c=>c[4])]];
 for(const b of BRS){const o=Z.B[b];if(!o.gk&&!o.rows.length)continue;T.push([b,o.gk,o.ok,o.bad,Math.round(rate(o)*10)/10,xv(o.v),...CAUSE.map(c=>(o.c[c[0]]||[0])[0])])}addSheet(wb,'Tong_hop',T,[10,10,8,8,12,14,16,16,16,16,16,16]);
 for(const b of BRS){const o=Z.B[b];if(!o.rows.length)continue;addSheet(wb,b,bcBrAoa(b,Z,G).det,DETW)}xWrite(wb,'GiaoKhoan_Tat_ca_chi_nhanh_'+(S.B||'')+'.xlsx')}
/* ---- khung văn bản ---- */
function bcTbl(t,lim){if(!t)return'';if(t.note&&!t.r.length)return`<p style="margin:2px 0 6px"><i>${esc(t.note)}</i></p>`;const L=new Set([0,...(t.lc||[])]);const R=lim&&t.r.length>lim?t.r.slice(0,lim):t.r;
 return`${t.u?`<p style="margin:0;text-align:right;font-size:10pt"><i>Đơn vị tính: ${esc(t.u)}</i></p>`:''}<table border="1" cellspacing="0" cellpadding="3" width="100%" style="border-collapse:collapse;font-size:${t.fs||'10.5pt'};margin-bottom:4px"><tr>${t.h.map(x=>`<th style="background:#DCE3EE">${esc(x)}</th>`).join('')}</tr>${R.map(r=>'<tr>'+r.map((c,j)=>`<td align="${L.has(j)?'left':'right'}"${c&&c.w?` width="${c.w}"`:''}>${c&&typeof c==='object'?c.h:esc(c)}</td>`).join('')+'</tr>').join('')}${t.t?'<tr style="font-weight:bold">'+t.t.map((c,j)=>`<td align="${L.has(j)?'left':'right'}">${c&&typeof c==='object'?c.h:esc(c)}</td>`).join('')+'</tr>':''}</table>${R.length<t.r.length?`<p style="margin:0 0 6px;font-size:10pt"><i>${L3(`… còn ${t.r.length-R.length} dòng, xem đầy đủ trong file tải về.`,`… ${t.r.length-R.length} more rows in the downloaded file.`,`… gen ${t.r.length-R.length} lòt liy nan fichye ki telechaje a.`)}</i></p>`:''}`}
const NAVY='#1F3864',PB='<br clear="all" style="page-break-before:always">';
function bcHead(approve,so){const d=new Date();return`<table width="100%" style="border:none;border-collapse:collapse"><tr><td width="46%" align="left" valign="top" style="border:none;font-size:13pt;color:${NAVY};text-align:left"><b>${esc(bcV('dv'))}</b><br><b>${esc(bcV('ph'))}</b><br><i style="color:#000">Số: ${esc(so)}</i></td>
 <td align="center" valign="top" style="border:none;font-size:13pt;text-align:center"><b>CỘNG HOÀ HAITI</b><br><b style="font-size:12pt">Tự do – Bình đẳng – Bác ái</b><br><i>${esc(bcV('dd'))}, ${L3(`ngày ${d.getDate()} tháng ${d.getMonth()+1} năm ${d.getFullYear()}`,d.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}),d.getDate()+' '+['janvye','fevriye','mas','avril','me','jen','jiyè','out','septanm','oktòb','novanm','desanm'][d.getMonth()]+' '+d.getFullYear())}</i></td></tr>
 ${approve?`<tr><td align="center" style="border:none;text-align:center;padding-top:14px;font-size:13pt;color:${NAVY}"><b>PHÊ DUYỆT<br>${esc(bcV('pd'))}</b><br><br><br><br></td><td style="border:none"></td></tr>`:''}</table>`}
function bcSign(ky,nn){const ks=String(ky).split('\n').map(x=>x.trim()).filter(Boolean),w=Math.floor(100/Math.max(ks.length,1));
 return`<table width="100%" style="border:none;margin-top:14px"><tr>${ks.map(k=>`<td width="${w}%" align="center" valign="top" style="border:none;text-align:center"><b>${esc(k)}</b><br><br><br><br><br></td>`).join('')}</tr></table>
 <p style="margin:6px 0 0;font-size:11pt"><b><i>Nơi nhận:</i></b><br>${String(nn).split('\n').filter(Boolean).map(esc).join('<br>')}</p>`}
/* thanh biểu đồ bằng bảng tô màu: hiển thị được cả trên màn hình và trong Word */
const bcBar=(segs,hgt,N)=>{N=N||36;const raw=segs.map(x=>Math.max(0,x[0])*N/100),fl=raw.map(Math.floor);let left=Math.min(N,Math.round(raw.reduce((a,x)=>a+x,0)))-fl.reduce((a,x)=>a+x,0);
 raw.map((x,i)=>[x-fl[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(left>0){fl[i]++;left--}});const used=fl.reduce((a,x)=>a+x,0);
 const sp=(n,c)=>n>0?`<span style="color:${c}">${'\u2588'.repeat(n)}</span>`:'';return`<span style="font-family:Arial,sans-serif;font-size:${hgt>=13?10:8.5}pt;letter-spacing:0;white-space:nowrap;line-height:1">${segs.map((x,i)=>sp(fl[i],x[1])).join('')}${sp(N-used,'#E3E6EC')}</span>`};
const bcCell=(x,h)=>({x,h});
const bcSq=c=>`<span style="color:${c};font-size:12pt;line-height:1">&#9632;</span>`;
const bcLegend=()=>`<p style="margin:3px 0 6px;font-size:10pt;text-align:left">${CAUSE.map(c=>`${bcSq(c[2])} ${esc(c[4])}`).join('&nbsp;&nbsp;&nbsp; ')}</p>`;
const bcFig=(no,t,body)=>`<p style="margin:8px 0 3px;text-align:center"><b><i>${L3('Biểu đồ','Chart','Grafik')} ${no}. ${t}</i></b></p>${body}`;
const bcLines=s=>String(s).split('\n').map(x=>x.trim()).filter(Boolean);
const bcP=(t,ni)=>`<p style="margin:3px 0;text-align:justify;text-indent:${ni?0:'1cm'}">${t}</p>`;
/* ---- số liệu tờ trình ---- */
async function bcData(G,Z){fmtDoc();const sa=S.A?D.idx.snaps.find(s=>s.d===S.A):null,sbI=D.idx.snaps.find(s=>s.d===S.B)||{br:{},t:0},u=uName(),T=Z.T;const r=await prep();const MG=stMgr(await loadSnap(S.B));
 const Tb={};const ta=sa?BRS.reduce((x,b)=>x+(sa.br[b]||0),0):0,tb=BRS.reduce((x,b)=>x+(sbI.br[b]||0),0);
 Tb.ts={h:['Chi nhánh',sa?L3('Ngày ','','')+vnd(S.A):'Kỳ trước',L3('Ngày ','','')+vnd(S.B),'Tăng giảm','Tỷ lệ sai giao khoán'],r:BRS.map(b=>{const a=sa?(sa.br[b]||0):0,c=sbI.br[b]||0,o=Z.B[b];return[b,sa?fmM(a):'–',fmM(c),sa?(c-a>=0?'+':'')+fmM(c-a):'–',o.gk?dn0.format(rate(o))+'%':'–']}),t:['Cộng',sa?fmM(ta):'–',fmM(tb),sa?(tb-ta>=0?'+':'')+fmM(tb-ta):'–',dn0.format(rate(T))+'%'],u:L3('triệu ','million ','milyon ')+u};
 const al=r&&r.sa?r.alerts:[];const ab={};for(const o of al){const x=ab[o.b]||(ab[o.b]={n:0,v:0,top:o});x.n++;x.v+=o.dv}
 Tb.tdb={h:['Chi nhánh','Số trạm tăng đột biến','Tổng giá trị tăng','Trạm tăng nhiều nhất','Giá trị tăng'],r:BRS.filter(b=>ab[b]).map(b=>[b,ab[b].n,fmU(ab[b].v),ab[b].top.s,fmU(ab[b].top.dv)]),t:['Cộng',al.length,fmU(al.reduce((a,o)=>a+o.dv,0)),'',''],u,lc:[3],note:r&&r.sa?'Không có trạm tăng vượt ngưỡng.':'Chưa có kỳ trước để so sánh.'};
 Tb.pdb={h:['STT','Trạm','Chi nhánh','Người quản lý','Kỳ trước','Kỳ này','Tăng'],r:al.map((o,i)=>[i+1,o.s,o.b,mgr1(MG,o.s),fmU(o.pv),fmU(o.cv),'+'+fmU(o.dv)]),u,lc:[1,2,3]};
 const pl=[];for(const dc of D.idx.plans){const c=await planCalc(dc);if(!c)continue;const p=c.PX;pl.push([dc,p.n,p.done,p.part,p.none,p.total==null?'–':dn0.format(p.total)+'%',c.PW&&c.PW.total!=null?dn0.format(c.PW.total)+'%':'–'])}
 Tb.tqd={h:['Quyết định','Số trạm kế hoạch','Đã xuất đủ','Xuất còn thiếu','Chưa xuất','Tỷ lệ xuất','Tỷ lệ thu hồi'],r:pl,note:'Chưa có kế hoạch nào được nạp.'};
 const B=BRS.map(b=>Z.B[b]).filter(o=>o.gk||o.rows.length);
 const rb=o=>bcCell(dn0.format(rate(o))+'%',`${bcBar([[rate(o),rcol(rate(o))]],10,11)}&nbsp;<b style="white-space:nowrap">${dn0.format(rate(o))}%</b>`);
 Tb.tgk={h:['Chi nhánh','Số trạm giao khoán','Đúng','Sai','Tỷ lệ sai giao khoán','Giá trị đứng tên sai'],r:B.map(o=>[o.b,o.gk,o.ok,o.bad,Object.assign(rb(o),{w:'34%'}),fmU(o.v)]),t:['Toàn mạng',T.gk,T.ok,T.bad,dn0.format(rate(T))+'%',fmU(T.v)],u};
 const ncs=Object.values(T.c).reduce((a,x)=>a+x[0],0)||1;
 const bsr=[...B].sort((a,b)=>rate(b)-rate(a));
 Tb.f1=`<table width="100%" cellspacing="0" cellpadding="3" style="border:none;border-collapse:collapse;font-size:10.5pt">${bsr.map(o=>{const n=o.rows.length||1;return`<tr><td width="11%" style="border:none"><b>${o.b}</b></td><td width="64%" style="border:none">${bcBar(CAUSE.filter(c=>o.c[c[0]]).map(c=>[o.c[c[0]][0]/n*100,c[2]]),13,26)}</td><td width="25%" align="right" style="border:none;text-align:right">${o.bad} ${L3('trạm','sites','sit')} · <b style="color:${rcol(rate(o))}">${dn0.format(rate(o))}%</b></td></tr>`}).join('')}</table>${bcLegend()}`;
 const nvT=Z.many.slice(0,10),nvM=Math.max(...nvT.map(o=>o.n),1);
 Tb.f2=`<table width="100%" cellspacing="0" cellpadding="3" style="border:none;border-collapse:collapse;font-size:10.5pt">${nvT.map(o=>`<tr><td width="30%" style="border:none">${esc(o.g)}</td><td width="48%" style="border:none">${bcBar([[o.na/nvM*100,'#F26F21'],[o.nx/nvM*100,'#E0533D']],12,24)}</td><td width="22%" align="right" style="border:none;text-align:right"><b>${o.n}</b> ${L3('trạm','sites','sit')} · ${o.nx} ${L3('không giao','not assigned','pa asiyen')}</td></tr>`).join('')}</table>
  <p style="margin:3px 0 6px;font-size:10pt;text-align:left">${bcSq('#F26F21')} ${L3('Trạm được giao khoán','Assigned sites','Sit asiyen')}&nbsp;&nbsp;&nbsp; ${bcSq('#E0533D')} ${L3('Trạm không được giao','Sites not assigned to holder','Sit ki pa asiyen ba li')}</p>`;
 Tb.tnn={h:['Chi nhánh',...CAUSE.map(c=>c[4]),'Cộng'],r:B.map(o=>[o.b,...CAUSE.map(c=>(o.c[c[0]]||[''])[0]),o.rows.length]),t:['Toàn mạng',...CAUSE.map(c=>(T.c[c[0]]||[''])[0]),ncs],fs:'9.5pt'};
 Tb.tcz={h:['Nguyên nhân','Số trạm','Tỷ lệ','Giá trị','Việc cần làm'],r:CAUSE.filter(c=>T.c[c[0]]).sort((a,b)=>T.c[b[0]][0]-T.c[a[0]][0]).map(c=>[bcCell(c[1],`${bcSq(c[2])} <b>${esc(c[4])}</b><br><span style="font-size:9.5pt">${esc(c[1])}</span>`),T.c[c[0]][0],dn0.format(T.c[c[0]][0]/ncs*100)+'%',fmU(T.c[c[0]][1]),c[3]]),u,lc:[4]};
 const mk=o=>[o.g,brTop(o).map(([b,n])=>b+' '+n).join(', '),o.n,o.gk?o.na+'/'+o.ng:'Không có',o.nx,fmU(o.v)];
 Tb.tnv={h:['Nhân viên đứng tên','Chi nhánh (số trạm)','Tổng số trạm đứng tên','Trạm được giao khoán (đứng tên/được giao)','Trạm không được giao','Giá trị đứng tên'],r:Z.many.slice(0,10).map(mk),u,lc:[1,3]};
 Tb.pnv={h:['STT',...Tb.tnv.h],r:Z.many.map((o,i)=>[i+1,...mk(o)]),u,lc:[1,2,4]};
 const det=[];for(const o of B)for(const x of bcSort(o.rows))det.push([det.length+1,o.b,x.s,cN(x.c),x.gk||'–',x.hs.map(h=>h[0]).join(', '),fmU(x.ov)]);
 Tb.pgk={h:['STT','Chi nhánh','Trạm','Nguyên nhân','Giao khoán cho','Đang đứng tên','Giá trị sai'],r:det,u,lc:[1,2,3,4,5]};
 /* lời văn */
 const ev=[],sol=[],bs=[...B].sort((a,b)=>rate(b)-rate(a)),inc=sa?BRS.map(b=>[b,(sbI.br[b]||0)-(sa.br[b]||0)]).sort((a,b)=>b[1]-a[1]):[];
 ev.push(L3(`Tài sản tại trạm ngày ${vnd(S.B)} là ${fmM(tb)} triệu ${u}${sa?`, ${tb>=ta?'tăng':'giảm'} ${fmM(Math.abs(tb-ta))} triệu ${u} so với ngày ${vnd(S.A)}; tăng nhiều nhất ${inc.slice(0,2).map(([b,v])=>b+' (+'+fmM(v)+' triệu)').join(', ')}`:''}.`,
  `Site assets on ${vnd(S.B)} total ${fmM(tb)} million ${u}${sa?`, ${tb>=ta?'up':'down'} ${fmM(Math.abs(tb-ta))} million ${u} from ${vnd(S.A)}; largest increases: ${inc.slice(0,2).map(([b,v])=>b+' (+'+fmM(v)+' million)').join(', ')}`:''}.`,
  `Byen sou sit yo nan dat ${vnd(S.B)} se ${fmM(tb)} milyon ${u}${sa?`, ${tb>=ta?'yo monte':'yo desann'} ${fmM(Math.abs(tb-ta))} milyon ${u} konpare ak ${vnd(S.A)}; sa ki monte plis: ${inc.slice(0,2).map(([b,v])=>b+' (+'+fmM(v)+' milyon)').join(', ')}`:''}.`));
 if(r&&r.sa){const tp=al.slice(0,3).map(o=>o.s+' (+'+fmU(o.dv)+' '+u+')').join(', ');ev.push(L3(`${al.length} trạm tăng từ ${dn0.format(S.cfg.thr)} USD trở lên${al.length?', lớn nhất '+tp:''}; đề nghị chi nhánh giải trình các trạm này.`,`${al.length} sites increased by ${dn0.format(S.cfg.thr)} USD or more${al.length?', largest: '+tp:''}; branches should justify these sites.`,`${al.length} sit monte ${dn0.format(S.cfg.thr)} USD oswa plis${al.length?', pi gwo: '+tp:''}; branch yo dwe bay eksplikasyon pou sit sa yo.`))}
 for(const x of pl)ev.push(L3(`Quyết định ${x[0]}: tỷ lệ xuất đạt ${x[5]} (${x[2]}/${x[1]} trạm xuất đủ, ${x[4]} trạm chưa xuất)${x[6]!=='–'?', tỷ lệ thu hồi đạt '+x[6]:''}.`,`Decision ${x[0]}: issue rate ${x[5]} (${x[2]}/${x[1]} sites fully issued, ${x[4]} sites not issued)${x[6]!=='–'?', recall rate '+x[6]:''}.`,`Desizyon ${x[0]}: to livrezon ${x[5]} (${x[2]}/${x[1]} sit livre nèt, ${x[4]} sit poko livre)${x[6]!=='–'?', to rekiperasyon '+x[6]:''}.`));
 ev.push(L3(`Đối soát giao khoán: chỉ ${T.ok}/${T.gk} trạm (${dn0.format(T.gk?T.ok/T.gk*100:0)}%) đúng nhân viên giao khoán đứng tên tài sản; ${T.bad} trạm sai (tỷ lệ sai ${dn0.format(rate(T))}%), giá trị tài sản đứng tên sai ${fmM(T.v)} triệu ${u}.`,
  `Assignment reconciliation: only ${T.ok}/${T.gk} sites (${dn0.format(T.gk?T.ok/T.gk*100:0)}%) have their assets held by the assigned staff; ${T.bad} sites are mismatched (error rate ${dn0.format(rate(T))}%), with ${fmM(T.v)} million ${u} of assets under the wrong holder.`,
  `Rapwochman asiyasyon: sèlman ${T.ok}/${T.gk} sit (${dn0.format(T.gk?T.ok/T.gk*100:0)}%) gen byen yo sou non anplwaye ki asiyen an; ${T.bad} sit pa kòrèk (to erè ${dn0.format(rate(T))}%), ${fmM(T.v)} milyon ${u} byen sou move non.`));
 const c1=CAUSE.filter(c=>T.c[c[0]]).sort((a,b)=>T.c[b[0]][0]-T.c[a[0]][0])[0];if(c1)ev.push(L3(`Nguyên nhân chính: ${c1[1].toLowerCase()} – ${T.c[c1[0]][0]} trạm (${dn0.format(T.c[c1[0]][0]/ncs*100)}% số trạm sai).`,`Main cause: ${docTrS(c1[1]).toLowerCase()} – ${T.c[c1[0]][0]} sites (${dn0.format(T.c[c1[0]][0]/ncs*100)}% of mismatched sites).`,`Koz prensipal: ${docTrS(c1[1]).toLowerCase()} – ${T.c[c1[0]][0]} sit (${dn0.format(T.c[c1[0]][0]/ncs*100)}% sit ki pa kòrèk yo).`));
 if(Z.many.length){const nf=Z.many.filter(o=>!o.gk).length;ev.push(L3(`${Z.many.length} nhân viên đứng tên từ ${bcThr()} trạm trở lên, nhiều nhất ${Z.many.slice(0,4).map(o=>o.g+' ('+o.n+' trạm, '+o.nx+' trạm không được giao)').join(', ')}; ${nf} người không có trong danh sách giao khoán.`,`${Z.many.length} staff hold assets at ${bcThr()} sites or more, the largest being ${Z.many.slice(0,4).map(o=>o.g+' ('+o.n+' sites, '+o.nx+' not assigned to them)').join(', ')}; ${nf} of them are not on the assignment list.`,`${Z.many.length} anplwaye gen byen nan ${bcThr()} sit oswa plis, pi gwo yo se ${Z.many.slice(0,4).map(o=>o.g+' ('+o.n+' sit, '+o.nx+' pa asiyen ba yo)').join(', ')}; ${nf} ladan yo pa sou lis asiyasyon an.`))}
 const bad=bs.filter(o=>rate(o)>=50),good=bs.filter(o=>o.gk&&rate(o)<30);const lst=a=>a.map(o=>o.b+' '+dn0.format(rate(o))+'%').join(', ');if(bad.length)ev.push(L3(`Chi nhánh có tỷ lệ sai cao: ${lst(bad)}.`,`Branches with a high error rate: ${lst(bad)}.`,`Branch ki gen to erè wo: ${lst(bad)}.`));if(good.length)ev.push(L3(`Chi nhánh thực hiện tốt: ${lst(good)}.`,`Well-performing branches: ${lst(good)}.`,`Branch ki fè bon travay: ${lst(good)}.`));
 for(const o of bs){if(!o.rows.length)continue;const parts=[];const h=Object.entries(o.h).sort((a,b)=>b[1]-a[1]);
  const hn=h.slice(0,2).map(x=>x[0]).join(', ');
  if(o.c.C2)parts.push(L3(`chuyển tài sản ${o.c.C2[0]} trạm đang đứng tên ${hn} về nhân viên giao khoán`,`transfer the assets of ${o.c.C2[0]} sites held by ${hn} to the assigned staff`,`transfere byen ${o.c.C2[0]} sit ki sou non ${hn} bay anplwaye ki asiyen yo`));if(o.c.C5)parts.push(L3(`gom tài sản ${o.c.C5[0]} trạm nhiều người đứng tên về một người`,`consolidate ${o.c.C5[0]} sites with several holders under one person`,`mete ${o.c.C5[0]} sit ki gen plizyè moun sou yon sèl moun`));if(o.c.C1)parts.push(L3(`cập nhật tên ${o.c.C1[0]} trạm có nhân viên giao khoán chưa đứng tên tài sản`,`update the names for ${o.c.C1[0]} sites whose assigned staff hold no assets`,`mete non ajou pou ${o.c.C1[0]} sit kote anplwaye asiyen an pa gen byen`));if(o.c.C4)parts.push(L3(`lập biên bản bàn giao ${o.c.C4[0]} trạm đã đổi giao khoán`,`draw up handover records for ${o.c.C4[0]} reassigned sites`,`fè pwosè-vèbal remiz pou ${o.c.C4[0]} sit ki chanje asiyasyon`));if(o.c.C3)parts.push(L3(`thu hồi, bàn giao ${o.c.C3[0]} trạm có người đứng tên đã rời giao khoán`,`recover and hand over ${o.c.C3[0]} sites whose holder left the assignment list`,`rekipere epi remèt ${o.c.C3[0]} sit kote moun ki gen non an kite lis asiyasyon an`));if(o.c.C6)parts.push(L3(`bổ sung giao khoán ${o.c.C6[0]} trạm có tài sản`,`add ${o.c.C6[0]} sites with assets to the assignment list`,`ajoute ${o.c.C6[0]} sit ki gen byen nan lis asiyasyon an`));
  sol.push(L3(`Chi nhánh ${o.b} (tỷ lệ sai ${dn0.format(rate(o))}%): ${parts.join('; ')}.`,`Branch ${o.b} (error rate ${dn0.format(rate(o))}%): ${parts.join('; ')}.`,`Branch ${o.b} (to erè ${dn0.format(rate(o))}%): ${parts.join('; ')}.`))}
 sol.push(L3(`Phòng Quản lý tài sản gửi danh sách trạm sai cho từng chi nhánh; chi nhánh điền kết quả xử lý, gửi lại trước ngày ${bcV('han')}; Phòng Quản lý tài sản đối soát lại và báo cáo Tổng Giám đốc.`,`The Asset Management Department sends each branch its list of mismatched sites; branches fill in the results and return them before ${bcV('han')}; the Asset Management Department re-checks and reports to the CEO.`,`Sèvis Jesyon Byen voye lis sit ki pa kòrèk bay chak branch; branch yo ranpli rezilta yo epi voye yo tounen anvan ${bcV('han')}; Sèvis Jesyon Byen verifye ankò epi fè rapò bay Direktè Jeneral la.`));
 const mm=+S.B.slice(5,7),yy=S.B.slice(0,4);
 return{Tb,mm,yy,al,MG,saBr:sa?sa.br:null,sbBr:sbI.br,lg:DLG,def:{so:'',dv:'CÔNG TY NATCOM S.A.',ph:L3('PHÒNG QUẢN LÝ TÀI SẢN','ASSET MANAGEMENT DEPARTMENT','SÈVIS JESYON BYEN'),dd:'Port-au-Prince',pd:L3('KT. TỔNG GIÁM ĐỐC','P.P. CHIEF EXECUTIVE OFFICER','POU DIREKTÈ JENERAL LA'),kg:L3('Tổng Giám đốc Công ty Natcom S.A.','Chief Executive Officer, Natcom S.A.','Direktè Jeneral Natcom S.A.'),ty:L3(`V/v báo cáo kết quả đối soát tài sản trạm và giao khoán trạm tháng ${p2(mm)}/${yy}, giải pháp xử lý`,`Re: results of the site asset and site assignment reconciliation for ${p2(mm)}/${yy} and corrective actions`,`Konsènan: rezilta rapwochman byen sou sit ak asiyasyon sit pou ${p2(mm)}/${yy} ak solisyon yo`),
  cc:L3(`Căn cứ số liệu tài sản tại trạm trên hệ thống chốt ngày ${vnd(S.B)}${sa?' và ngày '+vnd(S.A):''};\nCăn cứ danh sách giao khoán trạm cho nhân viên hiện hành;`,`Based on the site asset data in the system as of ${vnd(S.B)}${sa?' and '+vnd(S.A):''};\nBased on the current site assignment list;`,`Dapre done byen sou sit nan sistèm nan nan dat ${vnd(S.B)}${sa?' ak '+vnd(S.A):''};\nDapre lis asiyasyon sit ki an vigè a;`),ev:ev.join('\n'),sol:sol.join('\n'),
  kn:L3(`Đề nghị Tổng Giám đốc chỉ đạo Giám đốc các chi nhánh rà soát, bàn giao tài sản trạm đúng nhân viên giao khoán, hoàn thành trước ngày ${bcV('han')}.\nĐề nghị khi thay đổi giao khoán trạm, chi nhánh làm thủ tục chuyển tài sản trên hệ thống trong vòng 07 ngày.\nĐề nghị không để một nhân viên đứng tên tài sản từ ${bcThr()} trạm không được giao khoán trở lên.\nPhòng Quản lý tài sản đối soát hằng tháng và báo cáo kết quả tại giao ban.`,
   `We propose that the CEO instruct the branch directors to review and hand over site assets to the assigned staff before ${bcV('han')}.\nWhen a site assignment changes, the branch must transfer the assets in the system within 7 days.\nNo staff member should hold assets at ${bcThr()} or more sites that are not assigned to them.\nThe Asset Management Department will reconcile monthly and report at the management meeting.`,
   `Nou pwopoze Direktè Jeneral la mande direktè branch yo revize epi remèt byen sou sit yo bay anplwaye ki asiyen yo anvan ${bcV('han')}.\nLè yon asiyasyon sit chanje, branch lan dwe transfere byen yo nan sistèm nan nan 7 jou.\nOkenn anplwaye pa dwe gen byen nan ${bcThr()} sit oswa plis ki pa asiyen ba li.\nSèvis Jesyon Byen ap fè rapwochman chak mwa epi fè rapò nan reyinyon jesyon an.`),
  ky:L3('PHÒNG QLTS\nPHÒNG ĐHML\nGĐ.TTKT','ASSET MANAGEMENT DEPT.\nNETWORK OPERATIONS DEPT.\nDIRECTOR, TECHNICAL CENTER','SÈVIS JESYON BYEN\nSÈVIS OPERASYON REZO\nDIREKTÈ SANT TEKNIK'),nn:L3('- Như trên;\n- Giám đốc các chi nhánh;\n- Lưu: VT, QLTS.','- As above;\n- Branch directors;\n- File: Admin, Asset Mgmt.','- Jan sa ekri anwo a;\n- Direktè branch yo;\n- Achiv: Sekretarya, Jesyon Byen.'),kyCn:L3('TRƯỞNG PHÒNG QUẢN LÝ TÀI SẢN','HEAD OF ASSET MANAGEMENT','CHÈF SÈVIS JESYON BYEN'),nnCn:L3('- Như trên;\n- Tổng Giám đốc (để báo cáo);\n- Lưu: VT, QLTS.','- As above;\n- CEO (for information);\n- File: Admin, Asset Mgmt.','- Jan sa ekri anwo a;\n- Direktè Jeneral (pou enfòmasyon);\n- Achiv: Sekretarya, Jesyon Byen.')}}}
function bcHtml(full){fmtDoc();const T=BCD.Tb,lim=full?0:40,H=(id,t)=>`<p id="bcs-${id}" style="margin:12px 0 4px"><b>${t}</b></p>`;
 let n=0;const sec=(t,body)=>`<p style="margin:8px 0 2px"><b>${++n}. ${t}</b></p>${body}`;
 let pn=0;const PL=[];const pl=(t,tb)=>{pn++;PL.push(`${PB}<p align="center" style="margin:0 0 2px;font-size:13pt"><b>PHỤ LỤC ${p2(pn)}</b></p><p align="center" style="margin:0 0 2px"><b>${t}</b></p><p align="center" style="margin:0 0 8px"><i>${L3('(Kèm theo Tờ trình số ','(Attached to Submission No. ','(Ann atachman Rapò nimewo ')}${esc(bcV('so'))||'……'} ${L3('ngày','dated','dat')} ${vnd(new Date().toISOString().slice(0,10))})</i></p>${bcTbl(tb,lim)}`);return L3('Phụ lục ','Appendix ','Anèks ')+p2(pn)};
 const c2=bcOn(2),c3=bcOn(3);const plGk=pl(L3('DANH SÁCH TRẠM SAI GIAO KHOÁN THEO CHI NHÁNH','MISMATCHED SITES BY BRANCH','LIS SIT KI PA KÒRÈK PA BRANCH'),T.pgk),plNv=pl(L3('NHÂN VIÊN ĐỨNG TÊN TÀI SẢN TỪ '+bcThr()+' TRẠM TRỞ LÊN','STAFF HOLDING ASSETS AT '+bcThr()+' SITES OR MORE','ANPLWAYE KI GEN BYEN NAN '+bcThr()+' SIT OSWA PLIS'),T.pnv),plDb=c2&&T.pdb.r.length?pl(L3('DANH SÁCH TRẠM TĂNG ĐỘT BIẾN (TỪ '+dn0.format(S.cfg.thr)+' USD)','SITES WITH A SHARP INCREASE ('+dn0.format(S.cfg.thr)+' USD OR MORE)','SIT KI MONTE SEVÈ ('+dn0.format(S.cfg.thr)+' USD OSWA PLIS)'),T.pdb):'';
 const ref=x=>`<p style="margin:0 0 4px;font-size:11pt"><i>${x}</i></p>`;
 return docTr(`${bcHead(true,bcV('so'))}<p align="center" style="margin:10px 0 0;font-size:15pt"><b>TỜ TRÌNH</b></p><p align="center" style="margin:2px 0 10px"><b>${esc(bcV('ty'))}</b></p><p align="center" style="margin:0 0 8px">Kính gửi: ${esc(bcV('kg'))}</p>
 ${bcLines(bcV('cc')).map(x=>bcP(esc(x))).join('')}${bcP(L3('Phòng Quản lý tài sản báo cáo kết quả đối soát tài sản trạm và giao khoán trạm tháng '+p2(BCD.mm)+'/'+BCD.yy+' như sau:','The Asset Management Department reports the results of the site asset and site assignment reconciliation for '+p2(BCD.mm)+'/'+BCD.yy+' as follows:','Sèvis Jesyon Byen fè rapò sou rezilta rapwochman byen sou sit ak asiyasyon sit pou '+p2(BCD.mm)+'/'+BCD.yy+' konsa:'))}
 ${H('i','I. KẾT QUẢ')}${bcOn(1)?sec('Tài sản tại trạm theo chi nhánh',bcTbl(T.ts)):''}${c2?sec(L3('Trạm tăng đột biến (từ '+dn0.format(S.cfg.thr)+' USD so với kỳ trước)','Sites with a sharp increase ('+dn0.format(S.cfg.thr)+' USD or more vs. previous period)','Sit ki monte sevè ('+dn0.format(S.cfg.thr)+' USD oswa plis konpare ak peryòd anvan)'),bcTbl(T.tdb)+(plDb?ref(L3('Danh sách từng trạm tại ','Site-by-site list in ','Lis sit pa sit nan ')+plDb+'.'):'')):''}${c3?sec('Tiến độ thực hiện quyết định theo kế hoạch',bcTbl(T.tqd)):''}
 ${sec('Đối soát giao khoán trạm theo chi nhánh',bcTbl(T.tgk)+ref(L3('Danh sách từng trạm sai tại ','List of mismatched sites in ','Lis sit ki pa kòrèk nan ')+plGk+'.'))}${sec('Số trạm sai theo nguyên nhân và chi nhánh',bcFig(1,L3('Tỷ lệ sai và cơ cấu nguyên nhân theo chi nhánh (xếp từ sai nhiều nhất)','Error rate and causes by branch (highest first)','To erè ak koz pa branch (pi wo an premye)'),T.f1)+bcTbl(T.tnn))}${sec('Nguyên nhân sai giao khoán',bcTbl(T.tcz))}
 ${sec(L3('Nhân viên đứng tên quá nhiều trạm (từ '+bcThr()+' trạm trở lên), 10 người nhiều nhất','Staff holding too many sites ('+bcThr()+' or more), top 10','Anplwaye ki gen twòp sit ('+bcThr()+' oswa plis), 10 premye yo'),bcFig(2,L3('Số trạm đứng tên của 10 nhân viên nhiều nhất','Sites held by the top 10 staff','Sit sou non 10 premye anplwaye yo'),T.f2)+bcTbl(T.tnv)+ref(L3('Danh sách đầy đủ '+T.pnv.r.length+' người tại ','Full list of '+T.pnv.r.length+' staff in ','Lis konplè '+T.pnv.r.length+' anplwaye nan ')+plNv+'.'))}
 ${H('ii','II. ĐÁNH GIÁ')}${bcLines(bcV('ev')).map(x=>bcP('- '+esc(x))).join('')}${H('iii','III. GIẢI PHÁP VÀ PHÂN CÔNG THỰC HIỆN')}${bcLines(bcV('sol')).map(x=>bcP('- '+esc(x))).join('')}${H('iv','IV. KIẾN NGHỊ, ĐỀ XUẤT')}${bcLines(bcV('kn')).map(x=>bcP('- '+esc(x))).join('')}
 ${bcP('Kính trình Tổng Giám đốc xem xét, phê duyệt./.')}${bcSign(bcV('ky'),bcV('nn'))}<div id="bcs-pl">${PL.join('')}</div>`)}
const bcF=(attr,k,l,v,ta,r)=>`<label>${l}${ta?`<textarea ${attr}="${k}" rows="${r||3}">${esc(v)}</textarea>`:`<input type="text" ${attr}="${k}" value="${esc(v)}">`}</label>`;
async function bcTt(G,Z){ld('Đang lập tờ trình…');BCD=await bcData(G,Z);fmtDoc();ld('');const F=(k,l,ta,r)=>bcF('data-k',k,l,bcV(k),ta,r);
 $('#bcB').innerHTML=`<div class="bcbar"><button class="btn p s" type="button" id="bcW">Tải tờ trình kèm phụ lục (.doc)</button><button class="btn s" type="button" id="bcXl">Tải bảng số liệu (.xlsx)</button><button class="btn s" type="button" id="bcRs">Lập lại toàn bộ lời văn</button>${dlgSel()}<span class="mu">Lời văn tool tự lập theo số liệu ngày ${vnd(S.B)}; sửa bên trái, bản Word cập nhật ngay.</span></div>
 <div class="bcw"><div class="card bcf"><h3>Nội dung hiển thị</h3><label class="ck"><input type="checkbox" data-sh="1" ${bcOn(1)?'checked':''}> Tài sản tại trạm theo chi nhánh</label><label class="ck"><input type="checkbox" data-sh="2" ${bcOn(2)?'checked':''}> Trạm tăng đột biến</label><label class="ck"><input type="checkbox" data-sh="3" ${bcOn(3)?'checked':''}> Tiến độ thực hiện quyết định</label>
 <h3 style="margin-top:12px">Thông tin tờ trình</h3>${F('so','Số hiệu')}${F('ty','Trích yếu',1,2)}${F('kg','Kính gửi')}${F('pd','Dòng dưới chữ PHÊ DUYỆT')}${F('cc','Căn cứ (mỗi dòng 1 căn cứ)',1,3)}${F('han','Hạn chi nhánh gửi kết quả')}<h3 style="margin-top:12px">Lời văn</h3>${F('ev','II. Đánh giá (mỗi dòng 1 ý)',1,9)}${F('sol','III. Giải pháp, phân công',1,8)}${F('kn','IV. Kiến nghị',1,5)}<h3 style="margin-top:12px">Chân ký</h3>${F('ky','Người ký (mỗi dòng 1 chức danh, xếp từ trái sang phải)',1,3)}${F('nn','Nơi nhận',1,3)}${F('dv','Đơn vị')}${F('ph','Phòng')}${F('dd','Địa danh')}</div>
 <div class="bcr"><div class="bct">${[['i','I. Kết quả'],['ii','II. Đánh giá'],['iii','III. Giải pháp'],['iv','IV. Kiến nghị'],['pl','Phụ lục']].map(([k,t])=>`<button type="button" data-s="${k}">${t}</button>`).join('')}</div><div class="bcv" id="bcv"><div class="bcp nt" id="bcpg"></div></div></div></div>`;
 const pv=()=>{$('#bcpg').innerHTML=bcHtml(false)};pv();
 $$('#bcB [data-k]').forEach(i=>i.oninput=()=>{BCK[bkL(i.dataset.k)]=i.value;bcSave();pv()});
 $$('#bcB [data-sh]').forEach(i=>i.onchange=()=>{BCK['show'+i.dataset.sh]=i.checked;bcSave();pv()});
 bcNav();dlgBind();
 $('#bcRs').onclick=()=>{if(!confirm('Lập lại toàn bộ lời văn theo số liệu hiện tại? Phần anh đã sửa sẽ mất.'))return;for(const k of['ev','sol','kn','ty','cc'])delete BCK[bkL(k)];bcSave();vBc()};
 $('#bcW').onclick=()=>bcDoc(bcHtml(true),'To_trinh_giao_khoan_'+S.B+(DLG==='vi'?'':'_'+DLG.toUpperCase())+'.doc');
 $('#bcXl').onclick=()=>{const wb=XLSX.utils.book_new();[...(bcOn(1)?[['ts','Tai san theo chi nhanh']]:[]),...(bcOn(2)?[['tdb','Tang dot bien'],['pdb','PL tram tang dot bien']]:[]),...(bcOn(3)?[['tqd','Quyet dinh']]:[]),['tgk','Giao khoan theo chi nhanh'],['tnn','Nguyen nhan theo chi nhanh'],['tcz','Nguyen nhan'],['pnv','PL nhan vien dung ten nhieu'],['pgk','PL tram sai giao khoan']].forEach(([k,n])=>{const t=BCD.Tb[k];if(t&&t.r.length)addSheet(wb,n,[t.h,...t.r,...(t.t?[t.t]:[])].map(r=>r.map(c=>c&&typeof c==='object'?c.x:c)))});xWrite(wb,'Bao_cao_dieu_hanh_'+S.B+'.xlsx')}}
function bcNav(){$$('#bcB .bct [data-s]').forEach(x=>x.onclick=()=>{const t=$('#bcs-'+x.dataset.s),v=$('#bcv');if(t)v.scrollTo({top:t.offsetTop-8,behavior:'smooth'})})}
function bcDoc(body,name){const h=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>@page{size:21cm 29.7cm;margin:2cm 2cm 2cm 3cm}body{font-family:'Times New Roman';font-size:13pt}td,th{font-family:'Times New Roman'}</style></head><body>${body}</body></html>`;dl(new Blob(['﻿',h],{type:'application/msword'}),name)}
/* ---- thông báo gửi chi nhánh: xem, chỉnh sửa ---- */
const bcK=(b,k)=>'cn_'+b+'_'+bkL(k);
/* dữ liệu thông báo 1 chi nhánh: cùng bố cục với tờ trình */
function bcCnData(b,Z){fmtDoc();const o=Z.B[b],u=uName(),D2=BCD,sa=D2.saBr,a=sa?(sa[b]||0):0,c=D2.sbBr[b]||0;
 const Tb={};Tb.ts={h:['Chỉ tiêu',S.A?L3('Ngày ','','')+vnd(S.A):'Kỳ trước',L3('Ngày ','','')+vnd(S.B),'Tăng giảm'],r:[['Tài sản tại trạm của chi nhánh',sa?fmM(a):'–',fmM(c),sa?(c-a>=0?'+':'')+fmM(c-a):'–']],u:L3('triệu ','million ','milyon ')+u};
 const al=D2.al.filter(x=>x.b===b);Tb.tdb={h:['Số trạm tăng đột biến','Tổng giá trị tăng','Trạm tăng nhiều nhất','Giá trị tăng'],r:al.length?[[al.length,fmU(al.reduce((x,y)=>x+y.dv,0)),al[0].s,fmU(al[0].dv)]]:[],u,lc:[2],note:'Chi nhánh không có trạm tăng vượt ngưỡng.'};
 Tb.pdb={h:['STT','Trạm','Người quản lý','Kỳ trước','Kỳ này','Tăng'],r:al.map((x,i)=>[i+1,x.s,mgr1(D2.MG,x.s),fmU(x.pv),fmU(x.cv),'+'+fmU(x.dv)]),u,lc:[1,2]};
 const rb=bcCell(dn0.format(rate(o))+'%',`${bcBar([[rate(o),rcol(rate(o))]],10,11)}&nbsp;<b style="white-space:nowrap">${dn0.format(rate(o))}%</b>`);rb.w='34%';
 Tb.tgk={h:['Số trạm giao khoán','Đúng','Sai','Tỷ lệ sai giao khoán','Giá trị đứng tên sai','Trạm có tài sản chưa giao khoán'],r:[[o.gk,o.ok,o.bad,rb,fmU(o.v),(o.c.C6||[0])[0]]],u};
 const n=o.rows.length||1;Tb.f1=bcBar(CAUSE.filter(x=>o.c[x[0]]).map(x=>[o.c[x[0]][0]/n*100,x[2]]),13,40)+bcLegend();
 Tb.tcz={h:['Nguyên nhân','Số trạm','Tỷ lệ','Giá trị','Việc cần làm'],r:CAUSE.filter(x=>o.c[x[0]]).sort((p,q)=>o.c[q[0]][0]-o.c[p[0]][0]).map(x=>[bcCell(x[1],`${bcSq(x[2])} <b>${esc(x[4])}</b><br><span style="font-size:9.5pt">${esc(x[1])}</span>`),o.c[x[0]][0],dn0.format(o.c[x[0]][0]/n*100)+'%',fmU(o.c[x[0]][1]),x[3]]),u,lc:[4]};
 const many=Z.many.filter(h=>h.b[b]).sort((p,q)=>q.b[b]-p.b[b]),top=many.slice(0,10),mx=Math.max(...top.map(h=>h.n),1);
 Tb.f2=top.length?`<table width="100%" cellspacing="0" cellpadding="3" style="border:none;border-collapse:collapse;font-size:10.5pt">${top.map(h=>`<tr><td width="30%" style="border:none">${esc(h.g)}</td><td width="48%" style="border:none">${bcBar([[h.na/mx*100,'#F26F21'],[h.nx/mx*100,'#E0533D']],12,24)}</td><td width="22%" align="right" style="border:none;text-align:right"><b>${h.n}</b> ${L3('trạm','sites','sit')} · ${h.nx} ${L3('không giao','not assigned','pa asiyen')}</td></tr>`).join('')}</table><p style="margin:3px 0 6px;font-size:10pt;text-align:left">${bcSq('#F26F21')} ${L3('Trạm được giao khoán','Assigned sites','Sit asiyen')}&nbsp;&nbsp;&nbsp; ${bcSq('#E0533D')} ${L3('Trạm không được giao','Sites not assigned to holder','Sit ki pa asiyen ba li')}</p>`:'';
 const mk=h=>[h.g,h.b[b],h.n,h.gk?h.na+'/'+h.ng:'Không có',h.nx,fmU(h.v)];
 Tb.tnv={h:['Nhân viên đứng tên','Số trạm tại chi nhánh','Tổng số trạm đứng tên','Trạm được giao khoán (đứng tên/được giao)','Trạm không được giao','Giá trị đứng tên'],r:top.map(mk),u,lc:[3],note:L3('Không có nhân viên đứng tên từ '+bcThr()+' trạm trở lên.','No staff member holds '+bcThr()+' sites or more.','Pa gen anplwaye ki gen '+bcThr()+' sit oswa plis.')};
 Tb.pnv={h:['STT',...Tb.tnv.h],r:many.map((h,i)=>[i+1,...mk(h)]),u,lc:[1,4]};
 Tb.pgk={h:['STT','Trạm','Nguyên nhân','Giao khoán cho','Đang đứng tên','Giá trị sai'],r:bcSort(o.rows).map((r,i)=>[i+1,r.s,cN(r.c),r.gk||'–',r.hs.map(x=>x[0]).join(', '),fmU(r.ov)]),u,lc:[1,2,3,4]};
 /* lời văn mặc định */
 const ev=[L3(`Tài sản tại trạm của Chi nhánh ${b} ngày ${vnd(S.B)} là ${fmM(c)} triệu ${u}${sa?`, ${c>=a?'tăng':'giảm'} ${fmM(Math.abs(c-a))} triệu ${u} so với ngày ${vnd(S.A)}`:''}.`,`Site assets of Branch ${b} on ${vnd(S.B)} total ${fmM(c)} million ${u}${sa?`, ${c>=a?'up':'down'} ${fmM(Math.abs(c-a))} million ${u} from ${vnd(S.A)}`:''}.`,`Byen sou sit Branch ${b} nan dat ${vnd(S.B)} se ${fmM(c)} milyon ${u}${sa?`, ${c>=a?'yo monte':'yo desann'} ${fmM(Math.abs(c-a))} milyon ${u} konpare ak ${vnd(S.A)}`:''}.`)];
 const tp=al.slice(0,3).map(x=>x.s+' (+'+fmU(x.dv)+' '+u+')').join(', ');if(al.length)ev.push(L3(`${al.length} trạm tăng từ ${dn0.format(S.cfg.thr)} USD trở lên, lớn nhất ${tp}.`,`${al.length} sites increased by ${dn0.format(S.cfg.thr)} USD or more, largest: ${tp}.`,`${al.length} sit monte ${dn0.format(S.cfg.thr)} USD oswa plis, pi gwo: ${tp}.`));
 ev.push(L3(`Chỉ ${o.ok}/${o.gk} trạm đúng nhân viên giao khoán đứng tên tài sản; ${o.bad} trạm sai, tỷ lệ sai giao khoán ${dn0.format(rate(o))}% (toàn mạng ${dn0.format(rate(Z.T))}%); giá trị tài sản đứng tên sai ${fmU(o.v)} ${u}.`,`Only ${o.ok}/${o.gk} sites have their assets held by the assigned staff; ${o.bad} sites are mismatched, an assignment error rate of ${dn0.format(rate(o))}% (network: ${dn0.format(rate(Z.T))}%); assets under the wrong holder: ${fmU(o.v)} ${u}.`,`Sèlman ${o.ok}/${o.gk} sit gen byen yo sou non anplwaye ki asiyen an; ${o.bad} sit pa kòrèk, to erè asiyasyon ${dn0.format(rate(o))}% (tout rezo a: ${dn0.format(rate(Z.T))}%); byen sou move non: ${fmU(o.v)} ${u}.`));
 const c1=CAUSE.filter(x=>o.c[x[0]]).sort((p,q)=>o.c[q[0]][0]-o.c[p[0]][0])[0];if(c1)ev.push(L3(`Nguyên nhân chính: ${c1[1].toLowerCase()} – ${o.c[c1[0]][0]} trạm (${dn0.format(o.c[c1[0]][0]/n*100)}% số trạm sai).`,`Main cause: ${docTrS(c1[1]).toLowerCase()} – ${o.c[c1[0]][0]} sites (${dn0.format(o.c[c1[0]][0]/n*100)}% of mismatched sites).`,`Koz prensipal: ${docTrS(c1[1]).toLowerCase()} – ${o.c[c1[0]][0]} sit (${dn0.format(o.c[c1[0]][0]/n*100)}% sit ki pa kòrèk yo).`));
 const mt=many.slice(0,3).map(h=>h.g+' ('+h.b[b]+' '+L3('trạm','sites','sit')+')').join(', ');if(many.length)ev.push(L3(`${many.length} nhân viên đứng tên từ ${bcThr()} trạm trở lên tại chi nhánh, nhiều nhất ${mt}.`,`${many.length} staff in the branch hold assets at ${bcThr()} sites or more, the largest being ${mt}.`,`${many.length} anplwaye nan branch lan gen byen nan ${bcThr()} sit oswa plis, pi gwo yo se ${mt}.`));
 const hh=Object.entries(o.h).sort((p,q)=>q[1]-p[1]),yc=[],hn=hh.slice(0,2).map(x=>x[0]).join(', '),q=k=>o.c[k][0];
 if(o.c.C2)yc.push(L3(`Chuyển tài sản ${q('C2')} trạm đang đứng tên ${hn} về đúng nhân viên giao khoán từng trạm.`,`Transfer the assets of ${q('C2')} sites held by ${hn} to the assigned staff of each site.`,`Transfere byen ${q('C2')} sit ki sou non ${hn} bay anplwaye ki asiyen nan chak sit.`));
 if(o.c.C5)yc.push(L3(`Gom tài sản ${q('C5')} trạm có nhiều người đứng tên về một nhân viên giao khoán.`,`Consolidate the assets of ${q('C5')} sites with several holders under one assigned staff member.`,`Mete byen ${q('C5')} sit ki gen plizyè moun sou yon sèl anplwaye ki asiyen.`));
 if(o.c.C1)yc.push(L3(`Cập nhật tên trên hệ thống và bàn giao tài sản cho nhân viên giao khoán tại ${q('C1')} trạm.`,`Update names in the system and hand over assets to the assigned staff at ${q('C1')} sites.`,`Mete non yo ajou nan sistèm nan epi remèt byen yo bay anplwaye ki asiyen nan ${q('C1')} sit.`));
 if(o.c.C4)yc.push(L3(`Lập biên bản bàn giao tài sản ${q('C4')} trạm đã đổi giao khoán.`,`Draw up handover records for ${q('C4')} reassigned sites.`,`Fè pwosè-vèbal remiz pou ${q('C4')} sit ki chanje asiyasyon.`));
 if(o.c.C3)yc.push(L3(`Thu hồi, bàn giao lại tài sản ${q('C3')} trạm có người đứng tên không còn trong danh sách giao khoán.`,`Recover and hand over the assets of ${q('C3')} sites whose holder is no longer on the assignment list.`,`Rekipere epi remèt byen ${q('C3')} sit kote moun ki gen non an pa sou lis asiyasyon an ankò.`));
 if(o.c.C6)yc.push(L3(`Bổ sung ${q('C6')} trạm có tài sản vào danh sách giao khoán.`,`Add ${q('C6')} sites with assets to the assignment list.`,`Ajoute ${q('C6')} sit ki gen byen nan lis asiyasyon an.`));
 if(al.length&&bcOn(2))yc.push(L3(`Giải trình ${al.length} trạm tăng đột biến tại Phụ lục.`,`Justify the ${al.length} sites with a sharp increase listed in the Appendix.`,`Bay eksplikasyon pou ${al.length} sit ki monte sevè nan Anèks la.`));
 const th=L3([`Chi nhánh điền cột "Kết quả xử lý", "Ngày hoàn thành" trong file Excel gửi kèm và gửi lại Phòng Quản lý tài sản trước ngày ${bcV('han')}.`,'Trường hợp danh sách giao khoán chưa đúng thực tế, chi nhánh cập nhật lại danh sách giao khoán và gửi kèm.','Phòng Quản lý tài sản đối soát lại sau thời hạn trên và báo cáo Tổng Giám đốc kết quả từng chi nhánh.'],
  [`The branch fills in the "Result" and "Completion date" columns of the attached Excel file and returns it to the Asset Management Department before ${bcV('han')}.`,'If the assignment list does not match reality, the branch updates it and sends it along.','The Asset Management Department will re-check after this deadline and report each branch\'s results to the CEO.'],
  [`Branch lan ranpli kolòn "Rezilta" ak "Dat fini" nan fichye Excel ki atache a epi voye l tounen bay Sèvis Jesyon Byen anvan ${bcV('han')}.`,'Si lis asiyasyon an pa koresponn ak reyalite a, branch lan mete l ajou epi voye l ansanm.','Sèvis Jesyon Byen ap verifye ankò apre dat sa a epi fè rapò rezilta chak branch bay Direktè Jeneral la.']);
 return{Tb,o,al,def:{so:'',ty:L3(`V/v kết quả đối soát tài sản trạm, giao khoán trạm tháng ${p2(BCD.mm)}/${BCD.yy} và yêu cầu xử lý – Chi nhánh ${b}`,`Re: site asset and site assignment reconciliation for ${p2(BCD.mm)}/${BCD.yy} and required actions – Branch ${b}`,`Konsènan: rapwochman byen sou sit ak asiyasyon sit pou ${p2(BCD.mm)}/${BCD.yy} ak aksyon pou fè – Branch ${b}`),kg:L3(`Giám đốc Chi nhánh ${b}`,`Director, Branch ${b}`,`Direktè Branch ${b}`),
  cc:L3(`Căn cứ số liệu tài sản tại trạm trên hệ thống chốt ngày ${vnd(S.B)}${S.A?' và ngày '+vnd(S.A):''};\nCăn cứ danh sách giao khoán trạm cho nhân viên hiện hành;`,`Based on the site asset data in the system as of ${vnd(S.B)}${S.A?' and '+vnd(S.A):''};\nBased on the current site assignment list;`,`Dapre done byen sou sit nan sistèm nan nan dat ${vnd(S.B)}${S.A?' ak '+vnd(S.A):''};\nDapre lis asiyasyon sit ki an vigè a;`),ev:ev.join('\n'),yc:yc.join('\n'),th:th.join('\n')}}}
function bcCnHtml(b,Z,full){const K=bcCnData(b,Z),T=K.Tb,lim=full?0:40,V=k=>{const v=BCK[bcK(b,k)];return v!=null&&v!==''?v:K.def[k]},H=(id,t)=>`<p id="bcs-${id}" style="margin:12px 0 4px"><b>${t}</b></p>`;
 let n=0;const sec=(t,body)=>`<p style="margin:8px 0 2px"><b>${++n}. ${t}</b></p>${body}`,ref=x=>`<p style="margin:0 0 4px;font-size:11pt"><i>${x}</i></p>`;
 let pn=0;const PL=[];const pl=(t,tb)=>{pn++;PL.push(`${PB}<p align="center" style="margin:0 0 2px;font-size:13pt"><b>PHỤ LỤC ${p2(pn)}</b></p><p align="center" style="margin:0 0 2px"><b>${t}</b></p><p align="center" style="margin:0 0 8px"><i>${L3('(Kèm theo Thông báo số ','(Attached to Notice No. ','(Ann atachman Avi nimewo ')}${esc(V('so'))||'……'} ${L3('ngày','dated','dat')} ${vnd(new Date().toISOString().slice(0,10))})</i></p>${bcTbl(tb,lim)}`);return L3('Phụ lục ','Appendix ','Anèks ')+p2(pn)};
 const c2=bcOn(2);const plGk=pl(L3('DANH SÁCH TRẠM SAI GIAO KHOÁN – CHI NHÁNH ','MISMATCHED SITES – BRANCH ','LIS SIT KI PA KÒRÈK – BRANCH ')+esc(b),T.pgk),plNv=T.pnv.r.length?pl(L3('NHÂN VIÊN ĐỨNG TÊN TỪ '+bcThr()+' TRẠM TRỞ LÊN – CHI NHÁNH ','STAFF HOLDING '+bcThr()+' SITES OR MORE – BRANCH ','ANPLWAYE KI GEN '+bcThr()+' SIT OSWA PLIS – BRANCH ')+esc(b),T.pnv):'',plDb=c2&&T.pdb.r.length?pl(L3('TRẠM TĂNG ĐỘT BIẾN – CHI NHÁNH ','SITES WITH A SHARP INCREASE – BRANCH ','SIT KI MONTE SEVÈ – BRANCH ')+esc(b),T.pdb):'';
 return docTr(`${bcHead(false,V('so'))}<p align="center" style="margin:12px 0 0;font-size:15pt"><b>THÔNG BÁO</b></p><p align="center" style="margin:2px 0 10px"><b>${esc(V('ty'))}</b></p><p align="center" style="margin:0 0 8px">Kính gửi: ${esc(V('kg'))}</p>
 ${bcLines(V('cc')).map(x=>bcP(esc(x))).join('')}${bcP(L3('Phòng Quản lý tài sản thông báo kết quả đối soát tài sản trạm và giao khoán trạm tại Chi nhánh '+esc(b)+' như sau:','The Asset Management Department notifies the results of the site asset and site assignment reconciliation for Branch '+esc(b)+' as follows:','Sèvis Jesyon Byen enfòme rezilta rapwochman byen sou sit ak asiyasyon sit pou Branch '+esc(b)+' konsa:'))}
 ${H('i','I. KẾT QUẢ ĐỐI SOÁT')}${bcOn(1)?sec('Tài sản tại trạm',bcTbl(T.ts)):''}${c2?sec(L3('Trạm tăng đột biến (từ '+dn0.format(S.cfg.thr)+' USD so với kỳ trước)','Sites with a sharp increase ('+dn0.format(S.cfg.thr)+' USD or more vs. previous period)','Sit ki monte sevè ('+dn0.format(S.cfg.thr)+' USD oswa plis konpare ak peryòd anvan)'),bcTbl(T.tdb)+(plDb?ref(L3('Danh sách từng trạm tại ','Site-by-site list in ','Lis sit pa sit nan ')+plDb+'.'):'')):''}
 ${sec('Đối soát giao khoán trạm',bcTbl(T.tgk)+ref(L3('Danh sách từng trạm sai tại ','List of mismatched sites in ','Lis sit ki pa kòrèk nan ')+plGk+'.'))}${sec('Nguyên nhân sai giao khoán',bcFig(1,L3('Cơ cấu nguyên nhân sai – Chi nhánh ','Breakdown of causes – Branch ','Repatisyon koz yo – Branch ')+esc(b)+' ('+L3('tỷ lệ sai ','error rate ','to erè ')+dn0.format(rate(K.o))+'%)',T.f1)+bcTbl(T.tcz))}
 ${sec(L3('Nhân viên đứng tên quá nhiều trạm (từ '+bcThr()+' trạm trở lên)','Staff holding too many sites ('+bcThr()+' or more)','Anplwaye ki gen twòp sit ('+bcThr()+' oswa plis)'),(T.f2?bcFig(2,L3('Số trạm đứng tên của nhân viên tại chi nhánh','Sites held by staff in the branch','Sit sou non anplwaye nan branch lan'),T.f2):'')+bcTbl(T.tnv)+(plNv?ref(L3('Danh sách đầy đủ tại ','Full list in ','Lis konplè nan ')+plNv+'.'):''))}
 ${H('ii','II. ĐÁNH GIÁ')}${bcLines(V('ev')).map(x=>bcP('- '+esc(x))).join('')}${H('iii','III. YÊU CẦU CHI NHÁNH THỰC HIỆN')}${bcLines(V('yc')).map(x=>bcP('- '+esc(x))).join('')}${H('iv','IV. THỜI HẠN VÀ BÁO CÁO KẾT QUẢ')}${bcLines(V('th')).map(x=>bcP('- '+esc(x))).join('')}
 ${bcSign(bcV('kyCn'),bcV('nnCn'))}<div id="bcs-pl">${PL.join('')}</div>`)}
async function bcCnEd(G,Z,b){if(!BCD||BCD.lg!==DLG)BCD=await bcData(G,Z);await waLoad();if(!b){$('#bcB').innerHTML='<div class="card mu">Không có chi nhánh nào sai giao khoán.</div>';return}BCF.cn=b;const K=bcCnData(b,Z),o=K.o,cv=k=>{const v=BCK[bcK(b,k)];return v!=null&&v!==''?v:K.def[k]};
 const F=(k,l,ta,r)=>bcF('data-ck',k,l,cv(k),ta,r),F2=(k,l,ta,r)=>bcF('data-k',k,l,bcV(k),ta,r);
 const brs=Object.values(Z.B).filter(x=>x.rows.length).sort((p,q)=>rate(q)-rate(p));
 $('#bcB').innerHTML=`<div class="bcchips">${brs.map(x=>`<button type="button" data-cb="${x.b}" class="${x.b===b?'on':''}"><b>${x.b}</b><span style="color:${rcol(rate(x))}">${dn0.format(rate(x))}%</span></button>`).join('')}</div>
 <div class="bcbar"><button class="btn p s" type="button" id="cnW">Tải thông báo ${b} kèm phụ lục (.doc)</button><button class="btn s" type="button" id="cnX">Tải file Excel ${b}</button><button class="btn s" type="button" id="bcAll">Tải Excel tất cả chi nhánh</button><button class="btn s wa" type="button" id="waGo">Gửi WhatsApp ${b}</button><button class="btn s" type="button" id="cnRs">Lập lại lời văn</button>${dlgSel()}<span class="mu">Chi nhánh ${b}: ${o.bad} trạm sai / ${o.gk} · tỷ lệ sai ${dn0.format(rate(o))}% · sửa bên trái, bản Word cập nhật ngay.</span></div>
 <div class="bcw"><div class="card bcf"><h3>Nội dung hiển thị</h3><label class="ck"><input type="checkbox" data-sh="1" ${bcOn(1)?'checked':''}> Tài sản tại trạm</label><label class="ck"><input type="checkbox" data-sh="2" ${bcOn(2)?'checked':''}> Trạm tăng đột biến</label>
 <h3 style="margin-top:12px">Thông tin thông báo – ${b}</h3>${F('so','Số hiệu')}${F('ty','Trích yếu',1,2)}${F('kg','Kính gửi')}${F('cc','Căn cứ (mỗi dòng 1 căn cứ)',1,3)}
 <h3 style="margin-top:12px">Lời văn – ${b}</h3>${F('ev','II. Đánh giá (mỗi dòng 1 ý)',1,7)}${F('yc','III. Yêu cầu chi nhánh thực hiện',1,7)}${F('th','IV. Thời hạn và báo cáo kết quả',1,4)}
 <h3 style="margin-top:12px">WhatsApp – ${b}</h3><label>Số WhatsApp Giám đốc chi nhánh ${b} (kèm mã nước, ví dụ 509…)<input type="text" id="waNum" value="${esc(WA.n[b]||'')}" placeholder="Để trống: tự chọn người nhận / nhóm"></label><label>Ngôn ngữ tin nhắn<select id="waLang">${[['vi','Tiếng Việt'],['en','English'],['ht','Kreyòl ayisyen'],['fr','Français']].map(([k,t])=>`<option value="${k}" ${WA.lang===k?'selected':''}>${t}</option>`).join('')}</select></label><label>Xem trước tin nhắn<textarea id="waPv" rows="10" readonly>${esc(waMsg(b,Z,WA.lang))}</textarea></label><div style="display:flex;gap:6px;margin-top:6px"><button class="btn s wa" type="button" id="waGo2">Mở WhatsApp gửi</button><button class="btn s" type="button" id="waCp">Sao chép tin nhắn</button></div>
 <h3 style="margin-top:12px">Chung cho mọi chi nhánh</h3>${F2('han','Hạn gửi kết quả')}${F2('kyCn','Người ký (mỗi dòng 1 chức danh, xếp từ trái sang phải)',1,2)}${F2('nnCn','Nơi nhận',1,3)}${F2('dv','Đơn vị')}${F2('ph','Phòng')}${F2('dd','Địa danh')}</div>
 <div class="bcr"><div class="bct">${[['i','I. Kết quả'],['ii','II. Đánh giá'],['iii','III. Yêu cầu'],['iv','IV. Thời hạn'],['pl','Phụ lục']].map(([k,t])=>`<button type="button" data-s="${k}">${t}</button>`).join('')}</div><div class="bcv" id="bcv"><div class="bcp nt" id="bcpg"></div></div></div></div>`;
 const pv=()=>{$('#bcpg').innerHTML=bcCnHtml(b,Z,false)};pv();
 $$('#bcB [data-ck]').forEach(i=>i.oninput=()=>{BCK[bcK(b,i.dataset.ck)]=i.value;bcSave();pv()});
 $$('#bcB [data-k]').forEach(i=>i.oninput=()=>{BCK[bkL(i.dataset.k)]=i.value;bcSave();pv()});
 $$('#bcB [data-sh]').forEach(i=>i.onchange=()=>{BCK['show'+i.dataset.sh]=i.checked;bcSave();vBc()});bcNav();dlgBind();
 $$('#bcB [data-cb]').forEach(x=>x.onclick=()=>{BCF.cn=x.dataset.cb;vBc()});$('#cnX').onclick=()=>bcXlsBr(b);$('#bcAll').onclick=bcXlsAll;
 const go=()=>waOpen(b,Z);$('#waGo').onclick=go;$('#waGo2').onclick=go;
 $('#waNum').onchange=async e=>{WA.n[b]=e.target.value.trim();await waSave();toast('Đã lưu số WhatsApp '+b)};
 $('#waLang').onchange=async e=>{WA.lang=e.target.value;await waSave();$('#waPv').value=waMsg(b,Z,WA.lang)};
 $('#waCp').onclick=async()=>{try{await navigator.clipboard.writeText(waMsg(b,Z,WA.lang));toast('Đã sao chép tin nhắn')}catch(e){$('#waPv').select();document.execCommand('copy');toast('Đã sao chép tin nhắn')}};
 $('#cnW').onclick=()=>bcDoc(bcCnHtml(b,Z,true),'Thong_bao_giao_khoan_'+b+'_'+S.B+(DLG==='vi'?'':'_'+DLG.toUpperCase())+'.doc');
 $('#cnRs').onclick=()=>{if(!confirm('Lập lại lời văn thông báo chi nhánh '+b+'? Phần anh đã sửa sẽ mất.'))return;for(const k of['ty','kg','cc','ev','yc','th'])delete BCK[bcK(b,k)];bcSave();vBc()}}

/* ===== WHATSAPP ===== */
let WA=null;async function waLoad(){if(WA)return WA;try{WA=await ST.get('wa')||{}}catch(e){WA={}}WA.n=WA.n||{};WA.lang=WA.lang||(S.lang==='ht'?'ht':S.lang==='en'?'en':'vi');return WA}
async function waSave(){try{await ST.set('wa',WA)}catch(e){toast('Không lưu được số WhatsApp lên hệ thống')}}
const WAT={vi:{t:'Đối soát tài sản trạm và giao khoán',br:'Chi nhánh',gk:'Trạm giao khoán',ok:'Đúng',bad:'Sai',cb:'Chưa bàn giao cho nhân viên giao khoán',bs:'Bàn giao chưa đúng (nhiều người đứng tên, đổi giao khoán chưa chuyển)',cg:'Trạm có tài sản chưa giao khoán',v:'Giá trị tài sản đứng tên sai',gt:'Tỷ lệ giá trị tài sản đứng tên sai',kp:'Chỉ tiêu KPI',ach:'Đạt',no:'Không đạt',top:'riêng',holds:'đang đứng tên',st:'trạm',req:'Đề nghị chi nhánh xử lý và gửi kết quả trước',file:'Danh sách chi tiết trong file Excel gửi kèm.',m:'triệu'},
 en:{t:'Site asset and site assignment reconciliation',br:'Branch',gk:'Assigned sites',ok:'Correct',bad:'Wrong',cb:'Not handed over to assigned staff',bs:'Handed over incorrectly (several holders, reassigned not transferred)',cg:'Sites with assets not assigned',v:'Asset value under wrong holder',gt:'Share of asset value under wrong holder',kp:'KPI targets',ach:'Achieved',no:'Not achieved',top:'of which',holds:'holds',st:'sites',req:'Please process and send the results before',file:'Detailed list in the attached Excel file.',m:'million'},
 ht:{t:'Rapwochman byen sou sit ak asiyasyon sit',br:'Branch',gk:'Sit asiyen',ok:'Kòrèk',bad:'Pa kòrèk',cb:'Pa remèt bay anplwaye ki asiyen an',bs:'Remèt mal (plizyè moun, chanje asiyasyon men pa transfere)',cg:'Sit ki gen byen men pa asiyen',v:'Valè byen sou move non',top:'ladan yo',holds:'gen',st:'sit',req:'Tanpri trete epi voye rezilta yo anvan',file:'Lis detaye a nan fichye Excel ki atache a.',m:'milyon'},
 fr:{t:'Rapprochement des actifs de site et des affectations',br:'Branche',gk:'Sites affectés',ok:'Conformes',bad:'Non conformes',cb:'Non remis à l\'agent affecté',bs:'Remise incorrecte (plusieurs détenteurs, réaffectation non transférée)',cg:'Sites avec actifs non affectés',v:'Valeur des actifs au mauvais détenteur',gt:'Part de la valeur au mauvais détenteur',kp:'Objectifs KPI',ach:'Atteint',no:'Non atteint',top:'dont',holds:'détient',st:'sites',req:'Merci de traiter et d\'envoyer les résultats avant le',file:'Liste détaillée dans le fichier Excel joint.',m:'millions'}};
function waMsg(b,Z,lang){const L=WAT[lang]||WAT.vi,o=Z.B[b],u=uName(),n=k=>(o.c[k]||[0])[0];const h=Object.entries(o.h).sort((p,q)=>q[1]-p[1])[0];const cb=n('C2')+n('C1')+n('C3'),bs=n('C5')+n('C4');
 return[`📋 *NATCOM – ${lang==='vi'?'Phòng QLTS':lang==='fr'?'Service Gestion des Actifs':lang==='ht'?'Sèvis Jesyon Byen':'Asset Management Dept.'}*`,`${L.t} – *${L.br} ${b}* (${vnd(S.B)})`,'',
  `• ${L.gk}: ${o.gk} · ${L.ok}: ${o.ok} · ${L.bad}: *${o.bad} (${dn0.format(rate(o))}%)*`,
  `• ${L.cb}: *${cb} ${L.st}*${h&&n('C2')?` (${L.top} ${h[0]} ${L.holds} ${h[1]} ${L.st})`:''}`,`• ${L.bs}: *${bs} ${L.st}*`,`• ${L.cg}: ${n('C6')}`,`• ${L.v}: ${fmU(o.v)} ${u}`,'',
  `👉 ${L.req} *${bcV('han')}*. ${L.file}`].join('\n')}
function waOpen(b,Z){const num=String(WA.n[b]||'').replace(/\D/g,''),txt=encodeURIComponent(waMsg(b,Z,WA.lang));window.open('https://wa.me/'+(num?num:'')+'?text='+txt,'_blank','noopener')}

/* ===== TRA SERIAL (chỉ admin) ===== */
const SERX={k:'',md:'sn',m:null,info:null,out:null};
async function serLoad(){if(SERX.m)return SERX;ld('Đang tải danh sách serial…');const x=await ST.get('serial');ld('');if(!x)return null;const B=serBuild(x);SERX.m=B.m;SERX.info=B.info;return SERX}
function serBuild(x){
 const m=new Map();for(const ln of x.L.split('\n')){const p=ln.split('\t');const k=serK(p[0]);const v=[p[0],+p[1],+p[2],+p[3],p[4]||'',p[5]==='L'];const o=m.get(k);if(o)o.push(v);else m.set(k,[v])}
 return{m,info:{d:x.d,file:x.file,n:x.L?x.L.split('\n').length:0,R:x.R,C:x.C,W:x.W}}}
const serK=s=>String(s).trim().toUpperCase().replace(/\s+/g,'');
function serLook(list,X){X=X||SERX;const I=X.info,out=[];
 for(const sn of list){const hit=X.m.get(serK(sn));if(!hit){out.push({sn,code:'',name:'',cab:'',site:'',br:'',mgr:'',note:'Không tìm thấy trong file tài sản'});continue}
  for(const[s0,ri,ci,wi,mg,lq]of hit){const raw=I.R[ri]||'',code=I.C[ci]||'',wh=I.W[wi]||'';const z=raw?res(raw):null;const site=z?z.s.replace(/\*$/,''):'';
   let br=z&&z.b!=='?'?z.b:'';if(!raw&&wh)br=whBr(wh)||'';
   const note=!raw?(wh?'Đang ở kho '+wh:'Chưa gán trạm'):(z&&(z.k==='guess'||z.k==='unk')?'Mã trạm chưa có trong danh sách trạm':'')+(hit.length>1?(z&&(z.k==='guess'||z.k==='unk')?'; ':'')+'Serial trùng '+hit.length+' dòng':'');
   const nt=[lq?'Đã thanh lý':'',note].filter(Boolean).join('; ');
   out.push({sn:s0,code,name:((X.names&&X.names[code])||D.names[code]||[''])[0],cab:raw&&raw!==site?raw:'',site,br,mgr:mg,note:nt})}}
 return out}
async function serRead(f){const ab=await f.arrayBuffer();const wb=XLSX.read(ab,{type:'array'});const ws=wb.Sheets[wb.SheetNames[0]];const rs=XLSX.utils.sheet_to_json(ws,{header:1,defval:'',raw:false});
 const L=rs.map(r=>String(r[0]??'').trim()).filter(Boolean);if(L.length&&/serial|s\/n|^sn$|số serial|so serial/i.test(L[0]))L.shift();return L}
async function vSer(){const el0=$('#p-ser');
 if(!S.admin){el0.innerHTML=emptyState('Tra serial chỉ dành cho admin','Đăng nhập admin để dùng chức năng này.','<button class="btn p" type="button" id="srLg">Đăng nhập admin</button>');$('#srLg').onclick=()=>adminLogin(()=>vSer());return}
 el0.innerHTML=`<div class="sub" id="serSub">${[['sn','1. Theo serial'],['mh','2. Theo mã hàng, mã trạm']].map(([k,t])=>`<button type="button" data-k="${k}" class="${SERX.md===k?'on':''}">${t}</button>`).join('')}</div><div id="serB"></div>`;
 $$('#serSub button').forEach(b=>b.onclick=()=>{SERX.md=b.dataset.k;vSer()});const el=$('#serB');
 if(SERX.md==='mh')return vMh(el);
 const X=await serLoad();if(!el.isConnected)return;
 if(!X){el.innerHTML=emptyState('Chưa có danh sách serial','Nạp lại file Tổng tài sản trạm (kỳ mới nhất) ở tab Nạp dữ liệu; tool lưu serial để tra cứu.','<button class="btn p" type="button" data-go="tab:imp">Nạp dữ liệu</button>');return}
 const I=X.info,o=SERX.out;
 el.innerHTML=`<div class="card"><h3>Tra serial <small>dữ liệu tài sản ngày ${vnd(I.d)} · ${I.n.toLocaleString('vi-VN')} serial · ${esc(I.file||'')}</small></h3>
 <p class="mu" style="margin:0 0 10px">Nạp file Excel/CSV có serial ở <b>cột A</b> (dòng tiêu đề tự bỏ qua) hoặc dán danh sách serial vào ô bên dưới. Tool trả về file có cột A serial, B mã hàng, C tên hàng, D mã tủ, E mã trạm, F chi nhánh.</p>
 <div class="srin"><label class="drop" id="srDrop"><input type="file" id="srF" accept=".xlsx,.xls,.csv,.txt" hidden><b>Chọn hoặc kéo thả file serial</b><span class="mu">cột A là serial</span></label>
 <div><textarea id="srT" rows="5" placeholder="Hoặc dán serial, mỗi dòng 1 serial"></textarea><button class="btn p s" type="button" id="srGo" style="margin-top:6px">Tra cứu</button></div></div></div>
 ${o?`<div class="gap"></div><div class="k">${kpi('Serial tra',o.n,o.file||'','o')}${kpi('Tìm thấy',o.found,o.n?nf0.format(o.found/o.n*100)+'%':'','g')}${kpi('Không tìm thấy',o.n-o.found,'','w')}${kpi('Serial trùng',o.dup,'xuất hiện nhiều dòng')}</div>
 <div class="card"><h3>Kết quả <span class="r"><button class="btn s p" type="button" id="srX">Tải file kết quả (.xlsx)</button></span></h3>${tbl('srt',[{h:'Serial',k:'sn',l:1},{h:'Mã hàng',k:'code',l:1},{h:'Tên hàng',k:'name',l:1},{h:'Mã tủ',k:'cab',l:1},{h:'Mã trạm',k:'site',l:1,f:x=>x.site?`<a href="#" data-go="st:${esc(x.site)}">${esc(x.site)}</a>`:''},{h:'Chi nhánh',k:'br',l:1},{h:'Người đứng tên',k:'mgr',l:1},{h:'Ghi chú',k:'note',l:1,f:x=>x.note?`<span class="${/Không tìm/.test(x.note)?'red':'mu'}">${esc(x.note)}</span>`:''}],o.rows,{h:560})}</div>`:''}`;
 const run=async(list,file,src)=>{if(!list.length&&src&&src.name&&await tkDoi(src,'',file))return;if(!list.length){toast('Không có serial nào');return}ld('Đang tra '+list.length+' serial…');await new Promise(r=>setTimeout(r,30));const rows=serLook(list);ld('');
  SERX.out=serSum(rows,list,SERX,file);if(!SERX.out.found&&await tkDoi(src&&src.name?src:null,typeof src==='string'?src:'',file))return;vSer()};
 $('#srF').onchange=async e=>{const f=e.target.files[0];if(f)run(await serRead(f),f.name,f)};
 const dp=$('#srDrop');dp.ondragover=e=>{e.preventDefault();dp.classList.add('on')};dp.ondragleave=()=>dp.classList.remove('on');dp.ondrop=async e=>{e.preventDefault();dp.classList.remove('on');const f=e.dataTransfer.files[0];if(f)run(await serRead(f),f.name,f)};
 $('#srGo').onclick=()=>run($('#srT').value.split(/[\r\n,;\t]+/).map(s=>s.trim()).filter(Boolean),'dán tay',$('#srT').value);
 if(o)$('#srX').onclick=()=>serXls(o)}

function serSum(rows,list,X,file){const f=list.filter(s=>X.m.has(serK(s))).length;return{rows,n:list.length,found:f,dup:list.filter(s=>(X.m.get(serK(s))||[]).length>1).length,file,d:X.info.d,site:rows.filter(r=>r.site).length,wh:rows.filter(r=>/kho/.test(r.note)).length,liq:rows.filter(r=>/thanh lý/.test(r.note)).length}}
const serEn=t=>String(t||'').split('; ').filter(Boolean).map(x=>x==='Không tìm thấy trong file tài sản'?'Not found in asset file':x==='Đã thanh lý'?'Liquidated':x==='Chưa gán trạm'?'Not assigned to a site':x==='Mã trạm chưa có trong danh sách trạm'?'Site code not in site list':/^Đang ở kho /.test(x)?'In warehouse '+x.slice(11):/^Serial trùng /.test(x)?'Duplicate serial ('+x.replace(/\D+/g,'')+' rows)':x).join('; ');
const nameEn=n=>{const p=String(n||'').split('|');return(p.length>1?p.slice(1).join('|'):p[0]).trim()};
function serXls(o){const wb=XLSX.utils.book_new();const aoa=[['Serial','Item code','Item name','Cabinet code','Site code','Branch','Holder','Note'],...o.rows.map(r=>[r.sn,r.code,nameEn(r.name),r.cab,r.site,r.br,r.mgr,serEn(r.note)])];const ws=XLSX.utils.aoa_to_sheet(aoa);ws['!cols']=[22,10,46,14,12,10,26,34].map(w=>({wch:w}));{const sm=sumAoa(aoa,[5,4],[],'Serials');sm[sm.length-1][0]='TOTAL';const ws2=XLSX.utils.aoa_to_sheet(sm);ws2['!cols']=[12,12,10].map(w=>({wch:w}));XLSX.utils.book_append_sheet(wb,ws2,'Summary by site');const si=sumAoa(aoa,[1,2],[],'Serials');si[si.length-1][0]='TOTAL';const ws3=XLSX.utils.aoa_to_sheet(si);ws3['!cols']=[10,46,10].map(w=>({wch:w}));XLSX.utils.book_append_sheet(wb,ws3,'Summary by item')}XLSX.utils.book_append_sheet(wb,ws,'Detail');xWrite(wb,'Serial_lookup_'+String(o.file||'').replace(/\.[^.]+$/,'').replace(/^[0-9a-f]{8}-/,'')+'_'+(o.d||'')+'.xlsx')}

/* ===== TRA MÃ HÀNG: file có mã hàng → trạm nào có, số lượng bao nhiêu (tài sản tại trạm kỳ đang chọn) ===== */
const MHX={sites:null,fs:'',fq:'',list:null,pairs:null,srcS:'',all:false,file:'',src:'',bad:0,f:''};
const mhTok=v=>String(v??'').split(/[\s,;|]+/).map(x=>x.trim()).filter(Boolean).map(mc);
const mhOk=c=>/^(?=.*\d)[A-Z0-9][A-Z0-9._\-\/]{2,29}$/.test(c);
const mhKnown=sn=>{const K=new Set(Object.keys(D.names||{}).map(mc));for(const r of(sn&&sn.a)||[])K.add(r[1]);return K};
/* đọc ô mã trạm; ok=1: chỉ lấy mã đã nhận ra */
function mhSites(v,ok){const w=cl(v);if(!w)return[];const g=x=>{const z=res(x);return!!z&&(z.k==='ok'||z.k==='tt'||z.k==='route')};if(g(w))return[w];const t=w.split(/[\s,;|]+/).filter(Boolean),k=t.filter(g);return ok||k.length?k:[w]}
/* bỏ cặp trùng; không dòng nào có mã trạm thì coi như chỉ có mã hàng */
function mhPairs(P){if(!P.some(x=>x[1]))return null;const m=new Map();for(const x of P)m.set(x.join('\t'),x);return[...m.values()]}
/* dán tay: mỗi dòng "mã hàng [mã trạm]" */
function mhPaste(txt,K){const P=[],L=[],SS=[];let bad=0;for(const ln of txt.split(/\r?\n/)){const c=[],z=[];for(const t of mhTok(ln)){if(!K.has(t)&&(mhSites(t,1).length||toSite(t)))z.push(t);else if(mhOk(t))c.push(t);else bad++}L.push(...c);SS.push(...z);for(const a of c){if(z.length)for(const b of z)P.push([a,b]);else P.push([a,''])}}return{list:[...new Set(L)],pairs:mhPairs(P),sites:[...new Set(SS)],src:'',srcS:'',bad}}
/* cột chỉ có mã trạm */
function mhSiteList(wb){let b=null;for(const sn of wb.SheetNames){const rs=rows(wb.Sheets[sn]),n=new Map(),t=new Map();for(const r of rs)r.forEach((v,j)=>{if(v===''||v==null)return;t.set(j,(t.get(j)||0)+1);if(typeof v==='string'&&(mhSites(v,1).length||toSite(cl(v))))n.set(j,(n.get(j)||0)+1)});for(const[j,x]of n)if(x>=t.get(j)*.5&&(!b||x>b.x))b={x,j,sn,rs}}
 if(!b)return null;const L=[];for(const r of b.rs){const v=r[b.j];if(v===''||v==null)continue;const k=mhSites(v,1);if(k.length)L.push(...k);else if(/^[A-Z]{2,4}_?[A-Z]*\d{1,4}$/.test(cl(v)))L.push(cl(v))}
 return{n:b.x,sites:[...new Set(L)],list:null,pairs:null,src:'sheet '+b.sn,srcS:XLSX.utils.encode_col(b.j),bad:0}}
/* tự nhận file/đoạn dán là mã hàng, mã hàng + mã trạm, hay chỉ mã trạm; không phải thì trả về null */
function tkGuess(wb,K){const m=mhPick(wb,K),t=mhSiteList(wb);if(m.k>=1&&(m.hd||m.k>=(t?t.n:0)*.5)&&m.k>=m.list.length*.3)return m;if(m.k===.6||(m.k===.5&&m.pairs)){m.k=1;return m}if(t)return t;return m.k===.5&&m.list.length?m:null}
function tkPaste(txt,K){const m=mhPaste(txt,K);if(m.list.some(c=>K.has(c)))return{...m,k:1,sites:null};if(m.sites.length)return{...m,list:null,pairs:null};return m.list.length?{...m,k:.5,sites:null}:null}
function mhSet(r,file){Object.assign(MHX,{sites:r.sites||null,fs:'',fq:'',list:r.list,pairs:r.pairs||null,srcS:r.srcS||'',all:false,src:r.src||'',bad:r.bad||0,file,f:''});for(const t of['mhg','mhd','mhp','mhs','mht'])delete TB[t]}
/* tab serial không thấy serial nào: thử hiểu theo mã hàng, mã trạm */
async function tkDoi(f,txt,file){const sn=await loadSnap(S.B);if(!sn)return false;const K=mhKnown(sn),r=f?tkGuess(await readWB(f),K):tkPaste(txt,K);if(!r||r.k===.5)return false;mhSet(r,file);SERX.md='mh';SERX.out=null;toast(trS('File không có serial, tool đã chuyển sang tìm theo mã hàng, mã trạm'),4500);await vSer();return true}
/* tab mã hàng nhận file serial: chuyển sang tra serial */
async function tkSer(list,file){const X=await serLoad();if(!X||!list.some(x=>X.m.has(serK(x))))return false;SERX.out=serSum(serLook(list),list,SERX,file);SERX.md='sn';toast(trS('File là danh sách serial, tool đã chuyển sang tìm theo serial'),4500);await vSer();return true}
/* mọi mã hàng ở các trạm trong danh sách */
function mhSiteCalc(list,sn){const W=new Map();for(const t of list){const z=res(t),s=z?z.s.replace(/\*$/,''):t;if(!W.has(s))W.set(s,{t,s,b:z?z.b:'?',n:0,v:0,m:new Map()})}
 for(const[raw,c0,q,v]of sn.a){const z=res(raw,(sn.g||{})[raw]);if(!z)continue;const s=z.s.replace(/\*$/,''),o=W.get(s);if(!o)continue;const c=mc(c0);let x=o.m.get(c);if(!x){x={c,s,b:z.b,q:0,v:0,cab:new Map(),k:z.k};o.m.set(c,x)}x.q+=q;x.v+=v;x.cab.set(raw,(x.cab.get(raw)||0)+q)}
 const G=[...W.values()],R0=[];for(const o of G){for(const x of o.m.values()){x.q=Math.round(x.q*1000)/1000;if(x.q){o.n++;o.v+=x.v;R0.push(x)}}o.note=o.n?'':'Không có số liệu của trạm này'}return{G,R:R0}}
/* từng cặp mã hàng – mã trạm; dòng không có mã trạm thì lấy mọi trạm có mã đó */
function mhPairCalc(P,sn,K){const o=mhCalc([...new Set(P.map(x=>x[0]))],sn,''),by=new Map(),G=new Map(o.G.map(g=>[g.c,g])),has=new Set();for(const x of o.R)by.set(x.c+'\t'+x.s,x);for(const[raw]of sn.a){const z=res(raw,(sn.g||{})[raw]);if(z)has.add(z.s.replace(/\*$/,''))}
 const out=[];for(const[c,t]of P){const g=G.get(c),tot=g.q;if(!t){const L=o.R.filter(x=>x.c===c);if(L.length)for(const x of L)out.push({...x,t:'',tot,note:mhNote(x)});else out.push({c,t:'',s:'',b:'',q:0,v:0,cab:new Map(),tot,note:mhMiss(g,K)});continue}
  const z=res(t),s=z?z.s.replace(/\*$/,''):t,x=by.get(c+'\t'+s);if(x)out.push({...x,t,tot,note:mhNote(x)});else out.push({c,t,s,b:z?z.b:'?',q:0,v:0,cab:new Map(),tot,note:!K.has(c)?'Mã không có trong dữ liệu':has.has(s)?'Trạm này không có mã hàng này':'Không có số liệu của trạm này'})}
 return out}
/* tìm cột mã hàng: cột có nhiều mã đã biết nhất, không có thì theo tiêu đề, cuối cùng là cột A */
function mhPick(wb,K){const HR=/^(mã hàng|ma hang|mã hàng hóa|mã hàng hoá|mã vật tư|mã vt|mã thiết bị|item code|equipment code|product code|goods code|material code|cat_mer_code|kòd atik|code|mã)$/;let best=null;
 wb.SheetNames.forEach((sn,si)=>{const rs=rows(wb.Sheets[sn]);const n=new Map(),al=new Map(),sx=new Map();let hc=-1,hr=-1;
  rs.forEach((r,i)=>{for(let j=0;j<r.length;j++){const v=r[j];if(v===''||v==null)continue;if(i<25&&hc<0&&HR.test(lc(v).normalize('NFC'))){hc=j;hr=i}const t=mhTok(v);if(t.length&&t.length<=30&&t.every(mhOk)&&t.some(c=>K.has(c)))n.set(j,(n.get(j)||0)+1);al.set(j,(al.get(j)||0)+1);if(typeof v==='string'&&/^\d{6}$/.test(v.trim()))sx.set(j,(sx.get(j)||0)+1)}});let s6=-1;if(hc<0)for(const[j,x]of sx)if(x>=al.get(j)*.8&&(s6<0||x>sx.get(s6)))s6=j;
  let c=-1,k=0;for(const[j,x]of n)if(x>k||(x===k&&(j===hc||(c!==hc&&j<c)))){c=j;k=x}
  const o=c>=0?{k,c,h:c===hc?hr:-1}:hc>=0?{k:.5,c:hc,h:hr}:s6>=0?{k:.6,c:s6,h:-1}:{k:rs.length?.1:0,c:0,h:-1};if(o.k&&(!best||o.k>best.k))best={...o,sn,rs}});
 if(!best)return{k:0,list:[],pairs:null,src:'',bad:0};
 for(const g of wb.Sheets[best.sn]['!merges']||[]){const o=(wb.Sheets[best.sn]['!ref']?XLSX.utils.decode_range(wb.Sheets[best.sn]['!ref']):{s:{r:0,c:0}}).s,r0=g.s.r-o.r,c0=g.s.c-o.c,v=(best.rs[r0]||[])[c0];if(v!==''&&v!=null&&g.s.c===g.e.c)for(let i=r0+1;i<=g.e.r-o.r&&i<best.rs.length;i++)best.rs[i][c0]=v}
 /* cột mã trạm: nhiều mã trạm/tủ nhận ra nhất, ưu tiên cột có tiêu đề mã trạm */
 const HS=/^(mã trạm|ma tram|trạm|site|site code|station|station code|mã trạm\/tủ|mã tủ|cabinet code|kòd sit)$/,sc=new Map();
 best.rs.forEach((r,i)=>{for(let j=0;j<r.length;j++){if(j===best.c)continue;const v=r[j];if(typeof v!=='string'||!v.trim())continue;if(i<25&&HS.test(lc(v).normalize('NFC')))sc.set(j,(sc.get(j)||0)+(/tủ$|cabinet/i.test(v)?.5:1e6));else if(mhSites(v,1).length||toSite(cl(v)))sc.set(j,(sc.get(j)||0)+1)}});
 let sj=-1,sk=0;for(const[j,x]of sc)if(x>sk&&(x>=1e6||x>=Math.max(1,best.k*.5))){sj=j;sk=x}
 const L=[],P=[];let bad=0;best.rs.forEach((r,i)=>{if(i<=best.h)return;const v=r[best.c];if(v===''||v==null)return;const t=mhTok(v);if(t.length&&t.every(mhOk)){L.push(...t);const z=sj>=0?mhSites(r[sj]):[];for(const c of t){if(z.length)for(const q of z)P.push([c,q]);else P.push([c,''])}}else if(best.h>=0)bad++});
 return{k:best.k,hd:best.h>=0,pairs:mhPairs(P),srcS:sj>=0?XLSX.utils.encode_col(sj):'',list:[...new Set(L)],src:'sheet '+best.sn+' · '+trS('Cột mã hàng')+': '+XLSX.utils.encode_col(best.c),bad}}
/* gộp theo mã hàng × trạm */
function mhCalc(list,sn,br){const W=new Map(list.map(c=>[c,{c,q:0,v:0,b:{},s:new Map()}]));
 for(const[raw,c0,q,v]of sn.a){const o=W.get(mc(c0));if(!o)continue;const z=res(raw,(sn.g||{})[raw]);if(!z||(br&&z.b!==br))continue;
  const k=z.s.replace(/\*$/,'');let x=o.s.get(k);if(!x){x={c:o.c,s:k,b:z.b,q:0,v:0,cab:new Map(),k:z.k};o.s.set(k,x)}
  x.q+=q;x.v+=v;x.cab.set(raw,(x.cab.get(raw)||0)+q);o.q+=q;o.v+=v;o.b[z.b]=(o.b[z.b]||0)+q}
 const r3=x=>Math.round(x*1000)/1000,G=[],R0=[];
 for(const o of W.values()){let n=0;for(const x of o.s.values()){x.q=r3(x.q);if(x.q){n++;R0.push(x)}}for(const b in o.b)o.b[b]=r3(o.b[b]);o.q=r3(o.q);o.n=n;G.push(o)}
 const ord=new Map(list.map((c,i)=>[c,i]));R0.sort((a,b)=>ord.get(a.c)-ord.get(b.c)||brOrder(a.b)-brOrder(b.b)||a.s.localeCompare(b.s));return{G,R:R0}}
const mhBr=b=>b==='?'?'Chưa rõ CN':b;
const mhUnit=c=>(D.names[c]||[])[1]||'',mhCab=x=>[...x.cab].filter(([k])=>cl(k)!==x.s).map(([k,q])=>k+(x.cab.size>1?' ('+nf2.format(q)+')':'')).join(', ');
const mhNote=x=>x.k==='route'?'Tuyến cáp nối nhiều trạm':x.k==='guess'||x.k==='unk'?'Mã trạm chưa có trong danh sách trạm':'';
const mhMiss=(o,K)=>o.q?'':K.has(o.c)?'Không có ở trạm nào':'Mã không có trong dữ liệu';
async function vMh(el){const sn=await loadSnap(S.B);if(!el.isConnected)return;
 if(!sn){el.innerHTML=emptyState('Chưa có số liệu tài sản trạm','Nạp file Tổng tài sản trạm ở tab Nạp dữ liệu.','<button class="btn p" type="button" data-go="tab:imp">Nạp dữ liệu</button>');return}
 const K=mhKnown(sn),SG=MHX.sites&&MHX.sites.length?mhSiteCalc(MHX.sites,sn):null,pm=!!MHX.pairs&&!MHX.all,o=!pm&&MHX.list&&MHX.list.length?mhCalc(MHX.list,sn,S.br):null,PR=pm?mhPairCalc(MHX.pairs,sn,K):null;if(o&&MHX.f&&!MHX.list.includes(MHX.f))MHX.f='';
 const Q=q=>nf2.format(q),R1=o?o.R.filter(x=>!MHX.f||x.c===MHX.f):[],ok=o?o.G.filter(g=>g.q).length:0,bs=o?BRS.concat(['NATCOM',TT,'?']).filter(b=>o.G.some(g=>g.b[b])):[];
 el.innerHTML=`<div class="card"><h3>Tra mã hàng ở trạm <small>Số liệu tài sản trạm ngày ${vnd(S.B)}${S.br&&!pm?' · '+esc(S.br):''}</small></h3>
 <p class="mu" style="margin:0 0 10px">File có mã hàng và mã trạm: trả về số lượng của mã đó tại đúng trạm đó. File chỉ có mã hàng: trả về tất cả trạm có mã đó. Tool tự tìm cột, không cần đúng mẫu.<br>File chỉ có mã trạm: trả về tất cả mã hàng ở trạm đó.</p>
 <div class="srin"><label class="drop" id="mhDrop"><input type="file" id="mhF" accept=".xlsx,.xlsm,.xls,.csv,.txt" hidden><b>Chọn hoặc kéo thả file mã hàng</b><span class="mu">Excel hoặc CSV</span></label>
 <div><textarea id="mhT" rows="5" placeholder="Hoặc dán mã hàng, mỗi dòng 1 mã. Có thể thêm mã trạm cùng dòng: 170123 ART001"></textarea><button class="btn p s" type="button" id="mhGo" style="margin-top:6px">Tra cứu</button></div></div>
 ${MHX.list||SG?`<p class="mu" style="margin:10px 0 0"><span class="nt">${esc(MHX.file)}${MHX.src?' · '+esc(MHX.src):''}${MHX.srcS?' · '+trS('Cột mã trạm')+': '+MHX.srcS:''}</span>${MHX.bad?` · <span class="red">${MHX.bad} ô không đọc được mã</span>`:''}${MHX.pairs?` <button class="btn s" type="button" id="mhAll" style="margin-left:8px">${MHX.all?'Chỉ tìm đúng trạm trong file':'Tìm tất cả trạm có các mã này'}</button>`:''}</p>`:''}</div>
 ${SG?mhSiteHtml(SG,K):PR?`<div class="gap"></div><div class="k">${kpi('Dòng tra',PR.length,'','o')}${kpi('Có ở trạm',PR.filter(x=>x.q).length,'','g')}${kpi('Không có ở trạm',PR.filter(x=>!x.q).length,'','w')}</div>
 <div class="card"><h3>Kết quả theo mã hàng và mã trạm <span class="r"><button class="btn s p" type="button" id="mhXP">Tải file kết quả (.xlsx)</button></span></h3>${tbl('mhp',[{h:'Mã hàng',k:'c',l:1,f:x=>`<b>${esc(x.c)}</b>`},{h:'Tên hàng',l:1,v:x=>nmL(x.c),f:x=>esc(nmL(x.c))},{h:'Mã trạm tra',k:'t',l:1},{h:'Mã trạm',k:'s',l:1,f:x=>x.s?`<a href="#" data-go="st:${esc(x.s)}">${esc(x.s)}</a>`:''},{h:'Chi nhánh',l:1,v:x=>brOrder(x.b),f:x=>esc(mhBr(x.b))},{h:'Số lượng',k:'q',f:x=>`<b class="${x.q?'':'red'}">${Q(x.q)}</b>`},{h:'ĐVT',l:1,v:x=>mhUnit(x.c),f:x=>esc(mhUnit(x.c))},{h:'Mã tủ',l:1,v:mhCab,f:x=>esc(mhCab(x))},{h:'SL ở tất cả trạm',k:'tot',f:x=>Q(x.tot)},{h:'Ghi chú',l:1,k:'note',f:x=>`<span class="${x.q?'mu':'red'}">${x.note}</span>`}],PR,{h:560})}</div>`:o?`<div class="gap"></div><div class="k">${kpi('Mã hàng tra',o.G.length,'','o')}${kpi('Mã có ở trạm',ok,'','g')}${kpi('Mã không có ở trạm',o.G.length-ok,'','w')}${kpi('Số trạm có hàng',nf0.format(new Set(o.R.map(x=>x.s)).size),'')}</div>
 <div class="card"><h3>Tổng hợp theo mã hàng <small>bấm dòng để xem trạm của mã đó</small><span class="r"><button class="btn s p" type="button" id="mhX">Tải file kết quả (.xlsx)</button></span></h3>${tbl('mhg',[{h:'Mã hàng',k:'c',l:1,f:x=>`<b>${esc(x.c)}</b>`},{h:'Tên hàng',l:1,v:x=>nmL(x.c),f:x=>esc(nmL(x.c))},{h:'ĐVT',l:1,v:x=>mhUnit(x.c),f:x=>esc(mhUnit(x.c))},{h:'Số trạm',k:'n',f:x=>nf0.format(x.n)},{h:'Tổng số lượng',k:'q',f:x=>`<b>${Q(x.q)}</b>`},...bs.map(b=>({h:mhBr(b),v:x=>x.b[b]||0,f:x=>x.b[b]?Q(x.b[b]):''})),{h:'Ghi chú',l:1,v:x=>mhMiss(x,K),f:x=>`<span class="red">${mhMiss(x,K)}</span>`}],o.G,{h:420,click:x=>{MHX.f=MHX.f===x.c?'':x.c;vMh(el).then(()=>{const e=$('#mhD');if(e)e.scrollIntoView({block:'nearest'})})}})}</div>
 <div class="gap"></div><div class="card" id="mhD"><h3>Chi tiết theo trạm <small>${trS('Số dòng')}: ${nf0.format(R1.length)}</small>${MHX.f?`<span class="r"><button class="btn s" type="button" id="mhA"><span class="nt">${esc(MHX.f)}</span> ✕ <span>Xem tất cả mã</span></button></span>`:''}</h3>${tbl('mhd',[{h:'Mã hàng',k:'c',l:1},{h:'Tên hàng',l:1,v:x=>nmL(x.c),f:x=>esc(nmL(x.c))},{h:'Mã trạm',k:'s',l:1,f:x=>`<a href="#" data-go="st:${esc(x.s)}">${esc(x.s)}</a>`},{h:'Chi nhánh',l:1,v:x=>brOrder(x.b),f:x=>esc(mhBr(x.b))},{h:'Số lượng',k:'q',f:x=>`<b>${Q(x.q)}</b>`},{h:'ĐVT',l:1,v:x=>mhUnit(x.c),f:x=>esc(mhUnit(x.c))},{h:'Mã tủ',l:1,v:mhCab,f:x=>esc(mhCab(x))},{h:'Ghi chú',l:1,v:mhNote,f:x=>`<span class="mu">${mhNote(x)}</span>`}],R1,{h:560})}</div>`:MHX.list?`<div class="gap"></div><div class="al err">Không tìm thấy mã hàng nào trong file. Kiểm tra lại cột mã hàng.</div>`:''}`;
 const set=(r,file)=>{mhSet(r,file);vMh(el)};
 const rd=async f=>{ld('Đang đọc file mã hàng…');try{const wb=await readWB(f),r=tkGuess(wb,K);if((!r||r.k===.5)&&await tkSer(await serRead(f),f.name))return;set(r||{list:[]},f.name)}catch(e){console.error(e);toast('Không đọc được file: '+(e.message||e),4000)}finally{ld('')}};
 $('#mhF').onchange=e=>{const f=e.target.files[0];if(f)rd(f)};
 const dp=$('#mhDrop');dp.ondragover=e=>{e.preventDefault();dp.classList.add('on')};dp.ondragleave=()=>dp.classList.remove('on');dp.ondrop=e=>{e.preventDefault();dp.classList.remove('on');const f=e.dataTransfer.files[0];if(f)rd(f)};
 $('#mhGo').onclick=async()=>{const tx=$('#mhT').value,r=tkPaste(tx,K);if((!r||r.k===.5)&&await tkSer(tx.split(/[\r\n,;\t]+/).map(x=>x.trim()).filter(Boolean),trS('dán tay')))return;if(!r){toast('Chưa có mã hàng nào');return}set(r,trS('dán tay'))};
 if(SG)mhSiteBind(SG,el);if($('#mhXP'))$('#mhXP').onclick=()=>mhXlsP(PR);if($('#mhAll'))$('#mhAll').onclick=()=>{MHX.all=!MHX.all;MHX.f='';vMh(el)};
 if($('#mhX'))$('#mhX').onclick=()=>mhXls(o,bs,K);if($('#mhA'))$('#mhA').onclick=()=>{MHX.f='';vMh(el)}}
const mhSiteRows=SG=>{const q=noAcc(MHX.fq.trim());return SG.R.filter(x=>(!MHX.fs||x.s===MHX.fs)&&(!q||x.c.includes(q)||noAcc((D.names[x.c]||[''])[0]).includes(q)))};
function mhSiteHtml(SG){const Q=q=>nf2.format(q),R1=mhSiteRows(SG),ok=SG.G.filter(g=>g.n).length;return`<div class="gap"></div><div class="k">${kpi('Trạm tra',SG.G.length,'','o')}${kpi('Trạm có số liệu',ok,'','g')}${kpi('Trạm không có số liệu',SG.G.length-ok,'','w')}${kpi('Số mã hàng',nf0.format(new Set(SG.R.map(x=>x.c)).size),'')}</div>
 <div class="card"><h3>Tổng hợp theo trạm <small>bấm dòng để xem hàng của trạm đó</small><span class="r"><button class="btn s p" type="button" id="mhXS">Tải file kết quả (.xlsx)</button></span></h3>${tbl('mhs',[{h:'Mã trạm',k:'s',l:1,f:x=>`<b>${esc(x.s)}</b>`},{h:'Chi nhánh',l:1,v:x=>brOrder(x.b),f:x=>esc(mhBr(x.b))},{h:'Số mã hàng',k:'n',f:x=>nf0.format(x.n)},{h:'Giá trị',k:'v',f:x=>C(x.v)},{h:'Ghi chú',l:1,k:'note',f:x=>`<span class="red">${x.note}</span>`}],SG.G,{h:360,click:x=>{MHX.fs=MHX.fs===x.s?'':x.s;vMh($('#serB')).then(()=>{const e=$('#mhD');if(e)e.scrollIntoView({block:'nearest'})})}})}</div>
 <div class="gap"></div><div class="card" id="mhD"><h3>Hàng ở các trạm <small>${trS('Số dòng')}: ${nf0.format(R1.length)}</small><span class="r">${MHX.fs?`<button class="btn s" type="button" id="mhSA"><span class="nt">${esc(MHX.fs)}</span> ✕ <span>Xem tất cả trạm</span></button> `:''}<input type="search" id="mhQ" value="${esc(MHX.fq)}" placeholder="Lọc mã hàng, tên hàng"></span></h3>${tbl('mht',[{h:'Mã trạm',k:'s',l:1,f:x=>`<a href="#" data-go="st:${esc(x.s)}">${esc(x.s)}</a>`},{h:'Chi nhánh',l:1,v:x=>brOrder(x.b),f:x=>esc(mhBr(x.b))},{h:'Mã hàng',k:'c',l:1,f:x=>`<b>${esc(x.c)}</b>`},{h:'Tên hàng',l:1,v:x=>nmL(x.c),f:x=>esc(nmL(x.c))},{h:'Số lượng',k:'q',f:x=>`<b>${Q(x.q)}</b>`},{h:'ĐVT',l:1,v:x=>mhUnit(x.c),f:x=>esc(mhUnit(x.c))},{h:'Mã tủ',l:1,v:mhCab,f:x=>esc(mhCab(x))}],R1,{h:560})}</div>`}
function mhSiteBind(SG,el){$('#mhXS').onclick=()=>mhXlsS(SG);$('#mhQ').onchange=e=>{MHX.fq=e.target.value;vMh(el)};if($('#mhSA'))$('#mhSA').onclick=()=>{MHX.fs='';vMh(el)}}
async function mhXlsS(SG){const wb=XLSX.utils.book_new(),nm=c=>nmL(c).split('|')[0].trim(),u=uName(),R1=mhSiteRows(SG),ok=SG.G.filter(g=>g.n),top=[...ok].sort((a,b)=>b.v-a.v).slice(0,15);
 addSheet(wb,'Tong hop theo tram',[['Mã trạm','Chi nhánh','Số mã hàng','Giá trị ('+u+')','Ghi chú']].concat(SG.G.map(g=>[g.s,mhBr(g.b),g.n,xv(g.v),g.note])),[14,12,12,15,34]);
 addSheet(wb,'Chi tiet theo tram',[['Mã trạm','Chi nhánh','Mã hàng','Tên hàng','Số lượng','ĐVT','Mã tủ','Giá trị ('+u+')']].concat(R1.map(x=>[x.s,mhBr(x.b),x.c,nm(x.c),x.q,mhUnit(x.c),mhCab(x),xv(x.v)])),[14,12,12,50,11,9,34,15]);
 await xWrite(wb,'Hang_o_tram_'+S.B+'.xlsx',{title:trS('Hàng ở các trạm')+' '+vnd(S.B),kpis:[['Trạm tra',SG.G.length],['Trạm có số liệu',ok.length],['Trạm không có số liệu',SG.G.length-ok.length]],charts:[{type:'bar',title:'Tổng hợp theo trạm',catName:'Mã trạm',cats:top.map(g=>g.s),ser:[{name:'Giá trị ('+u+')',vals:top.map(g=>xv(g.v))}]}]})}
async function mhXlsP(PR){const wb=XLSX.utils.book_new(),nm=c=>nmL(c).split('|')[0].trim(),u=uName(),g={},n=PR.filter(x=>x.q).length;for(const x of PR)if(x.q)g[x.c]=(g[x.c]||0)+x.q;const top=Object.entries(g).sort((a,b)=>b[1]-a[1]).slice(0,15);
 addSheet(wb,'Ma hang va tram',[['Mã hàng','Tên hàng','Mã trạm tra','Mã trạm','Chi nhánh','Số lượng','ĐVT','Mã tủ','Giá trị ('+u+')','SL ở tất cả trạm','Ghi chú']].concat(PR.map(x=>[x.c,nm(x.c),x.t,x.s,mhBr(x.b),x.q,mhUnit(x.c),mhCab(x),xv(x.v),x.tot,x.note])),[12,50,14,14,12,11,9,34,15,14,34]);
 await xWrite(wb,'Tra_ma_hang_ma_tram_'+S.B+'.xlsx',{title:trS('Tra mã hàng ở trạm')+' '+vnd(S.B),kpis:[['Dòng tra',PR.length],['Có ở trạm',n],['Không có ở trạm',PR.length-n]],charts:[{type:'bar',title:'Tổng số lượng theo mã hàng (15 mã nhiều nhất)',catName:'Mã hàng',cats:top.map(x=>x[0]),ser:[{name:'Tổng số lượng',vals:top.map(x=>Math.round(x[1]*1000)/1000)}]}]})}
async function mhXls(o,bs,K){const wb=XLSX.utils.book_new(),nm=c=>nmL(c).split('|')[0].trim(),u=uName();
 addSheet(wb,'Tong hop ma hang',[['Mã hàng','Tên hàng','ĐVT','Số trạm','Tổng số lượng',...bs.map(mhBr),'Ghi chú']].concat(o.G.map(g=>[g.c,nm(g.c),mhUnit(g.c),g.n,g.q,...bs.map(b=>g.b[b]||0),mhMiss(g,K)])),[12,50,9,10,14,...bs.map(()=>10),30]);
 addSheet(wb,'Chi tiet theo tram',[['Mã hàng','Tên hàng','Mã trạm','Chi nhánh','Số lượng','ĐVT','Mã tủ','Giá trị ('+u+')','Ghi chú']].concat(o.R.map(x=>[x.c,nm(x.c),x.s,mhBr(x.b),x.q,mhUnit(x.c),mhCab(x),xv(x.v),mhNote(x)])),[12,50,14,12,11,9,34,15,34]);
 const ok=o.G.filter(g=>g.q),top=[...ok].sort((a,b)=>b.q-a.q).slice(0,15);
 await xWrite(wb,'Tra_ma_hang_o_tram_'+(S.br?S.br+'_':'')+S.B+'.xlsx',{title:trS('Tra mã hàng ở trạm')+' '+vnd(S.B)+(S.br?' - '+S.br:''),kpis:[['Mã hàng tra',o.G.length],['Mã có ở trạm',ok.length],['Mã không có ở trạm',o.G.length-ok.length],['Số trạm có hàng',new Set(o.R.map(x=>x.s)).size]],
  charts:[ok.length===1?{type:'col',title:'Số lượng theo chi nhánh',catName:'Chi nhánh',cats:bs.map(mhBr),ser:[{name:'Số lượng',vals:bs.map(b=>ok[0].b[b]||0)}]}:{type:'bar',title:'Tổng số lượng theo mã hàng (15 mã nhiều nhất)',catName:'Mã hàng',cats:top.map(g=>g.c),ser:[{name:'Tổng số lượng',vals:top.map(g=>g.q)}]}]})}

/* ===== CHÂM NGÔN HAITI (Pwovèb ayisyen): [Kreyòl, Tiếng Việt, English] ===== */
const PWV=[["Men anpil, chay pa lou.", "Nhiều bàn tay thì gánh nặng hóa nhẹ.", "Many hands make the load light."], ["Dèyè mòn gen mòn.", "Đằng sau ngọn núi lại có ngọn núi khác.", "Beyond the mountains, more mountains."], ["Piti piti zwazo fè nich li.", "Từng chút, từng chút một, con chim làm nên tổ của nó.", "Little by little, the bird builds its nest."], ["Sak vid pa kanpe.", "Bao tải rỗng thì không thể đứng thẳng.", "An empty sack cannot stand up."], ["Ravèt pa janm gen rezon devan poul.", "Con gián không bao giờ có lý trước con gà.", "The cockroach is never right in front of the hen."], ["Pale franse pa di lespri.", "Nói tiếng Pháp không có nghĩa là thông minh.", "Speaking French does not make you clever."], ["Chak bourik ranni nan patiraj li.", "Con lừa nào cũng kêu trên bãi cỏ của riêng nó.", "Every donkey brays in its own pasture."], ["Bèl dan pa di zanmi.", "Nụ cười tươi (hàm răng đẹp) không có nghĩa là bạn bè.", "Nice teeth do not make a friend."], ["Wòch nan dlo pa konnen doulè wòch nan solèy.", "Hòn đá dưới nước không hiểu được nỗi đau của hòn đá phơi nắng.", "The stone in the water does not know the pain of the stone in the sun."], ["Koukouy klere pou je li.", "Con đom đóm phát sáng vì đôi mắt của chính nó.", "The firefly shines for its own eyes."], ["Bay kou bliye, pote mak sonje.", "Người đánh thì quên, người mang vết sẹo thì nhớ mãi.", "The one who strikes forgets; the one who bears the scar remembers."], ["Se soulye ki konnen si chosèt gen twou.", "Chỉ có chiếc giày mới biết đôi tất có bị thủng hay không.", "Only the shoe knows if the sock has a hole."], ["Lè ou gen poul, ou pa gen mayi; lè ou gen mayi, ou pa gen poul.", "Lúc có gà thì không có ngô; lúc có ngô thì lại không có gà.", "When you have the chicken, you have no corn; when you have corn, you have no chicken."], ["Tout bèt jennen mòde.", "Con vật nào bị dồn vào đường cùng cũng sẽ cắn lại.", "Every cornered animal bites."], ["Sèl pa vante tèt li di li sale.", "Muối không bao giờ tự khoe rằng mình mặn.", "Salt never boasts that it is salty."], ["Bonjou se paspò.", "Lời chào chính là tấm hộ chiếu.", "Good morning is a passport."], ["Dan pouri gen fòs sou bannann mi.", "Răng sâu chỉ bắt nạt được chuối chín.", "A rotten tooth is only strong against a ripe banana."], ["Chay sòti nan tèt, li tonbe sou zepòl.", "Gánh nặng rời khỏi đầu thì lại rơi xuống đôi vai.", "The load that leaves the head falls on the shoulders."], ["Kreyòl pale, kreyòl konprann.", "Nói tiếng Creole, hiểu tiếng Creole.", "Creole spoken, Creole understood."], ["Dlo ki dòmi se li ki nwaye moun.", "Dòng nước lặng mới chính là dòng nước nhấn chìm người ta.", "It is the sleeping water that drowns people."], ["Lè chat la pa la, sourit bay bal.", "Khi mèo đi vắng, lũ chuột mở tiệc khiêu vũ.", "When the cat is away, the mice throw a ball."], ["Sa ki pa touye ou, li angrese ou.", "Điều gì không giết chết được bạn sẽ làm bạn béo tốt (mạnh mẽ) hơn.", "What does not kill you makes you stronger."], ["Je wè, bouch pe.", "Mắt thấy, miệng im lặng.", "The eyes see, the mouth stays shut."], ["Bouch manje tout manje, men li pa pale tout pawòl.", "Miệng có thể ăn mọi món ăn, nhưng không thể nói mọi lời nói.", "The mouth eats every food, but it does not speak every word."], ["Fòk ou dòmi ak Jean pou ou konnen jan Jean wonfle.", "Phải ngủ chung với Jean thì mới biết Jean ngáy như thế nào.", "You must sleep with Jean to know how Jean snores."], ["Ti pa, ti pa, n ap rive.", "Từng bước nhỏ, từng bước nhỏ, rồi chúng ta sẽ đến đích.", "Step by step, we will get there."], ["Tout moun se moun.", "Mọi người đều là con người như nhau.", "Every person is a person."], ["Sa Bondye sere pou ou, lavalas pa ka pote l ale.", "Những gì Chúa đã dành sẵn cho bạn thì lũ quét cũng không thể cuốn trôi đi được.", "What God has kept for you, the flood cannot carry away."], ["Pa gen pwoblèm!", "Không có vấn đề gì đâu!", "No problem!"], ["Kè poze.", "Lòng thanh thản / Bình tĩnh nào.", "Be at peace."], ["Lè tèt koupe, li pa gen espwa mete chapo.", "Khi đầu đã lìa khỏi cổ thì đừng mong đội mũ nữa.", "When the head is cut off, there is no hope of wearing a hat."], ["Chak koukouy klere pou je l.", "Đèn nhà ai nấy rạng (mỗi con đom đóm tự thắp sáng cho mắt mình).", "Each firefly shines for its own eyes."], ["San prese, san rete.", "Không vội vàng, nhưng cũng không dừng lại.", "Without hurrying, without stopping."], ["Bondye bon.", "Chúa nhân từ (Trời đất tốt lành).", "God is good."], ["Chen ki jape pa mòde.", "Con chó hay sủa thì không cắn.", "A barking dog does not bite."], ["Moun pa fè moun.", "Con người không tạo ra con người (nhưng con người giúp đỡ lẫn nhau).", "People do not make people (but people help each other)."], ["Dlo koule nan ravin, li toujou jwenn chemen l.", "Nước chảy trong khe núi rồi cũng sẽ tự tìm được lối đi của nó.", "Water flowing in the ravine always finds its way."], ["Yon sèl dwèt pa manje kalalou.", "Một ngón tay thì không thể bốc ăn món đậu bắp (kalalou) được.", "One finger alone cannot eat kalalou."], ["Fè sa m di, pa fè sa m fè.", "Hãy làm theo lời tôi nói, đừng làm theo việc tôi làm.", "Do what I say, not what I do."], ["Lajan pa gen pye, men li kouri.", "Tiền không có chân, nhưng nó chạy rất nhanh.", "Money has no feet, but it runs."], ["Bèl pawòl pa leve mò.", "Lời nói hay không làm người chết sống lại được.", "Fine words do not raise the dead."], ["Tout bèt nan lanmè manje moun, se reken ki pote move non.", "Mọi loài vật dưới biển đều ăn thịt người, nhưng chỉ có cá mập là mang tiếng xấu.", "Every creature in the sea eats people, but the shark gets the bad name."], ["Pito ou pèdi yon minit nan lavi ou, pase ou pèdi lavi ou nan yon minit.", "Thà mất một phút trong đời còn hơn mất cả cuộc đời trong một phút.", "Better to lose one minute in your life than to lose your life in one minute."], ["Pa janm di: Fontèn, mwen p ap bwè dlo ou.", "Đừng bao giờ nói: \"Hỡi con suối, ta sẽ không bao giờ uống nước của ngươi đâu.\"", "Never say: Fountain, I will never drink your water."], ["Kote ki gen fimen, se la ki gen dife.", "Nơi nào có khói thì nơi đó có lửa.", "Where there is smoke, there is fire."], ["Chyen gen kat pye, men li mache nan yon sèl chemen.", "Con chó có bốn chân nhưng nó cũng chỉ đi trên một con đường mà thôi.", "A dog has four legs, but it walks one road."], ["Sa je pa wè, kè pa fè mal.", "Cái gì mắt không thấy thì tim không đau.", "What the eye does not see, the heart does not grieve."], ["Zanmi se nan move jou ou konnen l.", "Bạn bè chỉ thực sự nhận ra trong những ngày hoạn nạn.", "It is on bad days that you know your friends."], ["Travay pa touye moun.", "Lao động không giết chết con người.", "Work does not kill anyone."], ["Kenbe pa lage!", "Nắm chặt lấy, đừng buông tay!", "Hold on, don't let go!"]];
/* lần lượt theo thứ tự xáo trộn, không lặp lại cho tới khi hết 50 câu (nhớ cả khi mở lại tool) */
const PVX={t:null,o:[],k:0,i:0};
function pvLoad(){try{const x=JSON.parse(localStorage.getItem('tts_pv')||'null');if(x&&Array.isArray(x.o)&&x.o.length===PWV.length){PVX.o=x.o;PVX.k=x.k||0;return}}catch(e){}pvShuffle()}
function pvShuffle(){const last=PVX.o.length?PVX.o[PVX.o.length-1]:-1;const o=PWV.map((_,i)=>i);for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}if(o[0]===last)[o[0],o[1]]=[o[1],o[0]];PVX.o=o;PVX.k=0}
function pvNext(){if(PVX.k>=PVX.o.length)pvShuffle();PVX.i=PVX.o[PVX.k++];try{localStorage.setItem('tts_pv',JSON.stringify({o:PVX.o,k:PVX.k}))}catch(e){}}
function pvShow(step){const el=$('#pv');if(!el)return;if(step)pvNext();const p=PWV[PVX.i],l=S.lang==='en'?2:S.lang==='ht'?0:1;
 el.classList.remove('on');setTimeout(()=>{el.innerHTML=`<b class="pl">${S.lang==='en'?'Haitian proverb:':S.lang==='ht'?'Pwovèb ayisyen:':'Châm ngôn Haiti:'}</b><span class="pq">❝</span><span class="pt">${esc(p[l])}</span><span class="pq">❞</span>${l!==0?`<small>${esc(p[0])}</small>`:''}`;el.title=S.lang==='en'?'Haitian proverb · click for the next one':S.lang==='ht'?'Pwovèb ayisyen · klike pou wè lòt la':'Châm ngôn Haiti · bấm để xem câu khác';el.classList.add('on')},180)}
function pvInit(){const el=$('#pv');if(!el)return;pvLoad();el.onclick=()=>{pvShow(1);clearInterval(PVX.t);PVX.t=setInterval(()=>pvShow(1),15000)};pvShow(1);PVX.t=setInterval(()=>pvShow(1),15000)}

/* ===== KIỂM KÊ TRẠM: đọc dữ liệu tool kiểm kê (Google Sheet "kiểm kê 2026") và phân tích =====
 K={t,src,name,tabs:{tab:[[cn,tram,tu,code,serial,slht,loai,sltt,xn,note,nguoi,time]]},names:{code:name},dash} */
const KKX={K:null,err:'',sub:'tq',F:{b:'',q:'',d1:'',d2:'',st:''},base:null,bk:'',rep:'tong',cn:''};
const kkNum=s=>{if(typeof s==='number')return s;s=String(s??'').trim();if(!s)return 0;s=s.replace(/\s/g,'');if(/,\d+$/.test(s))s=s.replace(/\./g,'').replace(',','.');else s=s.replace(/,/g,'');return+s||0};
function kkDt(s){const m=String(s||'').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);return m?`${m[3]}-${p2(+m[2])}-${p2(+m[1])}`+(m[4]?` ${p2(+m[4])}:${m[5]}`:''):''}
const kkD=s=>s?vnd(s.slice(0,10)):'';
/* đọc file Excel tải về từ Google Sheet kiểm kê */
function parseKK(wb){const tabs={},names={};let n=0,dash=null;
 for(const sn of wb.SheetNames){const v=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:'',raw:false});if(!v.length)continue;if(/dashboard/i.test(sn)){dash=v.slice(0,40);continue}
  let hi=-1;for(let i=0;i<Math.min(5,v.length);i++){const h=v[i].join('|').toLowerCase();if(h.includes('xác nhận')&&h.includes('mã trạm')){hi=i;break}}if(hi<0)continue;
  const H=v[hi].map(x=>String(x).toLowerCase().trim()),c=k=>H.findIndex(x=>x.startsWith(k));
  const ix=[c('mã chi nhánh'),c('mã trạm'),c('mã tủ'),c('mã hàng'),c('serial'),c('sl ht'),c('vật tư'),c('sl thực'),c('xác nhận'),c('ghi chú'),c('người kiểm'),c('thời gian'),c('tên hàng')];
  const rows=[];for(const r of v.slice(hi+1)){if(!r[ix[1]])continue;const code=String(r[ix[3]]||'').trim();if(code&&ix[12]>=0&&!names[code])names[code]=r[ix[12]];rows.push(ix.slice(0,12).map(j=>j>=0?String(r[j]??''):''))}
  tabs[sn]=rows;n+=rows.length}
 const L=[['ok',`${n.toLocaleString('vi-VN')} dòng kiểm kê · ${Object.keys(tabs).length} tab: ${Object.entries(tabs).map(([k,r])=>k+' '+r.length).join(', ')}`]];
 if(!n)L.push(['warn','Không thấy dòng kiểm kê nào (cần các cột Mã Trạm, Xác Nhận…)']);
 return{data:{t:new Date().toISOString(),src:'file',tabs,names,dash},lvl:n?'ok':'warn',L}}
/* bản kiểm kê gần nhất lưu trên máy (khóa kkc), mở tab là thấy ngay; quá 15 phút thì đọc lại ở nền */
async function kkKeep(K){try{await IDB.set('kkc',{v:await gz(JSON.stringify(K)),u:Date.now()})}catch(e){}}
let KKBG=null;function kkBack(){if(KKBG||ST.mode==='local')return;KKBG=(async()=>{try{await ST.ready;const r=await ST.rpc({op:'kk'});const v=r&&r.ok&&(r.z?JSON.parse(await ungz(r.z)):r.v);if(v){v.src='live';KKX.K=v;KKX.base=null;kkKeep(v);if(S.tab==='kk'&&!$('#dr').classList.contains('on')&&document.activeElement!==$('#kfQ')){await vKk();toast('Đã cập nhật số liệu kiểm kê')}}}catch(e){}KKBG=null})()}
async function kkLoad(force){if(KKX.K&&!force)return KKX.K;KKX.err='';
 if(!force&&ST.mode!=='local'){const c=await IDB.get('kkc');if(c){try{KKX.K=JSON.parse(await ungz(c.v));KKX.base=null;if(Date.now()-c.u>9e5)kkBack();return KKX.K}catch(e){KKX.K=null}}}
 if(ST.mode!=='local'&&ST.online!==false){ld('Đang đọc Google Sheet kiểm kê, lần đầu khoảng 25 giây…');try{const r=await ST.rpc({op:'kk'});if(r&&r.ok&&r.z)r.v=JSON.parse(await ungz(r.z));ld('');if(r&&r.ok&&r.v){r.v.src='live';kkKeep(r.v);KKX.K=r.v;KKX.base=null;return KKX.K}KKX.err=r&&r.err||'Máy chủ chưa có chức năng đọc kiểm kê'}catch(e){ld('');KKX.err=String(e.message||e)}}
 try{const x=await ST.get('kk');if(x){KKX.K=x;KKX.base=null;return x}}catch(e){}return null}
const kkNm=(n,c)=>{const x=String(n||'');if(!x||S.lang!=='vi'){const m=nmL(c);if(m||!x)return m}const p=x.split('|').map(t=>t.trim()).filter(Boolean);return(S.lang==='vi'?p[0]:p[p.length-1]||p[0])||''};
const kkNmC=(n,c)=>{const t=kkNm(n,c);return t.length>70?`<span title="${esc(t)}">${esc(t.slice(0,68))}…</span>`:esc(t)};
const kkRate=g=>{const n=g.ok+g.thieu+g.thua;return n?(g.thieu+g.thua)/n*100:0};
const kkG=()=>({ok:0,thieu:0,thua:0,chua:0});
const KKST={ok:['Đạt','ok'],thieu:['Thiếu','err'],thua:['Thừa','warn'],chua:['Chưa kiểm','info']};
const dn1f=v=>nf1.format(v);
/* ---- trạm bất khả kháng: admin nạp, lưu chung ---- */
async function kkBkGet(force){if(KKX.bkk!==undefined&&KKX.bkk!==null&&!force)return KKX.bkk;const g=async()=>{try{const v=await ST.get('kkbkk');return v&&v.rows?v:null}catch(e){return null}};
 let v=await g();if(!v&&!ST.checked&&ST.ready){await ST.ready;v=await g()}return KKX.bkk=v}
/* danh sách file đã nạp; bản lưu kiểu cũ (một file) coi là một mục */
const kkBkFiles=v=>!v?[]:v.files||(v.rows&&v.rows.length?[{n:v.file||'',t:v.t,rows:v.rows,bad:[]}]:[]);
/* gộp các file: trạm trùng lấy theo file nạp sau, ô trống giữ thông tin của file trước */
function kkBkPack(files){const m=new Map();for(const f of[...files].sort((a,b)=>a.t-b.t))for(const r of f.rows){const o=m.get(r.s);m.set(r.s,o?{s:r.s,b:r.b||o.b,note:r.note||o.note,d:r.d||o.d}:r)}return{t:Date.now(),file:files.map(f=>f.n).join(', '),rows:[...m.values()],files}}
/* đọc PDF có chữ: gom chữ theo dòng và cột thành bảng như Excel (bản scan không có chữ thì báo lỗi) */
let PDFJ=null;const pdfLib=()=>PDFJ||(PDFJ=(async()=>{const B='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/';
 if(!window.pdfjsLib)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=B+'pdf.min.js';s.crossOrigin='anonymous';s.integrity='sha384-/1qUCSGwTur9vjf/z9lmu/eCUYbpOTgSjmpbMQZ1/CtX2v/WcAIKqRv+U1DUCG6e';s.onload=ok;s.onerror=()=>no(Error('Không tải được bộ đọc PDF, kiểm tra mạng'));document.head.appendChild(s)});
 const w=await fetch(B+'pdf.worker.min.js',{integrity:'sha384-SnzOobpRMLXZ52iJvZm/C0fYw0OQemTXzTjIsdsfMcrCtCEe9qgzxTd3RSklO5x2'});pdfjsLib.GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([await w.text()],{type:'text/javascript'}));return pdfjsLib})().catch(e=>{PDFJ=null;throw e}));
async function kkPdfRows(buf,isCode){const L=await pdfLib(),doc=await L.getDocument({data:buf,isEvalSupported:false}).promise,PG=[];let chars=0;
 for(let p=1;p<=doc.numPages;p++){const pg=await doc.getPage(p),vp=pg.getViewport({scale:1}),tc=await pg.getTextContent(),its=[];
  for(const t of tc.items){if(!t.str||!t.str.trim())continue;const m=L.Util.transform(vp.transform,t.transform),h=Math.hypot(m[2],m[3])||t.height||8;chars+=t.str.trim().length;its.push({x:m[4],y:m[5],w:t.width,h,s:t.str})}
  its.sort((a,b)=>a.y-b.y||a.x-b.x);const lines=[];for(const t of its){const l=lines[lines.length-1];if(l&&Math.abs(l.y-t.y)<=.45*Math.min(l.h,t.h))l.t.push(t);else lines.push({y:t.y,h:t.h,t:[t]})}
  for(const l of lines){l.t.sort((a,b)=>a.x-b.x);l.c=[];for(const t of l.t){const c=l.c[l.c.length-1],g=c?t.x-c.x1:0;if(c&&g<.6*t.h){c.s+=(g>.12*t.h?' ':'')+t.s;c.x1=Math.max(c.x1,t.x+t.w)}else l.c.push({x0:t.x,x1:t.x+t.w,s:t.s})}for(const c of l.c)c.s=c.s.replace(/\s+/g,' ').trim().normalize('NFC');l.code=l.c.some(c=>isCode(c.s))}
  PG.push(lines)}
 if(chars<5)throw Error('PDF là bản scan (ảnh), không có chữ để đọc');
 /* cột: hợp các khoảng ngang của những dòng có mã trạm */
 const iv=[];for(const ls of PG)for(const l of ls)if(l.code)for(const c of l.c)iv.push([c.x0,c.x1]);if(!iv.length)return PG.flat().map(l=>l.c.map(c=>c.s));
 iv.sort((a,b)=>a[0]-b[0]);const bd=[];for(const[a,b]of iv){const z=bd[bd.length-1];if(z&&a<z[1]-1)z[1]=Math.max(z[1],b);else bd.push([a,b])}
 const col=c=>{let k=0,best=-1e9;bd.forEach((z,i)=>{const v=Math.min(c.x1,z[1])-Math.max(c.x0,z[0]);if(v>best){best=v;k=i}});return k};
 const put=(r,c,before)=>{const k=col(c);r[k]=before?c.s+(r[k]?' '+r[k]:''):(r[k]?r[k]+' ':'')+c.s},out=[],nw=()=>bd.map(()=>'');
 for(const ls of PG){const ci=ls.map((l,i)=>l.code?i:-1).filter(i=>i>=0);if(!ci.length)continue;
  /* tiêu đề: các dòng ngay trên dòng mã trạm đầu tiên, từ dòng có chữ tiêu đề cột */
  let hs=-1;for(let i=Math.max(0,ci[0]-6);i<ci[0];i++)if(ls[i].c.length>1&&ls[i].c.some(c=>KKRE.some(re=>re.test(lc(c.s))))){hs=i;break}
  let he=hs;if(hs>=0){while(he+1<ci[0]&&ls[he+1].y-ls[he].y<1.7*ls[he].h&&ls[he+1].c.length>1)he++;const H=nw();for(let i=hs;i<=he;i++)for(const c of ls[i].c)put(H,c);out.push(H)}
  const rows=new Map(ci.map(i=>{const r=nw();for(const c of ls[i].c)put(r,c);return[i,r]}));
  /* dòng chữ xuống hàng trong ô: ghép vào dòng mã trạm gần nhất */
  const up=[];ls.forEach((l,i)=>{if(l.code||i<=he||(hs<0&&i<ci[0]&&ci[0]-i>2))return;let b=-1,d=1e9;for(const k of ci){const v=Math.abs(ls[k].y-l.y);if(v<d){d=v;b=k}}
   if(d>3.2*l.h||l.c.some(c=>{const k=col(c);return c.x1<bd[k][0]||c.x0>bd[k][1]||c.x1-c.x0>1.3*(bd[k][1]-bd[k][0])+30}))return;if(i<b)up.push([l,b]);else for(const c of l.c)put(rows.get(b),c)});
  for(const[l,b]of up.reverse())for(const c of l.c)put(rows.get(b),c,true);
  for(const i of ci)out.push(rows.get(i))}
 return out}
/* tiêu đề cột: mã trạm, chi nhánh, lý do, ngày */
const KKRE=[/m[ãa] tr[ạa]m|^tr[ạa]m$|site|station|\btram\b|k[òo]d sit/,/chi nh[áa]nh|branch|^cn$/,/l[ýy] do|ghi ch[úu]|note|reason|rezon|remark|comment|nguy[êe]n nh[âa]n|m[ôo] t[ảa]/,/ng[àa]y|date|^dat\b/];
async function kkBkParse(f){const out=new Map();let bad=[];const cols=[],gset=new Set();if(D.gk)for(const r of D.gk.rows){const g=gkSite(r);if(g)gset.add(g.s)}
 /* 1 = mã trạm có trong danh sách, .3 = trông giống mã trạm nhưng chưa có, 0 = không phải */
 const site=v=>{const z=res(v);if(!z)return null;const s=z.s.replace(/\*$/,'');return z.k==='ok'||gset.has(s)?{s,b:z.b||''}:null};
 const score=v=>{v=String(v??'').trim();if(v.length<4||v.length>300||!/[a-z]/i.test(v)||!/\d/.test(v))return 0;const p=v.split(/[,;\n]+/)[0].trim();return site(v)||site(p)?(p.length<=24?1:.5):/^\d?[A-Z]{2,4}[-_ ]?\d{3,4}[A-Z]?$/i.test(p)?.3:0};
  const dt=v=>{if(typeof v==='number'&&v>20000){const d=new Date(Math.round((v-25569)*864e5));return d.toISOString().slice(0,10)}const m=/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](20\d{2})/.exec(String(v||''));if(m)return m[3]+'-'+p2(+m[2])+'-'+p2(+m[1]);const m2=/(20\d{2})-(\d{2})-(\d{2})/.exec(String(v||''));return m2?m2[0]:''};
 const parse=(rs,sn)=>{const n=Math.max(0,...rs.map(r=>r.length)),pt=Array(n).fill(0),first=Array(n).fill(-1);rs.forEach((r,i)=>r.forEach((v,j)=>{const p=score(v);if(p){pt[j]+=p;if(first[j]<0)first[j]=i}}));
  if(!pt.some(v=>v>0))return;
  /* cột mã trạm = cột có nhiều ô đúng mã trạm nhất; bằng nhau thì ưu tiên cột có tiêu đề */
  const hd=(j,to)=>{for(let i=to-1;i>=Math.max(0,to-15);i--)if(KKRE[0].test(lc(rs[i][j])))return true;return false};
  let is=0,bs=-1;pt.forEach((p,j)=>{const v=p?p+(hd(j,first[j])?.5:0):0;if(v>bs){bs=v;is=j}});
  const f0=first[is];let hi=-1,most=0;for(let i=f0-1;i>=Math.max(0,f0-15);i--){const c=rs[i].filter(v=>{const t=lc(v);return t&&t.length<60&&KKRE.some(re=>re.test(t))}).length;if(c>most){most=c;hi=i}}
  const H=hi>=0?rs[hi].map(lc):[],at=k=>H.findIndex((h,j)=>j!==is&&h.length<60&&KKRE[k].test(h)),ib=at(1),inote=at(2),id=at(3);
  cols.push((hi>=0&&String(rs[hi][is]??'').trim())||'#'+(is+1));
  for(const r of rs.slice(hi>=0?hi+1:f0)){const raw=String(r[is]??'').trim();if(!raw)continue;const one=site(raw),ps=one?[raw]:raw.split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);
   for(const p of ps){const z=site(p);if(!z){if(/\d/.test(p)&&/[a-z]/i.test(p))bad.push(p.slice(0,40));continue}const b0=ib>=0?NB(String(r[ib]??'')):'';
    out.set(z.s,{s:z.s,b:BRS.includes(b0)?b0:z.b,note:inote>=0?String(r[inote]??'').trim():'',d:id>=0?dt(r[id]):''})}}};
 const buf=await f.arrayBuffer();
 if(/\.pdf$/i.test(f.name)||f.type==='application/pdf')parse(await kkPdfRows(buf,v=>score(v)>0));
 else{const wb=XLSX.read(buf,{type:'array'});for(const sn of wb.SheetNames)parse(XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:''}),sn)}
 return{n:f.name,rows:[...out.values()],bad:[...new Set(bad)],col:[...new Set(cols)].join(', ')}}
/* lấy bản mới nhất trên Google Sheet, sửa danh sách file rồi lưu; trả về false nếu chưa gửi được lên Google Sheet */
async function kkBkSave(fn){for(let i=0;;i++){await ST.refresh();if(!S.admin)throw Error('Cần đăng nhập admin để lưu');
  /* không đọc được bản đang lưu thì dừng, không ghi đè làm mất danh sách cũ */
  let cur;if(ST.mode==='local')cur=await ST.get('kkbkk');else{const E='Mất kết nối Google Sheet, chưa lưu. Hãy thử lại';if(!ST.online)throw Error(E);cur=null;if(ST.remote.kkbkk){try{cur=await ST.grab('kkbkk')}catch(e){}if(!cur)throw Error(E)}}
  const v=kkBkPack(fn(kkBkFiles(cur))),c=ST.conflict||0;await ST.set('kkbkk',v);if((ST.conflict||0)>c&&i<2)continue;
  if((ST.conflict||0)>c)throw Error('Có người khác vừa sửa danh sách, hãy thử lại');KKX.bkk=v;KKX.base=null;
  const l=await IDB.get('kkbkk');return ST.mode==='local'||!(l&&l.d)}}
function kkBkImp(){if(!S.admin)return;const fi=document.createElement('input');fi.type='file';fi.multiple=true;fi.accept='.xlsx,.xlsm,.xls,.csv,.pdf';fi.onchange=()=>kkBkAdd([...fi.files]);fi.click()}
async function kkBkAdd(fs){if(!S.admin||!fs.length)return;ld('Đang đọc danh sách bất khả kháng…');const rep=[],add=[];
 for(const f of fs){try{const r=await kkBkParse(f);rep.push(r);if(r.rows.length)add.push(r)}catch(e){rep.push({n:f.name,rows:[],bad:[],err:String(e.message||e)})}}
 let ok=true;if(add.length){ld('Đang lưu…');try{ok=await kkBkSave(L=>{let t=Date.now();const nm=new Set(add.map(x=>x.n));return L.filter(x=>!nm.has(x.n)).concat(add.map(x=>({n:x.n,t:t++,rows:x.rows,bad:x.bad})))})}catch(e){ld('');toast(trS('Lỗi khi lưu')+': '+trS(String(e.message||e)),6000);return}}
 ld('');KKX.bkRep={rep,ok};KKX.sub='bkk';kkRender();toast(!add.length?'Không đọc được mã trạm nào trong file':ok?'Đã lưu danh sách bất khả kháng':'Đã lưu trên máy, chờ gửi lên Google Sheet',4000)}
async function kkBkDel(t){ld('Đang lưu…');try{await kkBkSave(L=>t==null?[]:L.filter(x=>x.t!==t));ld('');KKX.bkRep=null;kkRender()}catch(e){ld('');toast(trS('Lỗi khi lưu')+': '+trS(String(e.message||e)),6000)}}
const kkBkBad=b=>b&&b.length?` · <span class="dn">${b.length} <span>mã không nhận ra</span></span>: <span class="nt">${esc(b.slice(0,10).join(', '))}${b.length>10?'…':''}</span>`:'';
function kkBkBox(BK){if(!S.admin)return'';const L=kkBkFiles(BK),R=KKX.bkRep;
 return(R?`<div class="al ${R.ok&&R.rep.every(r=>r.rows.length&&!r.bad.length)?'ok':'warn'}"><b class="t">Kết quả nạp file</b>${R.rep.map(r=>`<div><b class="nt">${esc(r.n)}</b>: ${r.err?`<span>Lỗi đọc file</span> <span>${esc(r.err)}</span>`:r.rows.length?`<span>Đạt</span> · ${r.rows.length} <span>trạm</span> · <span>cột mã trạm:</span> <span class="nt">${esc(r.col)}</span>`:'<span>Không đọc được mã trạm nào trong file</span>'}${kkBkBad(r.bad)}</div>`).join('')}${R.ok?'':'<div>Đã lưu trên máy, chờ gửi lên Google Sheet</div>'}</div>`:'')
 +(L.length?`<div class="tw" style="margin-bottom:10px"><table id="kbF"><thead><tr><th class="l">File đã nạp</th><th>Số trạm</th><th class="l">Nạp lúc</th><th class="l">Mã không nhận ra</th><th></th></tr></thead><tbody>${[...L].sort((a,b)=>b.t-a.t).map(f=>`<tr><td class="l"><b class="nt">${esc(f.n||'–')}</b></td><td>${f.rows.length}</td><td class="l">${new Date(f.t).toLocaleString('vi-VN')}</td><td class="l"><span class="nt">${esc((f.bad||[]).slice(0,10).join(', '))}${(f.bad||[]).length>10?'… ('+f.bad.length+')':''}</span></td><td><button class="btn s" type="button" data-kbd="${f.t}">Xoá file</button></td></tr>`).join('')}</tbody></table></div>`:'')}
/* ---- dữ liệu gốc: trạm, dòng, đơn giá (tính 1 lần) ---- */
function kkBase(K){const BK=KKX.bkk;const key=K.t+'|'+S.B+'|'+(D.gk?D.gk.upd:0)+'|'+S.lang+'|'+(BK?BK.t:0);if(KKX.base&&KKX.bk===key)return KKX.base;
 const sn=D.snaps[S.B];const PR=new Map();if(sn)for(const[raw,c,q,v]of sn.a){const o=PR.get(c)||[0,0];o[0]+=q;o[1]+=v;PR.set(c,o)}
 const price=c=>{const o=PR.get(c);return o&&o[0]>0?o[1]/o[0]:0};
 const GK=new Map();if(D.gk)for(const r of D.gk.rows){if(gkStock(r))continue;const z=gkSite(r);if(!z)continue;if(!GK.has(z.s))GK.set(z.s,{s:z.s,b:BRS.includes(z.b)?z.b:(BRS.includes(r[6])?r[6]:'?'),staff:r[3]})}
 const ST2=new Map(),RT=new Map(),PRD=new Map(),GKB={};for(const g of GK.values())(GKB[g.b]=GKB[g.b]||[]).push(g.s);
 const nrm=x=>noAcc(String(x||'')).toUpperCase().replace(/[^A-Z0-9]/g,'');
 /* đoán mã giao khoán cho mã kiểm kê lạ: cùng chi nhánh, cùng số trạm, hoặc gần giống */
 const pred=(tram,site,b,valid)=>{const k=tram+'|'+b;if(PRD.has(k))return PRD.get(k);let out=null;const L=GKB[b]||[...GK.keys()],n0=nrm(tram),n1=nrm(site),dg=(n1.match(/\d+$/)||n0.match(/\d+$/)||[''])[0];
  const eq=L.find(x=>nrm(x)===n0||nrm(x)===n1);if(eq)out={s:eq,how:'Khác cách viết'};
  if(valid){PRD.set(k,out);return out}/* mã trạm hợp lệ thì không đoán sang trạm khác */
  if(!out&&dg){const c=L.filter(x=>+((nrm(x).match(/\d+$/)||[''])[0])===+dg);if(c.length===1)out={s:c[0],how:'Cùng chi nhánh, cùng số trạm '+dg}}
  if(!out){let best=null,bd=9,cnt=0;for(const x of L){const v=Math.min(lev(nrm(x),n0),lev(nrm(x),n1));if(v<bd){bd=v;best=x;cnt=1}else if(v===bd)cnt++}if(best&&bd<=2&&cnt===1)out={s:best,how:'Gần giống ('+bd+' ký tự khác)'}}
  PRD.set(k,out);return out};
 const isRoute=t=>{const p=String(t||'').split(/\s*[-_]\s*/).filter(Boolean);return p.length>=2&&p.filter(x=>/[A-Z]/i.test(x)&&/\d/.test(x)).length>=2};
 for(const[tab,rows]of Object.entries(K.tabs||{}))for(const r of rows){const[cn,tram,tu,code,ser,slht,loai,sltt,xn,note,nguoi,time]=r;
  if(isRoute(tram)){const o=RT.get(tram)||{tram,tab,b:NB(cn)||NB(tab),n:0,ppl:new Set()};o.n++;const w=String(nguoi||'').replace(/\s*\(.*\)\s*$/,'').trim();if(w)o.ppl.add(w);RT.set(tram,o);continue}
  const z=res(tram);let site=z?z.s.replace(/\*$/,''):tram,pr=null;
  let b=NB(cn);if(!BRS.includes(b))b=z&&BRS.includes(z.b)?z.b:(BRS.includes(NB(tab))?NB(tab):'Khác');
  if(D.gk&&!GK.has(site)){pr=pred(tram,site,b,z&&z.k==='ok');if(pr)site=pr.s}
  const key=tab+'|'+tram;let s=ST2.get(key);if(!s){s={k:key,tab,tram,site,b,rows:[],ppl:new Set(),pred:pr?{from:tram,to:pr.s,how:pr.how}:null};ST2.set(key,s)}
  const isT=/thiết bị|thiet bi|device/i.test(loai)||!!String(ser).trim(),q1=kkNum(slht),q2=kkNum(sltt),p=price(code);
  const st=/^đạt|^ok/i.test(xn)?'ok':/thiếu/i.test(xn)?'thieu':/thừa/i.test(xn)?'thua':'chua';
  const who=String(nguoi||'').replace(/\s*\(.*\)\s*$/,'').trim();if(who)s.ppl.add(who);
  const m=String(note||'').match(/currently at station\s+([A-Z0-9_\-]+)(?:,\s*cabinet\s+([A-Z0-9_\-]+))?/i);
  const name=K.names&&K.names[code]||'';
  s.rows.push({code,name,nm:kkNm(name,code),ser,tu,q1,q2,st,isT,note,p,vt:st==='thieu'?Math.max(0,q1-q2)*p:0,vx:st==='thua'?Math.max(0,q2-q1)*p:0,dt:kkDt(time),who,at:m?m[1]:'',cab:m?m[2]||'':''})}
 const L=[...ST2.values()];for(const s of L){s.ppl=[...s.ppl];s.inGK=!D.gk||GK.has(s.site);if(!s.inGK){const tb=NB(s.tab);if(BRS.includes(tb))s.b=tb;s.extra=true;s.inGK=true}kkStat(s,s.rows)}
 /* trạm bất khả kháng (admin nạp): tính là đã kiểm kê xong */
 if(BK&&BK.rows){const seen=new Map();for(const s of L)if(!seen.has(s.site))seen.set(s.site,s);const td=ymd(new Date());
  for(const x of BK.rows){const g=GK.get(x.s),zb=(res(x.s)||{}).b,b=g?g.b:BRS.includes(x.b)?x.b:BRS.includes(zb)?zb:'Khác';const d=x.d||td;let s=seen.get(x.s);
   if(!s){s={k:'BKK|'+x.s,tab:'',tram:x.s,site:x.s,b,rows:[],ppl:[]};s.inGK=true;s.extra=!!D.gk&&!g;kkStat(s,[]);s.last=s.first=d+' 00:00';L.push(s);seen.set(x.s,s)}
   s.bkk={note:x.note||'Bất khả kháng',d};s.done=true;if(!s.day)s.day=(s.last||d).slice(0,10);if(!s.last)s.last=d+' 00:00'}}
 const SV=new Map();if(sn)for(const[raw,c,q,v]of sn.a){const z=res(raw,sn.g[raw]);if(!z)continue;const s=z.s.replace(/\*$/,'');SV.set(s,(SV.get(s)||0)+v)}
 const dashTot={},dashDone={};if(K.dash)for(const r of K.dash){const b=NB(String(r[0]||'').trim());if(BRS.includes(b)&&kkNum(r[1])>0){dashTot[b]=kkNum(r[1]);dashDone[b]=kkNum(r[2])}}
 const counted=new Set(L.map(s=>s.site));
 KKX.bk=key;return KKX.base={routes:[...RT.values()].map(o=>({...o,ppl:[...o.ppl]})),st:L,GK,SV,dashTot,dashDone,hasPrice:PR.size>0,notyet:[...GK.values()].filter(s=>!counted.has(s.s)).map(s=>({...s,v:SV.get(s.s)||0})).sort((a,b)=>b.v-a.v)}}
function kkStat(s,rows){s.n=rows.length;s.T=kkG();s.V=kkG();s.vt=0;s.vx=0;s.chk=0;s.tm=0;s.last='';s.first='';
 for(const r of rows){(r.isT?s.T:s.V)[r.st]++;if(r.st!=='chua')s.chk++;if(r.dt){s.tm++;if(r.dt>s.last)s.last=r.dt;if(!s.first||r.dt<s.first)s.first=r.dt}s.vt+=r.vt;s.vx+=r.vx}
 if(s.all==null)s.all=rows.length;s.done=s.n>0&&s.tm===s.n&&s.all===s.n;s.day=s.done?s.last.slice(0,10):'';return s}
/* ---- tổng hợp theo bộ lọc ---- */
function kkAgg(base,F){F=F||{};const q=String(F.q||'').trim().toLowerCase();
 const inQ=t=>String(t||'').toLowerCase().includes(q);
 let st=[];for(const s0 of base.st){if(F.b&&s0.b!==F.b)continue;
  if(F.d1||F.d2){const d=(s0.last||'').slice(0,10);if(!d||(F.d1&&d<F.d1)||(F.d2&&d>F.d2))continue}
  if(q&&!(inQ(s0.tram)||inQ(s0.site)||inQ(s0.b)||s0.ppl.some(inQ))){const rr=s0.rows.filter(r=>inQ(r.code)||inQ(r.nm)||inQ(r.name)||inQ(r.ser)||inQ(r.note)||inQ(r.at));if(!rr.length)continue;
   const s={...s0,all:s0.n,rows:rr};kkStat(s,rr);s.done=s0.done;s.day=s0.day;st.push(s)}else st.push(s0)}
 const B={};for(const b of BRS)B[b]={b,tot:0,done:0,doing:0,none:0,bk:0,T:kkG(),V:kkG(),vt:0,vx:0,ppl:new Set(),bad:0,dd:base.dashDone[b]};
 for(const s of base.GK.values())if(B[s.b])B[s.b].tot++;for(const b of BRS)if(!B[b].tot&&base.dashTot[b])B[b].tot=base.dashTot[b];
 {const ex={};for(const s of base.st)if(s.extra&&B[s.b])(ex[s.b]=ex[s.b]||new Set()).add(s.site);for(const b in ex)B[b].tot+=ex[b].size,B[b].ex=ex[b].size}
 let outGK=0,other=0;const DAY=new Map(),LN=new Map(),IT=new Map(),PP=new Map(),MIS=[],PD=new Map();
 for(const s of st){const o=B[s.b];if(!o){other++;continue}if(s.done){o.done++;if(s.bkk)o.bk++}else o.doing++;
  for(const k in s.T){o.T[k]+=s.T[k];o.V[k]+=s.V[k]}o.vt+=s.vt;o.vx+=s.vx;s.ppl.forEach(p=>o.ppl.add(p));if(s.T.thieu+s.T.thua+s.V.thieu+s.V.thua)o.bad++;
  if(s.done){const m=DAY.get(s.day)||{};m[s.b]=(m[s.b]||0)+1;DAY.set(s.day,m)}
  for(const r of s.rows){if(r.dt){const d=r.dt.slice(0,10),m=LN.get(d)||{};m[s.b]=(m[s.b]||0)+1;LN.set(d,m);if(r.who){if(!PD.has(s.b))PD.set(s.b,new Set());PD.get(s.b).add(r.who+'|'+d)}}
   if(r.st==='thieu'||r.st==='thua'){const it=IT.get(r.code)||{code:r.code,nm:r.nm,thieu:0,thua:0,vt:0,vx:0,st:new Set(),n:0};if(r.st==='thieu')it.thieu+=Math.max(0,r.q1-r.q2);else it.thua+=Math.max(0,r.q2-r.q1);it.vt+=r.vt;it.vx+=r.vx;it.st.add(s.site);IT.set(r.code,it)}
   if(r.at)MIS.push({s,r})}
  for(const p of s.ppl){const o2=PP.get(p)||{p,st:0,done:0,rows:0,last:'',first:'',b:new Set(),bad:0};o2.st++;if(s.done)o2.done++;o2.rows+=s.n;if(s.last>o2.last)o2.last=s.last;if(s.first&&(!o2.first||s.first<o2.first))o2.first=s.first;o2.b.add(s.b);o2.bad+=s.T.thieu+s.T.thua+s.V.thieu+s.V.thua;PP.set(p,o2)}}
 for(const o of Object.values(B)){o.none=Math.max(0,o.tot-o.done-o.doing);o.pct=o.tot?o.done/o.tot*100:0;o.pplN=o.ppl.size}
 const T={b:'Toàn mạng',tot:0,done:0,doing:0,none:0,bk:0,T:kkG(),V:kkG(),vt:0,vx:0,bad:0,dd:0};for(const o of Object.values(B)){for(const k of['tot','done','doing','none','vt','vx','bad','bk'])T[k]+=o[k];T.dd+=o.dd||0;for(const k in o.T){T.T[k]+=o.T[k];T.V[k]+=o.V[k]}}T.pct=T.tot?T.done/T.tot*100:0;
 const days=[...DAY.keys()].sort();let cum=0;const dayRows=days.map(d=>{const m=DAY.get(d),n=Object.values(m).reduce((a,x)=>a+x,0);cum+=n;return{d,m,n,cum,ln:Object.values(LN.get(d)||{}).reduce((a,x)=>a+x,0)}});
 /* tốc độ và dự kiến hoàn thành theo chi nhánh */
 const SP={};for(const o of Object.values(B)){const ds=days.filter(d=>DAY.get(d)[o.b]);const act=[...LN.entries()].filter(([d,m])=>m[o.b]).map(([d])=>d).sort();
  const avg=ds.length?o.done/ds.length:0,rem=o.tot-o.done;const pd=PD.get(o.b)||new Set();SP[o.b]={b:o.b,first:act[0]||'',last:act[act.length-1]||'',act:act.length,dd:ds.length,avg,rem,est:avg>0?Math.ceil(rem/avg):null,pd:pd.size,teams:new Set([...pd].map(x=>x.split('|')[0])).size}}
 const notyet=base.notyet.filter(s=>(!F.b||s.b===F.b)&&(!q||inQ(s.s)||inQ(s.staff)));
 return{F,B,T,st,outGK,other,days:dayRows,LN,SP,items:[...IT.values()].map(x=>({...x,n:x.st.size})),ppl:[...PP.values()].map(x=>({...x,b:[...x.b].join(', ')})),mis:MIS,notyet,hasPrice:base.hasPrice,hasDash:Object.keys(base.dashDone).length>0}}
/* ---- kế hoạch hoàn thành trước hạn: cần bao nhiêu nhóm kiểm kê ---- */
const kkDL=()=>{try{return localStorage.getItem('tts_kkdl')||'2026-12-30'}catch(e){return'2026-12-30'}},kkWD=()=>{try{return+localStorage.getItem('tts_kkwd')||6}catch(e){return 6}};
function kkWorkDays(dl,wd){const t=new Date();t.setHours(0,0,0,0);const e=new Date(dl+'T00:00:00');let n=0;for(const d=new Date(t);d<=e;d.setDate(d.getDate()+1)){const w=d.getDay();if(wd<=6&&w===0)continue;if(wd<=5&&w===6)continue;n++}return n}
/* chế tài tiến độ: không đạt chỉ tiêu ngày → giải trình hôm sau; 3 ngày → họp GĐ TTKT + Phòng QLTS; 1 tuần → họp thêm CTO */
const kkLv=(m,wd)=>m>=(wd||6)?3:m>=3?2:m>=1?1:0;
const KKLV=()=>[L3('Đạt chỉ tiêu','On target','Rive objektif'),L3('Giải trình QLTS và GĐ.TTKT ngày hôm sau','Explain to Asset Mgmt & Tech. Center Dir. next day','Esplike bay Jesyon Byen ak Dir. Sant Teknik nan demen'),L3('Họp trực tiếp Giám đốc TTKT và Phòng QLTS','Meeting with the Technical Center Director and Asset Mgmt Dept.','Reyinyon ak Direktè Sant Teknik ak Sèvis Jesyon Byen'),L3('Họp giải trình QLTS, GĐ.TTKT và CTO','Explanation meeting with Asset Mgmt, Tech. Center Dir. and CTO','Reyinyon ak Jesyon Byen, Dir. Sant Teknik ak CTO')];
const KKLVC=['ok','warn','err','err'];
function kkPlan(A,brOnly){const dl=kkDL(),wd=kkWD(),D=kkWorkDays(dl,wd),SP=Object.values(A.SP),B=A.B;
 const tDone=SP.reduce((a,x)=>a+B[x.b].done,0),tPd=SP.reduce((a,x)=>a+x.pd,0),net=tPd?tDone/tPd:0;
 const rows=SP.filter(x=>B[x.b].tot&&(!brOnly||x.b===brOnly)).map(x=>{const o=B[x.b],rem=Math.max(0,o.tot-o.done),own=x.pd>0&&o.done>=5,prod=own?o.done/x.pd:net,need=D>0?rem/D:Infinity,req=rem?(prod>0&&D>0?Math.ceil(need/prod):null):0,cur=x.teams,cap=cur*prod,ok=rem===0||(D>0&&cap*D>=rem);
  const tg=rem?Math.ceil(need):0;let miss=0;if(tg&&isFinite(tg)){const dm=new Map(A.days.map(r=>[r.d,r.m[x.b]||0]));const d=new Date();d.setHours(0,0,0,0);for(let k=0;k<30&&miss<14;k++){const w=d.getDay();if(!((wd<=6&&w===0)||(wd<=5&&w===6))){if((dm.get(ymd(d))||0)>=tg)break;miss++}d.setDate(d.getDate()-1)}}
  return{b:x.b,tot:o.tot,done:o.done,rem,cur,prod,own,need,req,add:req==null?null:Math.max(0,req-cur),cap,ok,finish:cap>0?Math.ceil(rem/cap):null,tg,miss,lv:kkLv(miss,wd)}}).sort((a,b)=>(b.add??1e9)-(a.add??1e9));
 const T={rem:rows.reduce((a,r)=>a+r.rem,0),cur:rows.reduce((a,r)=>a+r.cur,0),add:rows.reduce((a,r)=>a+(r.add||0),0)};T.req=T.cur+T.add;T.need=D>0?T.rem/D:0;
 return{dl,wd,D,net,rows,T}}
/* ---- biểu đồ ---- */
function kkDays(rows,H){return W=>{if(!rows.length)return'';const pl=6,pr=6,pt=16,pb=22,ih=H-pt-pb,brs=BRS.filter(b=>rows.some(r=>r.m[b])),mx=Math.max(...rows.map(r=>r.n),1),bw=(W-pl-pr)/rows.length,cm=rows[rows.length-1].cum||1;
 let s=`<svg viewBox="0 0 ${W} ${H}" role="img">`;for(let i=0;i<=3;i++){const y=pt+ih*i/3;s+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" stroke="#EEF1F5"/>`}
 rows.forEach((r,i)=>{const x=pl+i*bw+bw*.18,w=Math.max(2,bw*.64);let y=pt+ih;
  s+=`<rect x="${pl+i*bw}" y="${pt}" width="${bw}" height="${ih}" fill="transparent" data-kk="day:${r.d}:" style="cursor:pointer" data-tip="${esc(vnd(r.d)+': '+r.n+' trạm hoàn thành · lũy kế '+r.cum)}"/>`;
  for(const b of brs){const v=r.m[b]||0;if(!v)continue;const h=ih*v/mx;y-=h;s+=`<rect x="${x}" y="${y}" width="${w}" height="${Math.max(h,.6)}" fill="${bc(b)}" data-kk="day:${r.d}:${b}" style="cursor:pointer" data-tip="${esc(vnd(r.d)+' · '+b+': '+v+' trạm')}"/>`}
  if(bw>18)s+=`<text x="${x+w/2}" y="${y-4}" text-anchor="middle" font-size="10" fill="#1C2333">${r.n}</text>`;const step=Math.ceil(rows.length/(W<520?5:10));if(i%step===0||i===rows.length-1)s+=`<text x="${x+w/2}" y="${H-6}" text-anchor="middle" font-size="10.5" fill="#5E6779">${r.d.slice(8)}/${r.d.slice(5,7)}</text>`});
 s+=`<polyline fill="none" stroke="#F26F21" stroke-width="2" pointer-events="none" points="${rows.map((r,i)=>(pl+i*bw+bw/2)+','+(pt+ih-(ih-4)*r.cum/cm)).join(' ')}"/>`;return s+'</svg>'}}
const kkLeg=brs=>`<div class="kkleg">${brs.map(b=>`<span><i style="background:${bc(b)}"></i>${b}</span>`).join('')}<span><i style="background:#F26F21;height:3px"></i>Lũy kế</span></div>`;
const kkA=(v,go,cls='')=>v?`<a class="kkl ${cls}" data-kk="${esc(go)}">${v}</a>`:'';
/* ---- giao diện ---- */
async function vKk(){const el=$('#p-kk');const K=await kkLoad();
 if(!K){el.innerHTML=emptyState('Chưa kết nối dữ liệu kiểm kê',`Tool đọc thẳng Google Sheet <b>kiểm kê 2026</b> qua Apps Script. Cần làm một lần: dán Code.gs mới vào Apps Script, chạy hàm <b>thuKiemKe</b> để cấp quyền, rồi Triển khai → Quản lý triển khai → Phiên bản mới.<br>Hoặc tải Google Sheet kiểm kê về dạng Excel (Tệp → Tải xuống → .xlsx) rồi nạp ở tab Nạp dữ liệu.${KKX.err?`<br><span class="mu">Lỗi khi đọc: ${esc(KKX.err)}</span>`:''}`,'<button class="btn p" type="button" id="kkR">Thử đọc lại</button> <button class="btn" type="button" data-go="tab:imp">Nạp file kiểm kê</button>');$('#kkR').onclick=async()=>{await kkLoad(true);vKk()};return}
 await kkBkGet();ld('Đang phân tích kiểm kê…');const base=kkBase(K);ld('');const F=KKX.F,all=base.st.map(s=>s.last).filter(Boolean).sort();
 el.innerHTML=`<div class="al ${K.src==='live'?'ok':'info'}"><b class="t">${K.src==='live'?'Đang đọc trực tiếp Google Sheet kiểm kê':'Dữ liệu kiểm kê từ file nạp'}</b>${esc(K.name||'')} · cập nhật ${new Date(K.t).toLocaleString('vi-VN')} · <a href="#" id="kkR">Tải lại</a>${KKX.err&&K.src!=='live'?` <span class="mu">(chưa đọc trực tiếp được: ${esc(KKX.err)})</span>`:''}</div>
 <div class="kkf card"><label>Chi nhánh<select id="kfB"><option value="">Tất cả chi nhánh</option>${BRS.map(b=>`<option ${F.b===b?'selected':''}>${b}</option>`).join('')}</select></label>
 <label class="g">Tìm kiếm<input type="search" id="kfQ" value="${esc(F.q)}" placeholder="Mã trạm, mã hàng, tên hàng, serial, người kiểm kê…"></label>
 <label>Ngày kiểm kê từ<input type="date" id="kfD1" value="${F.d1}" min="${(all[0]||'').slice(0,10)}"></label><label>đến<input type="date" id="kfD2" value="${F.d2}" max="${(all[all.length-1]||'').slice(0,10)}"></label>
 <button class="btn s" type="button" id="kfX">Xoá lọc</button></div><div id="kkM"></div>`;
 $('#kkR').onclick=async e=>{e.preventDefault();await kkLoad(true);vKk()};
 let tm;const upd=()=>{F.b=$('#kfB').value;F.q=$('#kfQ').value;F.d1=$('#kfD1').value;F.d2=$('#kfD2').value;kkRender()};
 $('#kfB').onchange=upd;$('#kfD1').onchange=upd;$('#kfD2').onchange=upd;$('#kfQ').oninput=()=>{clearTimeout(tm);tm=setTimeout(upd,350)};
 $('#kfX').onclick=()=>{Object.assign(F,{b:'',q:'',d1:'',d2:'',st:''});vKk()};
 if(!el.dataset.kkb){el.dataset.kkb=1;el.addEventListener('click',kkClick,true);$('#dr').addEventListener('click',kkClick,true)}
 kkRender()}
function kkSub(){const all=KKX.base?KKX.base.st.map(s=>s.last).filter(Boolean).sort():[];const t=all.length?trS('Ngày kiểm kê')+` ${kkD(all[0])} → ${kkD(all[all.length-1])}`:'';
 const pt=$('#pt small');if(pt&&(S.tab==='kk'||S.tab==='kkbc'))pt.textContent=[trS(TMAP.get(S.tab)[2]),t,KKX.base&&KKX.base.hasPrice?trS('đơn giá theo file tài sản ngày')+' '+vnd(S.B)+' · '+uName():''].filter(Boolean).join(' · ')}
function kkRender(){const K=KKX.K,base=kkBase(K),A=kkAgg(base,KKX.F);KKX.A=A;const T=A.T,dRate=kkRate(T.T),vRate=kkRate(T.V),F=KKX.F;kkSub();
 const filt=F.b||F.q||F.d1||F.d2;
 $('#kkM').innerHTML=`${filt?`<p class="mu" style="margin:-4px 0 8px">Đang lọc: ${[F.b,F.q&&'“'+esc(F.q)+'”',(F.d1||F.d2)&&`${F.d1?vnd(F.d1):'…'} → ${F.d2?vnd(F.d2):'…'}`].filter(Boolean).join(' · ')} — ${A.st.length} trạm</p>`:''}
 <div class="k kkk">${kpi('Tổng trạm',kkA(T.tot,'sub:tq'),D.gk?'theo danh sách giao khoán':'theo dashboard kiểm kê','o')}${kpi('Đã kiểm kê xong',kkA(T.done,'st:done')||'0',T.tot?dn1f(T.pct)+'%':'','g')}${kpi('Đang kiểm kê',kkA(T.doing,'st:doing')||'0','có dữ liệu, chưa bấm hoàn thành')}${kpi('Chưa kiểm kê',kkA(T.none,'sub:chua')||'0','','w')}${T.bk||S.admin?kpi('Bất khả kháng',kkA(T.bk,'sub:bkk')||'0','không vào được trạm, tính là đã kiểm kê'):''}${kpi('Thiết bị sai lệch',kkA(T.T.thieu+T.T.thua,'rows:T:sai:')||'0',dn1f(dRate)+'% · thiếu '+T.T.thieu+' · thừa '+T.T.thua,'w')}${kpi('Vật tư sai lệch',kkA(T.V.thieu+T.V.thua,'rows:V:sai:')||'0',dn1f(vRate)+'% · thiếu '+T.V.thieu+' · thừa '+T.V.thua,'w')}${A.hasPrice?kpi('Giá trị thiếu',kkA(C(T.vt),'rows:A:thieu:')||'0','theo đơn giá file tài sản','w')+kpi('Giá trị thừa',kkA(C(T.vx),'rows:A:thua:')||'0',''):''}</div>
 <div class="sub" id="kkSub">${[['tq','Tổng quan'],['ngay','Theo ngày'],['tr','Theo trạm'],['mh','Theo mã hàng'],['nv','Người kiểm kê'],['sai','Thiết bị sai trạm'],['chua','Trạm chưa kiểm kê'],...(T.bk||S.admin?[['bkk','Trạm bất khả kháng']]:[])].map(([k,t])=>`<button type="button" data-k="${k}" class="${KKX.sub===k?'on':''}">${t}</button>`).join('')}<span class="r">${S.admin?'<button class="btn s" type="button" data-go="tab:kkbc">Báo cáo kiểm kê</button> ':''}<button class="btn s p" type="button" id="kkX">Xuất Excel kiểm kê</button></span></div><div id="kkB"></div>`;
 $('#kkX').onclick=()=>kkXls(A);$$('#kkSub [data-k]').forEach(b=>b.onclick=()=>{KKX.sub=b.dataset.k;kkRender()});
 const box=$('#kkB'),B=Object.values(A.B).filter(o=>o.tot||o.done||o.doing).sort((a,b)=>b.pct-a.pct),bk=b=>':'+b;
 const stTag=s=>s.bkk?'<span class="tag info" title="'+esc(s.bkk.note)+'">Bất khả kháng</span>':s.done?'<span class="tag ok">Hoàn thành</span>':'<span class="tag warn">Đang kiểm kê</span>';
 if(KKX.sub==='tq'){box.innerHTML=`<div class="g2"><div class="card"><h3>Tiến độ theo chi nhánh <small>trạm đã kiểm kê xong / tổng trạm · bấm để xem</small></h3>${B.map(o=>hbar(o.b,o.pct,o.done+'/'+o.tot,dn1f(o.pct)+'%',{c:bc(o.b),pv:o.tot?(o.done+o.doing)/o.tot*100:0,click:'kk:br:'+o.b,tipT:`${o.b}: xong ${o.done}, đang ${o.doing}, chưa ${o.none}`})).join('')}
  <p class="mu" style="margin:6px 0 0;font-size:12px">Thanh đậm: đã xong; thanh nhạt: có dữ liệu (xong + đang kiểm kê).${(()=>{const ex=A.st.filter(s=>s.extra).length,pn=A.st.filter(s=>s.pred).length;return(ex||pn?' <button class="btn s" type="button" data-kk="og">Tải Excel kiểm tra mã trạm</button>':'')})()}</p></div>
  <div class="card"><h3>Trạm hoàn thành theo ngày <small>bấm cột để xem trạm</small></h3>${A.days.length?fig(kkDays(A.days,210),210)+kkLeg(BRS.filter(b=>A.days.some(r=>r.m[b]))):'<p class="mu">Chưa có trạm hoàn thành.</p>'}</div></div><div class="gap"></div>
  <div class="card"><h3>Số liệu từng chi nhánh <small>bấm vào số để xem chi tiết</small></h3><p class="mu" style="margin:-4px 0 8px;font-size:12px">"Đã xong" = trạm có đủ thời gian kết thúc ở mọi dòng.${A.hasDash?' "Đã bấm hoàn thành" = số trên dashboard của tool kiểm kê.':''}</p>${tbl('kkb',[{h:'Chi nhánh',k:'b',l:1,f:x=>`<b>${kkA(x.b,'br:'+x.b)}</b>`},{h:'Tổng trạm',k:'tot'},{h:'Đã xong',k:'done',f:x=>kkA(x.done,'st:done'+bk(x.b))||0},...(A.hasDash?[{h:'Đã bấm hoàn thành',k:'dd',f:x=>x.dd??''}]:[]),{h:'Đang KK',k:'doing',f:x=>kkA(x.doing,'st:doing'+bk(x.b))||0},{h:'Chưa KK',k:'none',f:x=>kkA(x.none,'chua:'+x.b)||0},{h:'Hoàn thành',k:'pct',f:x=>`<b class="${x.pct<20?'red':''}">${dn1f(x.pct)}%</b>`},
   {h:'TB đạt',v:x=>x.T.ok,f:x=>kkA(x.T.ok,'rows:T:ok'+bk(x.b))||0},{h:'TB thiếu',v:x=>x.T.thieu,f:x=>kkA(x.T.thieu,'rows:T:thieu'+bk(x.b),'red')},{h:'TB thừa',v:x=>x.T.thua,f:x=>kkA(x.T.thua,'rows:T:thua'+bk(x.b))},{h:'Tỷ lệ sai TB',v:x=>kkRate(x.T),f:x=>dn1f(kkRate(x.T))+'%'},{h:'VT đạt',v:x=>x.V.ok,f:x=>kkA(x.V.ok,'rows:V:ok'+bk(x.b))||0},{h:'VT thiếu',v:x=>x.V.thieu,f:x=>kkA(x.V.thieu,'rows:V:thieu'+bk(x.b),'red')},{h:'VT thừa',v:x=>x.V.thua,f:x=>kkA(x.V.thua,'rows:V:thua'+bk(x.b))},{h:'Tỷ lệ sai VT',v:x=>kkRate(x.V),f:x=>dn1f(kkRate(x.V))+'%'},
   ...(A.hasPrice?[{h:'Giá trị thiếu',k:'vt',f:x=>kkA(x.vt?C(x.vt):'','rows:A:thieu'+bk(x.b),'red')},{h:'Giá trị thừa',k:'vx',f:x=>kkA(x.vx?C(x.vx):'','rows:A:thua'+bk(x.b))}]:[]),{h:'Người kiểm kê',k:'pplN',f:x=>kkA(x.pplN,'pb:'+x.b)}],B,{sk:A.hasDash?6:5,
   foot:`<td class="l"><b>Toàn mạng</b></td><td><b>${T.tot}</b></td><td><b>${kkA(T.done,'st:done')}</b></td>${A.hasDash?`<td><b>${T.dd}</b></td>`:''}<td><b>${kkA(T.doing,'st:doing')}</b></td><td><b>${kkA(T.none,'sub:chua')}</b></td><td><b>${dn1f(T.pct)}%</b></td><td><b>${T.T.ok}</b></td><td><b>${kkA(T.T.thieu,'rows:T:thieu:','red')}</b></td><td><b>${kkA(T.T.thua,'rows:T:thua:')}</b></td><td><b>${dn1f(dRate)}%</b></td><td><b>${T.V.ok}</b></td><td><b>${kkA(T.V.thieu,'rows:V:thieu:','red')}</b></td><td><b>${kkA(T.V.thua,'rows:V:thua:')}</b></td><td><b>${dn1f(vRate)}%</b></td>${A.hasPrice?`<td><b>${C(T.vt)}</b></td><td><b>${C(T.vx)}</b></td>`:''}<td></td>`})}</div>`}
 else if(KKX.sub==='ngay'){const brs=BRS.filter(b=>A.days.some(r=>r.m[b])),SP=Object.values(A.SP).filter(x=>A.B[x.b].tot||x.act).sort((a,b)=>b.avg-a.avg),today=new Date(),estD=n=>{if(n==null)return'';const d=new Date(today);d.setDate(d.getDate()+n);return d.toLocaleDateString('vi-VN')};
  box.innerHTML=`<div class="card"><h3>Trạm hoàn thành theo ngày và chi nhánh <small>bấm cột hoặc ô số để xem trạm</small></h3>${A.days.length?fig(kkDays(A.days,240),240)+kkLeg(brs):'<p class="mu">Chưa có trạm hoàn thành.</p>'}</div><div class="gap"></div>
  <div class="card"><h3>Bảng ngày × chi nhánh <small>số trạm hoàn thành trong ngày</small></h3><div class="tw"><table class="t"><thead><tr><th class="l">Ngày</th>${brs.map(b=>`<th>${b}</th>`).join('')}<th>Cộng</th><th>Lũy kế</th><th>Dòng đã kiểm</th></tr></thead><tbody>${[...A.days].reverse().map(r=>`<tr><td class="l"><b>${vnd(r.d)}</b></td>${brs.map(b=>`<td>${kkA(r.m[b]||'','day:'+r.d+':'+b)}</td>`).join('')}<td><b>${kkA(r.n,'day:'+r.d+':')}</b></td><td>${r.cum}</td><td class="mu">${r.ln.toLocaleString('vi-VN')}</td></tr>`).join('')}</tbody><tfoot><tr><td class="l"><b>Cộng</b></td>${brs.map(b=>`<td><b>${A.days.reduce((a,r)=>a+(r.m[b]||0),0)}</b></td>`).join('')}<td><b>${A.days.reduce((a,r)=>a+r.n,0)}</b></td><td></td><td></td></tr></tfoot></table></div></div><div class="gap"></div>
  <div class="card"><h3>Tốc độ kiểm kê và dự kiến hoàn thành <small>theo tốc độ bình quân các ngày đã có trạm hoàn thành</small></h3>${tbl('kksp',[{h:'Chi nhánh',k:'b',l:1,f:x=>`<b>${kkA(x.b,'br:'+x.b)}</b>`},{h:'Tổng trạm',v:x=>A.B[x.b].tot,f:x=>A.B[x.b].tot},{h:'Đã xong',v:x=>A.B[x.b].done,f:x=>A.B[x.b].done},{h:'Ngày bắt đầu',k:'first',l:1,f:x=>kkD(x.first)},{h:'Ngày gần nhất',k:'last',l:1,f:x=>kkD(x.last)},{h:'Số ngày có kiểm kê',k:'act'},{h:'Số ngày có trạm xong',k:'dd'},{h:'Bình quân trạm/ngày',k:'avg',f:x=>x.avg?dn1f(x.avg):''},{h:'Trạm còn lại',k:'rem'},{h:'Cần thêm (ngày)',k:'est',f:x=>x.est==null?'<span class="red">chưa bắt đầu</span>':x.est},{h:'Dự kiến xong',v:x=>x.est??1e9,l:1,f:x=>estD(x.est)}],SP,{sk:7})}<p class="mu" style="margin:6px 0 0;font-size:12px">Dự kiến tính theo ngày lịch kể từ hôm nay, giả định giữ nguyên tốc độ bình quân hiện tại.</p></div><div class="gap"></div>${kkPlanCard(A)}`;kkPlanBind()}
 else if(KKX.sub==='tr'){const L=A.st.filter(s=>!F.st||(F.st==='done'?s.done:!s.done));box.innerHTML=`<div class="card"><h3>Trạm đã có dữ liệu kiểm kê <small>${L.length} trạm · bấm dòng để xem chi tiết</small><span class="r"><select id="kkS"><option value="">Mọi tình trạng</option><option value="done" ${F.st==='done'?'selected':''}>Hoàn thành</option><option value="doing" ${F.st==='doing'?'selected':''}>Đang kiểm kê</option></select></span></h3>
  ${tbl('kkt',[{h:'Trạm',k:'tram',l:1,f:x=>`<b>${esc(x.tram)}</b>${x.site!==x.tram?` <span class="mu">${esc(x.site)}</span>`:''}${x.extra?' <span class="tag acc" title="Mã chưa có trong giao khoán, giao theo sheet kiểm kê">Ngoài GK → '+esc(x.b)+'</span>':''}${x.pred?` <span class="tag info" title="${esc(x.pred.how)}">Đoán → ${esc(x.pred.to)}</span>`:''}${x.inGK?'':' <span class="tag acc">Ngoài giao khoán</span>'}`},{h:'Chi nhánh',k:'b',l:1},{h:'Tình trạng',l:1,v:x=>x.done?1:0,f:stTag},{h:'Số dòng',k:'n'},{h:'Đã kiểm',k:'chk'},{h:'TB thiếu',v:x=>x.T.thieu,f:x=>x.T.thieu?`<span class="red">${x.T.thieu}</span>`:''},{h:'TB thừa',v:x=>x.T.thua,f:x=>x.T.thua||''},{h:'VT thiếu',v:x=>x.V.thieu,f:x=>x.V.thieu?`<span class="red">${x.V.thieu}</span>`:''},{h:'VT thừa',v:x=>x.V.thua,f:x=>x.V.thua||''},...(A.hasPrice?[{h:'Giá trị thiếu',k:'vt',f:x=>x.vt?`<span class="red">${C(x.vt)}</span>`:''}]:[]),{h:'Người kiểm kê',l:1,v:x=>x.ppl.join(', '),f:x=>esc(x.ppl.join(', '))},{h:'Kết thúc',l:1,k:'last',f:x=>x.last?vnd(x.last.slice(0,10))+' '+x.last.slice(11):''}],L,{click:x=>kkOpen(x),sk:A.hasPrice?9:5})}</div>`;
  $('#kkS').onchange=e=>{F.st=e.target.value;kkRender()}}
 else if(KKX.sub==='bkk'){const L=A.st.filter(s=>s.bkk),BK=KKX.bkk;const bb=BRS.map(b=>A.B[b]).filter(o=>o.bk);
  box.innerHTML=`<div class="card"><h3>Trạm bất khả kháng <small>${L.length} trạm không ra vào được · tính là đã kiểm kê, giảm trừ khối lượng còn lại của chi nhánh</small>${S.admin?`<span class="r"><button class="btn s p" type="button" id="kbI">Thêm file bất khả kháng</button> ${BK&&BK.rows.length?'<button class="btn s" type="button" id="kbT">Tải file mẫu</button> <button class="btn s" type="button" id="kbD">Xoá tất cả</button>':'<button class="btn s" type="button" id="kbT">Tải file mẫu</button>'}</span>`:''}</h3>
  ${S.admin?'<p class="mu" style="margin:0 0 8px">Nhận file Excel, CSV, PDF. Tool tự tìm cột có mã trạm, không cần theo mẫu; có cột Chi nhánh, Lý do, Ngày thì đọc luôn.</p><p class="mu" style="margin:0 0 8px">Chọn được nhiều file cùng lúc. File mới được cộng thêm vào danh sách đã lưu; file trùng tên sẽ thay bản cũ của chính file đó.</p>'+kkBkBox(BK):''}
  ${bb.length?`<div class="k">${bb.map(o=>kpi(o.b,o.bk,(S.lang==='en'?`inventoried ${o.done}/${o.tot} (incl. ${o.bk} force majeure)`:S.lang==='ht'?`envantorye ${o.done}/${o.tot} (ladan l ${o.bk} fòs majè)`:`đã kiểm kê ${o.done}/${o.tot} (gồm ${o.bk} bất khả kháng)`))).join('')}</div>`:''}
  ${L.length?tbl('kkbk',[{h:'Trạm',k:'site',l:1,f:x=>`<b>${esc(x.site)}</b>${x.inGK?'':' <span class="tag acc">Ngoài giao khoán</span>'}`},{h:'Chi nhánh',k:'b',l:1},{h:'Lý do / ghi chú',l:1,v:x=>x.bkk.note,f:x=>esc(x.bkk.note)},{h:'Ngày ghi nhận',l:1,v:x=>x.bkk.d,f:x=>vnd(x.bkk.d)},{h:'Đã có dòng kiểm kê',k:'n',f:x=>x.n||''}],L,{click:x=>kkOpen(x)}):'<p class="mu">Chưa có trạm bất khả kháng.</p>'}</div>`;
  if(S.admin){$('#kbI').onclick=kkBkImp;$('#kbT').onclick=()=>{const wb=XLSX.utils.book_new();addSheet(wb,'BatKhaKhang',[['Mã trạm','Chi nhánh','Lý do','Ngày'],['NOR0123','NOR','Đường bị chặn, không vào được trạm',vnd(ymd(new Date()))]],[14,12,46,12]);xWrite(wb,'Mau_tram_bat_kha_khang.xlsx',false)};const d=$('#kbD');if(d)d.onclick=()=>{if(confirm(trS('Xoá toàn bộ danh sách trạm bất khả kháng?')))kkBkDel(null)};$$('[data-kbd]').forEach(x=>x.onclick=()=>{if(confirm(trS('Xoá file này khỏi danh sách bất khả kháng?')))kkBkDel(+x.dataset.kbd)})}}
 else if(KKX.sub==='mh'){box.innerHTML=`<div class="card"><h3>Mã hàng sai lệch nhiều nhất <small>${A.items.length} mã · bấm dòng để xem từng trạm</small></h3>${tbl('kkm',[{h:'Mã hàng',k:'code',l:1},{h:'Tên hàng',l:1,k:'nm',f:x=>kkNmC(x.nm,x.code)},{h:'SL thiếu',k:'thieu',f:x=>x.thieu?`<span class="red">${Q(x.thieu)}</span>`:''},{h:'SL thừa',k:'thua',f:x=>x.thua?Q(x.thua):''},...(A.hasPrice?[{h:'Giá trị thiếu',k:'vt',f:x=>x.vt?`<span class="red">${C(x.vt)}</span>`:''},{h:'Giá trị thừa',k:'vx',f:x=>x.vx?C(x.vx):''}]:[]),{h:'Số trạm',k:'n'}],A.items,{sk:A.hasPrice?4:2,click:x=>kkRowsDr(trS('Mã hàng')+' '+x.code+' – '+x.nm,kkPick(A,'A','sai','',r=>r.code===x.code),1)})}</div>`}
 else if(KKX.sub==='nv'){box.innerHTML=`<div class="card"><h3>Người kiểm kê <small>${A.ppl.length} người · bấm dòng để xem trạm</small></h3>${tbl('kkp',[{h:'Người kiểm kê',k:'p',l:1},{h:'Chi nhánh',k:'b',l:1},{h:'Số trạm',k:'st'},{h:'Đã xong',k:'done'},{h:'Số dòng',k:'rows'},{h:'Dòng sai lệch',k:'bad',f:x=>x.bad?`<span class="red">${x.bad}</span>`:''},{h:'Ngày đầu',k:'first',l:1,f:x=>kkD(x.first)},{h:'Lần cuối',k:'last',l:1,f:x=>x.last?vnd(x.last.slice(0,10))+' '+x.last.slice(11):''}],A.ppl,{sk:2,click:x=>kkStDr(trS('Người kiểm kê')+': '+x.p,A.st.filter(s=>s.ppl.includes(x.p)))})}</div>`}
 else if(KKX.sub==='sai'){box.innerHTML=`<div class="card"><h3>Thiết bị đang nằm ở trạm khác <small>${A.mis.length} dòng · theo ghi chú "Currently at station…" của người kiểm kê</small></h3>${tbl('kks',[{h:'Trạm kiểm kê',v:x=>x.s.site,l:1,f:x=>kkA(esc(x.s.site),'tram:'+x.s.k)},{h:'Chi nhánh',v:x=>x.s.b,l:1,f:x=>x.s.b},{h:'Mã hàng',v:x=>x.r.code,l:1,f:x=>esc(x.r.code)},{h:'Tên hàng',l:1,v:x=>x.r.nm,f:x=>kkNmC(x.r.nm,x.r.code)},{h:'Serial',v:x=>x.r.ser,l:1,f:x=>esc(x.r.ser)},{h:'Đang ở trạm',v:x=>x.r.at,l:1,f:x=>`<b><a href="#" data-go="st:${esc(x.r.at)}">${esc(x.r.at)}</a></b>`},{h:'Tủ',v:x=>x.r.cab,l:1,f:x=>esc(x.r.cab)},{h:'Người kiểm kê',v:x=>x.r.who,l:1,f:x=>esc(x.r.who)}],A.mis,{sk:0,sd:1})}</div>`}
 else{box.innerHTML=D.gk?`<div class="card"><h3>Trạm giao khoán chưa kiểm kê <small>${A.notyet.length} trạm · xếp theo giá trị tài sản tại trạm, ưu tiên kiểm kê trạm giá trị lớn</small></h3>${tbl('kkn',[{h:'Trạm',k:'s',l:1},{h:'Chi nhánh',k:'b',l:1},{h:'Nhân viên giao khoán',k:'staff',l:1},{h:'Giá trị tài sản trạm',k:'v',f:x=>C(x.v)}],A.notyet,{click:x=>openStation(x.s),sk:3})}</div>`:emptyState('Chưa có file giao khoán','Nạp file giao khoán trạm để biết trạm nào chưa kiểm kê.')}
 flushFigs();trDom($('#kkM'))}
function kkPlanCard(A){const P=kkPlan(A),T=P.T,fx=v=>v==null?'–':nf1.format(v);
 return`<div class="card"><h3>Kế hoạch hoàn thành trước hạn <small>cần bao nhiêu nhóm kiểm kê để xong đúng hạn</small><span class="r"><label class="mu" style="font-size:12px">Hạn hoàn thành <input type="date" id="kkDL" value="${P.dl}" style="padding:3px 6px;border:1px solid var(--line);border-radius:6px"></label> <label class="mu" style="font-size:12px">Ngày làm việc/tuần <select id="kkWD" style="padding:3px 6px;border:1px solid var(--line);border-radius:6px">${[5,6,7].map(n=>`<option ${P.wd===n?'selected':''}>${n}</option>`).join('')}</select></label></span></h3>
 <div class="k">${kpi('Số ngày làm việc còn lại',P.D,'đến '+vnd(P.dl)+', tính cả hôm nay',P.D<=7?'w':'o')}${kpi('Trạm còn lại',T.rem.toLocaleString('vi-VN'),'cần '+nf1.format(T.need)+' trạm/ngày')}${kpi('Nhóm đang kiểm kê',T.cur,'mỗi người kiểm kê tính là 1 nhóm')}${kpi('Nhóm cần có',T.req,'năng suất bình quân '+nf1.format(P.net)+' trạm/nhóm/ngày','o')}${kpi('Cần bổ sung',T.add+' nhóm','',T.add?'w':'g')}</div>
 ${tbl('kkpl',[{h:'Chi nhánh',k:'b',l:1,f:x=>`<b>${kkA(x.b,'br:'+x.b)}</b>`},{h:'Tổng trạm',k:'tot'},{h:'Đã xong',k:'done'},{h:'Trạm còn lại',k:'rem'},{h:'Cần trạm/ngày',k:'need',f:x=>fx(x.need)},{h:'Nhóm hiện có',k:'cur'},{h:'Năng suất trạm/nhóm/ngày',k:'prod',f:x=>fx(x.prod)+(x.own?'':' <span class="mu" title="Chi nhánh chưa đủ dữ liệu, lấy bình quân toàn mạng">*</span>')},{h:'Nhóm cần có',k:'req',f:x=>x.req==null?'–':x.req},{h:'Cần bổ sung',k:'add',f:x=>x.add==null?'–':x.add?`<b class="red">+${x.add}</b>`:'<span class="tag ok">Đủ</span>'},{h:'Nếu giữ nguyên nhân lực',l:1,v:x=>x.ok?0:1,f:x=>x.ok?'<span class="tag ok">Kịp hạn</span>':`<span class="tag err">Trễ hạn</span>${x.finish!=null?` <span class="mu">cần ~${x.finish} ngày</span>`:''}`},{h:'Chỉ tiêu trạm/ngày',k:'tg'},{h:'Ngày liên tiếp không đạt',k:'miss',f:x=>x.miss?`<b class="red">${x.miss>=14?'≥14':x.miss}</b>`:'0'},{h:'Mức xử lý',l:1,k:'lv',f:x=>`<span class="tag ${KKLVC[x.lv]}">${KKLV()[x.lv]}</span>`}],P.rows,{sk:12,
  foot:`<td class="l"><b>Toàn mạng</b></td><td></td><td></td><td><b>${T.rem}</b></td><td><b>${nf1.format(T.need)}</b></td><td><b>${T.cur}</b></td><td><b>${nf1.format(P.net)}</b></td><td><b>${T.req}</b></td><td><b class="red">+${T.add}</b></td><td></td><td></td><td></td><td></td>`})}
 <p class="mu" style="margin:6px 0 0;font-size:12px">Nhóm = một người kiểm kê có tên trên tool. Năng suất = số trạm đã xong ÷ số ngày-người đã kiểm kê của chi nhánh; chi nhánh dưới 5 trạm xong (*) lấy bình quân toàn mạng. Nhóm cần có = trạm cần mỗi ngày ÷ năng suất, làm tròn lên.</p><p style="margin:6px 0 0;font-size:12.5px"><b>Chế tài tiến độ:</b> chi nhánh không đạt chỉ tiêu ngày phải giải trình về Phòng QLTS và Giám đốc Trung tâm Kỹ thuật vào ngày hôm sau; 3 ngày liên tiếp không đạt: họp trực tiếp với Giám đốc Trung tâm Kỹ thuật và Phòng QLTS; 1 tuần không đạt: họp giải trình với Phòng QLTS, Giám đốc Trung tâm Kỹ thuật và CTO.</p></div>`}
/* lời văn về khả năng đạt hạn: trả về các dòng có **đậm** */
function kkPlanLines(P,b){const late=P.rows.filter(r=>!r.ok&&r.rem),ns=P.rows.filter(r=>!r.cur&&r.rem),f1=v=>dn1.format(v),f0=v=>dn0.format(v);
 if(P.D<=0)return[L3(`**Đã quá hạn ${vnd(P.dl)}**; còn **${f0(P.T.rem)} trạm** chưa kiểm kê xong.`,`**The deadline ${vnd(P.dl)} has passed**; **${f0(P.T.rem)} sites** remain.`,`**Dat limit ${vnd(P.dl)} pase**; **${f0(P.T.rem)} sit** rete.`)];
 if(b){const r=P.rows[0];if(!r)return[];return[L3(`Còn **${P.D} ngày làm việc** đến hạn **${vnd(P.dl)}** (${P.wd} ngày/tuần). Chi nhánh còn **${f0(r.rem)} trạm**, cần bình quân **${f1(r.need)} trạm/ngày**. Hiện có ${f0(r.cur)} nhóm kiểm kê, năng suất ${f1(r.prod)} trạm/nhóm/ngày${r.ok?', **đủ để hoàn thành đúng hạn**.':`; ${r.finish!=null?`giữ nguyên nhân lực cần khoảng ${f0(r.finish)} ngày, `:''}chi nhánh phải có **${f0(r.req)} nhóm**, tức **bổ sung ${f0(r.add)} nhóm**.`}`,
  `**${P.D} working days** remain until **${vnd(P.dl)}** (${P.wd} days/week). The branch has **${f0(r.rem)} sites** left and needs **${f1(r.need)} sites/day**. It has ${f0(r.cur)} teams at ${f1(r.prod)} sites/team/day${r.ok?', **enough to finish on time**.':`; ${r.finish!=null?`at current staffing it needs about ${f0(r.finish)} days; `:''}it needs **${f0(r.req)} teams**, i.e. **${f0(r.add)} more**.`}`,
  `Rete **${P.D} jou travay** jiska **${vnd(P.dl)}** (${P.wd} jou/semèn). Branch lan gen **${f0(r.rem)} sit** ki rete, fò l fè **${f1(r.need)} sit/jou**. Li gen ${f0(r.cur)} ekip ak ${f1(r.prod)} sit/ekip/jou${r.ok?', **sa ase pou fini a lè**.':`; ${r.finish!=null?`ak moun ki la yo fò l gen anviwon ${f0(r.finish)} jou; `:''}fò l gen **${f0(r.req)} ekip**, sa vle di **${f0(r.add)} ekip anplis**.`}`)]}
 return[L3(`**Yêu cầu:** hoàn thành kiểm kê trước **${vnd(P.dl)}**, còn **${P.D} ngày làm việc** (${P.wd} ngày/tuần). Toàn mạng còn **${f0(P.T.rem)} trạm**, cần bình quân **${f1(P.T.need)} trạm/ngày**.`,`**Requirement:** finish by **${vnd(P.dl)}**, **${P.D} working days** left (${P.wd} days/week). **${f0(P.T.rem)} sites** remain, requiring **${f1(P.T.need)} sites/day**.`,`**Egzijans:** fini anvan **${vnd(P.dl)}**, rete **${P.D} jou travay** (${P.wd} jou/semèn). Rete **${f0(P.T.rem)} sit**, fò fè **${f1(P.T.need)} sit/jou**.`),
  L3(`**Năng lực hiện tại:** ${f0(P.T.cur)} nhóm đang kiểm kê, năng suất bình quân ${f1(P.net)} trạm/nhóm/ngày. Để đạt hạn cần **${f0(P.T.req)} nhóm**, phải **bổ sung ${f0(P.T.add)} nhóm**.`,`**Current capacity:** ${f0(P.T.cur)} active teams at ${f1(P.net)} sites/team/day. Meeting the deadline needs **${f0(P.T.req)} teams**, i.e. **${f0(P.T.add)} additional teams**.`,`**Kapasite kounye a:** ${f0(P.T.cur)} ekip aktif ak ${f1(P.net)} sit/ekip/jou. Pou rive a lè fò gen **${f0(P.T.req)} ekip**, sa vle di **${f0(P.T.add)} ekip anplis**.`),
  ...(late.length?[L3(`**Không kịp hạn nếu giữ nguyên nhân lực:** ${late.map(r=>`${r.b} (bổ sung ${r.add??'?'} nhóm)`).join(', ')}.`,`**Late at current staffing:** ${late.map(r=>`${r.b} (+${r.add??'?'} teams)`).join(', ')}.`,`**An reta ak moun ki la yo:** ${late.map(r=>`${r.b} (+${r.add??'?'} ekip)`).join(', ')}.`)]:[]),
  ...(ns.length?[L3(`**Chưa có nhóm kiểm kê:** ${ns.map(r=>r.b).join(', ')} – phải thành lập ngay ${ns.map(r=>r.b+' '+(r.req??'?')+' nhóm').join(', ')}.`,`**No team yet:** ${ns.map(r=>r.b).join(', ')} – must set up ${ns.map(r=>r.b+' '+(r.req??'?')+' teams').join(', ')} immediately.`,`**Poko gen ekip:** ${ns.map(r=>r.b).join(', ')} – fò mete touswit ${ns.map(r=>r.b+' '+(r.req??'?')+' ekip').join(', ')}.`)]:[])]}
function kkPlanText(P,b){return kkPlanLines(P,b).map(x=>bcP(kkMk(x))).join('')}
const kkEsc=()=>L3('**Chế tài tiến độ:** chi nhánh không đạt chỉ tiêu số trạm kiểm kê trong ngày phải giải trình về Phòng QLTS và Giám đốc Trung tâm Kỹ thuật vào ngày hôm sau; không đạt 3 ngày liên tiếp: Giám đốc chi nhánh họp trực tiếp với Giám đốc Trung tâm Kỹ thuật và Phòng QLTS; không đạt sau 1 tuần: họp giải trình với Phòng QLTS, Giám đốc Trung tâm Kỹ thuật và CTO.','**Progress enforcement:** a branch missing its daily site target must explain to the Asset Management Department and the Technical Center Director the next day; after 3 consecutive days off target, the branch director meets the Technical Center Director and the Asset Management Department in person; after 1 week, an explanation meeting is held with the Asset Management Department, the Technical Center Director and the CTO.','**Kontwòl pwogrè:** branch ki pa rive objektif sit chak jou dwe esplike bay Sèvis Jesyon Byen ak Direktè Sant Teknik la nan demen; apre 3 jou youn dèyè lòt, direktè branch lan rankontre Direktè Sant Teknik ak Sèvis Jesyon Byen an pèsòn; apre 1 semèn, gen yon reyinyon eksplikasyon ak Sèvis Jesyon Byen, Direktè Sant Teknik ak CTO.');
const kkEscNow=P=>{const L=P.rows.filter(r=>r.lv);if(!L.length)return'';return L3('**Hiện tại:** ','**Current status:** ','**Kounye a:** ')+[3,2,1].map(l=>{const x=L.filter(r=>r.lv===l);return x.length?KKLV()[l]+' – '+x.map(r=>r.b+' ('+(r.miss>=14?'≥14':r.miss)+L3(' ngày',' days',' jou')+')').join(', '):''}).filter(Boolean).join('; ')+'.'};
/* chữ **đậm** trong lời văn */
const kkS=n=>{n=String(n||'').replace(/\s+/g,' ').trim();return n.length>60?n.slice(0,58)+'…':n};
const kkMk=s=>esc(String(s||'')).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
function kkPlanBind(){const a=$('#kkDL'),b=$('#kkWD');if(a)a.onchange=()=>{try{localStorage.setItem('tts_kkdl',a.value)}catch(e){}kkRender()};if(b)b.onchange=()=>{try{localStorage.setItem('tts_kkwd',b.value)}catch(e){}kkRender()}}
/* bấm số ở đâu ra số liệu ở đó */
function kkPick(A,type,st,b,fn){const out=[];for(const s of A.st){if(b&&s.b!==b)continue;for(const r of s.rows){if(type==='T'&&!r.isT)continue;if(type==='V'&&r.isT)continue;if(st==='sai'?!(r.st==='thieu'||r.st==='thua'):st&&r.st!==st)continue;if(fn&&!fn(r,s))continue;out.push({s,r})}}return out}
function kkClick(e){const a=e.target.closest('[data-kk],[data-go^="kk:"]');if(!a)return;e.preventDefault();e.stopPropagation();
 const g=a.dataset.kk||a.dataset.go.slice(3),[t,x,y,z]=g.split(':'),A=KKX.A,F=KKX.F;if(!A)return;
 const TT={T:'Thiết bị',V:'Vật tư',A:'Thiết bị và vật tư'},SS={sai:'sai lệch',thieu:'thiếu',thua:'thừa',ok:'đạt'};
 if(t==='sub'){KKX.sub=x;kkRender()}
 else if(t==='st'){F.st=x;if(y)F.b=y;KKX.sub='tr';vKk()}
 else if(t==='br'){F.b=x;KKX.sub='tr';F.st='';vKk()}
 else if(t==='chua'){F.b=x;KKX.sub='chua';vKk()}
 else if(t==='rows')kkRowsDr(`${trS(TT[x])} ${trS(SS[y])}${z?' · '+z:''}`,kkPick(A,x,y,z),x==='A'&&y!=='ok');
 else if(t==='day')kkStDr(`${trS('Trạm hoàn thành ngày')} ${vnd(x)}${y?' · '+y:''}`,A.st.filter(s=>s.done&&s.day===x&&(!y||s.b===y)));
 else if(t==='pb')kkStDr(`${trS('Người kiểm kê')} · ${x}`,null,A.ppl.filter(p=>p.b.split(', ').includes(x)));
 else if(t==='og')kkOutXls(A);
 else if(t==='ogv')kkStDr(trS('Trạm kiểm kê có mã chưa có trong giao khoán'),A.st.filter(s=>s.extra));
 else if(t==='tram'){const s=A.st.find(s=>s.k===g.slice(5));if(s)kkOpen(s)}}
/* trạm đã kiểm kê nhưng không có trong giao khoán: tìm nguyên nhân */
function kkOutWhy(s,base){const z=res(s.tram)||{},zs=(z.s||'').replace(/\*$/,''),norm=x=>noAcc(String(x||'')).toUpperCase().replace(/[^A-Z0-9]/g,'');
 const GKs=[...base.GK.keys()],n0=norm(s.tram);let sug='',why,fix;
 const stk=D.gk?D.gk.rows.some(r=>gkStock(r)&&(()=>{const g=gkSite(r);return g&&g.s.replace(/\*$/,'')===zs})()):false;
 const eq=GKs.find(k=>norm(k)===n0);
 if(eq){sug=eq;why='Mã ghi trên tool kiểm kê khác cách viết (khoảng trắng, dấu gạch, chữ thường) so với giao khoán';fix='Sửa mã trạm trên tool kiểm kê thành '+eq}
 else if(stk){why='Trạm có trong file giao khoán nhưng ghi là STOCK (kho), nên không tính là trạm giao khoán';fix='Kiểm tra lại dòng giao khoán của trạm này'}
 else if(z.k==='ok'){why='Mã trạm đúng, có trong danh sách trạm nhưng CHƯA có trong file giao khoán';fix='Bổ sung trạm vào file giao khoán (ghi nhân viên giao khoán), hoặc xác nhận trạm đã huỷ/không giao khoán'}
 else{why='Mã trạm không có trong danh sách trạm (có thể gõ sai hoặc mã cũ / mã cosite)';fix='Kiểm tra lại mã trạm thực tế, sửa trên tool kiểm kê'}
 if(!sug&&z.k!=='ok'){const p=n0.replace(/\d+$/,''),d=n0.replace(/^\D+/,'');let best=null,bd=9;for(const k of GKs){const nk=norm(k);if(nk.slice(0,2)!==n0.slice(0,2)&&nk.replace(/^\D+/,'')!==d)continue;const v=lev(nk,n0);if(v<bd){bd=v;best=k}}if(best&&bd<=2)sug=best}
 if(sug&&!eq&&z.k!=='ok'){fix='Có thể là trạm '+sug+' – kiểm tra rồi sửa mã trên tool kiểm kê'}
 const sb=z.b&&z.b!=='?'?z.b:'';return{std:zs,inList:z.k==='ok',sb,why,fix,sug,v:base.SV.get(zs)||0,brx:sb&&sb!==s.b}}
function kkOutXls(A){const base=KKX.base,u=uName(),L=A.st.filter(s=>s.extra);
 const W=L.map(s=>({s,w:kkOutWhy(s,base)}));
 const det=[['Mã trạm ghi trên kiểm kê','Mã trạm chuẩn','Chi nhánh (giao theo sheet kiểm kê)','Chi nhánh (theo danh sách trạm)','Sheet kiểm kê','Tình trạng','Số dòng','Người kiểm kê','Ngày kiểm kê cuối','Có trong danh sách trạm','Giá trị tài sản trạm ('+u+')','Nguyên nhân','Mã giao khoán gần đúng','Hướng xử lý']]
  .concat(W.sort((a,b)=>a.s.b.localeCompare(b.s.b)||a.w.why.localeCompare(b.w.why)||a.s.tram.localeCompare(b.s.tram)).map(({s,w})=>[s.tram,w.std,s.b,w.sb+(w.brx?' (khác chi nhánh)':''),s.tab,s.done?'Hoàn thành':'Đang kiểm kê',s.n,s.ppl.join(', '),kkD(s.last),w.inList?'Có':'Không',xv(w.v),w.why,w.sug,w.fix]));
 const R=[...new Set(W.map(x=>x.w.why))];const th=[['Nguyên nhân',...BRS,'Cộng']].concat(R.map(r=>[r,...BRS.map(b=>W.filter(x=>x.w.why===r&&x.s.b===b).length),W.filter(x=>x.w.why===r).length]),[['Cộng',...BRS.map(b=>W.filter(x=>x.s.b===b).length),W.length]]);
 const wb=XLSX.utils.book_new(),P=A.st.filter(s=>s.pred),RT=base.routes||[];
 addSheet(wb,'Tom tat',[['Nội dung','Số lượng','Cách tính'],['Mã kiểm kê lạ đã đoán sang mã giao khoán',P.length,'Cùng chi nhánh: trùng sau khi bỏ ký tự, cùng số trạm (duy nhất), hoặc gần giống ≤2 ký tự (duy nhất). Tính vào tiến độ.'],['Trạm có mã chưa có trong giao khoán',W.length,'Giao cho chi nhánh theo sheet kiểm kê (cột E), cộng vào tổng trạm và tính vào tiến độ. Xem sheet Chi tiet tram.'],['Tuyến cáp bỏ ra',RT.length,'Mã ghi 2 trạm nối bằng - hoặc _. Mặc định không tính là trạm.']],[44,10,90]);
 addSheet(wb,'Ma da du doan',[['Mã ghi trên kiểm kê','Mã giao khoán dự đoán','Chi nhánh','Cách đoán','Tình trạng','Số dòng','Người kiểm kê']].concat(P.map(s=>[s.tram,s.pred.to,s.b,s.pred.how,s.done?'Hoàn thành':'Đang kiểm kê',s.n,s.ppl.join(', ')])),[18,16,10,36,13,8,30]);
 addSheet(wb,'Tuyen cap bo ra',[['Mã tuyến ghi trên kiểm kê','Sheet','Chi nhánh','Số dòng','Người kiểm kê']].concat(RT.map(o=>[o.tram,o.tab,o.b,o.n,o.ppl.join(', ')])),[24,10,10,8,30]);
 if(W.length){addSheet(wb,'Tong hop nguyen nhan',th,[70,...BRS.map(()=>8),8]);addSheet(wb,'Chi tiet tram',det,[16,13,12,16,10,13,8,30,13,10,14,60,14,60])}
 xWrite(wb,'Kiem_tra_ma_tram_kiem_ke_'+ymd(new Date())+'.xlsx')}
function kkStDr(title,L,ppl){if(ppl){openDr(`<h2>${esc(title)}</h2><div class="card">${tbl('kkdp',[{h:'Người kiểm kê',k:'p',l:1},{h:'Số trạm',k:'st'},{h:'Đã xong',k:'done'},{h:'Số dòng',k:'rows'},{h:'Dòng sai lệch',k:'bad'},{h:'Lần cuối',k:'last',l:1,f:x=>kkD(x.last)}],ppl,{sk:1,click:x=>kkStDr(trS('Người kiểm kê')+': '+x.p,KKX.A.st.filter(s=>s.ppl.includes(x.p)))})}</div>`);return}
 const sm=L.reduce((a,s)=>(a.t+=s.T.thieu+s.T.thua,a.v+=s.V.thieu+s.V.thua,a.vt+=s.vt,a),{t:0,v:0,vt:0});
 openDr(`<h2>${esc(title)} <small class="mu">${L.length} trạm</small></h2><div class="k">${kpi('Số trạm',L.length,'')}${kpi('Thiết bị sai lệch',sm.t,'','w')}${kpi('Vật tư sai lệch',sm.v,'','w')}${KKX.A.hasPrice?kpi('Giá trị thiếu',C(sm.vt),'','w'):''}</div>
 <div class="card">${tbl('kkds',[{h:'Trạm',k:'tram',l:1,f:x=>`<b>${esc(x.tram)}</b>`},{h:'Chi nhánh',k:'b',l:1},{h:'Tình trạng',l:1,v:x=>x.done?1:0,f:x=>x.done?'<span class="tag ok">Hoàn thành</span>':'<span class="tag warn">Đang kiểm kê</span>'},{h:'Số dòng',k:'n'},{h:'TB thiếu',v:x=>x.T.thieu,f:x=>x.T.thieu||''},{h:'TB thừa',v:x=>x.T.thua,f:x=>x.T.thua||''},{h:'VT thiếu',v:x=>x.V.thieu,f:x=>x.V.thieu||''},{h:'VT thừa',v:x=>x.V.thua,f:x=>x.V.thua||''},...(KKX.A.hasPrice?[{h:'Giá trị thiếu',k:'vt',f:x=>x.vt?C(x.vt):''}]:[]),{h:'Người kiểm kê',l:1,v:x=>x.ppl.join(', '),f:x=>esc(x.ppl.join(', '))},{h:'Kết thúc',k:'last',l:1,f:x=>kkD(x.last)}],L,{sk:0,sd:1,click:x=>kkOpen(x),h:560})}</div>`)}
function kkRowsDr(title,L,val){const hp=KKX.A.hasPrice;
 openDr(`<h2>${esc(title)} <small class="mu">${L.length} dòng</small></h2><div style="margin:0 0 8px"><button class="btn s p" type="button" id="kkRX">Tải Excel danh sách này</button></div>
 <div class="card">${tbl('kkdr',[{h:'Trạm',v:x=>x.s.site,l:1,f:x=>kkA(esc(x.s.tram),'tram:'+x.s.k)},{h:'Chi nhánh',v:x=>x.s.b,l:1,f:x=>x.s.b},{h:'Kết quả',l:1,v:x=>({thieu:0,thua:1,chua:2,ok:3})[x.r.st],f:x=>`<span class="tag ${KKST[x.r.st][1]}">${KKST[x.r.st][0]}</span>`},{h:'Loại',l:1,v:x=>x.r.isT?1:0,f:x=>x.r.isT?'Thiết bị':'Vật tư'},{h:'Mã hàng',v:x=>x.r.code,l:1,f:x=>esc(x.r.code)},{h:'Tên hàng',l:1,v:x=>x.r.nm,f:x=>kkNmC(x.r.nm,x.r.code)},{h:'Serial',v:x=>x.r.ser,l:1,f:x=>esc(x.r.ser)},{h:'SL hệ thống',v:x=>x.r.q1,f:x=>Q(x.r.q1)},{h:'SL thực tế',v:x=>x.r.q2,f:x=>`<b class="${x.r.q2<x.r.q1?'red':''}">${Q(x.r.q2)}</b>`},...(hp?[{h:'Giá trị chênh lệch',v:x=>x.r.vt+x.r.vx,f:x=>x.r.vt?`<span class="red">-${C(x.r.vt)}</span>`:x.r.vx?'+'+C(x.r.vx):''}]:[]),{h:'Ghi chú',v:x=>x.r.note,l:1,f:x=>esc(x.r.note)},{h:'Người kiểm kê',v:x=>x.r.who,l:1,f:x=>esc(x.r.who)}],L,{sk:hp&&val?9:0,sd:hp&&val?-1:1,h:600})}</div>`);
 $('#kkRX').onclick=()=>{const wb=XLSX.utils.book_new(),A=kkRowsAoa(L);addSheet(wb,'Tổng hợp mã hàng',sumAoa(A,[4,5,2],[7,8,9]),[10,46,12,10,12,12,16]);addSheet(wb,'Tổng hợp trạm',sumAoa(A,[0,1,2],[7,8,9]),[12,10,12,10,12,12,16]);addSheet(wb,'Chi tiết',A,[12,9,10,9,10,46,22,10,10,14,34,26,16]);xWrite(wb,'Kiem_ke_'+title.replace(/[^\w\-]+/g,'_').slice(0,40)+'.xlsx')}}
const kkRowsAoa=L=>{const u=uName();return[['Trạm','Chi nhánh','Kết quả','Loại','Mã hàng','Tên hàng','Serial','SL hệ thống','SL thực tế','Giá trị chênh lệch ('+u+')','Ghi chú','Người kiểm kê','Thời gian kết thúc']].concat(L.map(({s,r})=>[s.tram,s.b,KKST[r.st][0],r.isT?'Thiết bị':'Vật tư',r.code,r.nm,r.ser,r.q1,r.q2,r.vt?-xv(r.vt):r.vx?xv(r.vx):'',r.note,r.who,r.dt?vnd(r.dt.slice(0,10))+' '+r.dt.slice(11):'']))};
function kkOpen(s){openDr(`${s.bkk?`<div class="al info"><b class="t">Trạm bất khả kháng</b>${esc(s.bkk.note)} · ghi nhận ${vnd(s.bkk.d)} · tính là đã kiểm kê</div>`:''}<h2>Kiểm kê trạm ${esc(s.tram)} <small class="mu">${esc(s.b)} · ${s.bkk?'bất khả kháng':s.done?'hoàn thành':'đang kiểm kê'}${s.last?' · '+vnd(s.last.slice(0,10)):''}</small></h2><p class="mu" style="margin:0 0 8px">Người kiểm kê: ${esc(s.ppl.join(', ')||'–')} · <a href="#" data-go="st:${esc(s.site)}">Xem tài sản trạm</a> · <a href="#" id="kkOX">Tải Excel trạm này</a></p>
 <div class="k">${kpi('Thiết bị',s.T.ok+s.T.thieu+s.T.thua+s.T.chua,'đạt '+s.T.ok+' · thiếu '+s.T.thieu+' · thừa '+s.T.thua)}${kpi('Vật tư',s.V.ok+s.V.thieu+s.V.thua+s.V.chua,'đạt '+s.V.ok+' · thiếu '+s.V.thieu+' · thừa '+s.V.thua)}${s.vt?kpi('Giá trị thiếu',C(s.vt),'','w'):''}</div>
 <div class="card"><h3>Chi tiết</h3>${tbl('kkd',[{h:'Kết quả',l:1,v:x=>({thieu:0,thua:1,chua:2,ok:3})[x.st],f:x=>`<span class="tag ${KKST[x.st][1]}">${KKST[x.st][0]}</span>`},{h:'Loại',l:1,v:x=>x.isT?1:0,f:x=>x.isT?'Thiết bị':'Vật tư'},{h:'Mã hàng',k:'code',l:1},{h:'Tên hàng',l:1,k:'nm',f:x=>kkNmC(x.nm,x.code)},{h:'Serial',k:'ser',l:1},{h:'Mã tủ',k:'tu',l:1},{h:'SL hệ thống',k:'q1',f:x=>Q(x.q1)},{h:'SL thực tế',k:'q2',f:x=>`<b class="${x.q2<x.q1?'red':''}">${Q(x.q2)}</b>`},{h:'Ghi chú',k:'note',l:1}],s.rows,{sk:0,sd:1,h:520})}</div>`);
 $('#kkOX').onclick=e=>{e.preventDefault();const wb=XLSX.utils.book_new(),A=kkRowsAoa(s.rows.map(r=>({s,r})));addSheet(wb,'Tổng hợp',sumAoa(A,[2,3],[7,8,9]),[14,10,10,12,12,16]);addSheet(wb,'Chi tiết trạm '+s.tram,A,[12,9,10,9,10,46,22,10,10,14,34,26,16]);xWrite(wb,'Kiem_ke_'+s.tram+'.xlsx')}}
/* ---- Excel ---- */
const kkBrAoa=(L,T,hasDash)=>{const u=uName();return[['Chi nhánh','Tổng số trạm','Đã kiểm kê xong',...(hasDash?['Đã bấm hoàn thành']:[]),'Đang kiểm kê','Chưa kiểm kê','Tỷ lệ hoàn thành (%)','Thiết bị đạt','Thiết bị thiếu','Thiết bị thừa','Tỷ lệ sai thiết bị (%)','Vật tư đạt','Vật tư thiếu','Vật tư thừa','Tỷ lệ sai vật tư (%)','Giá trị thiếu ('+u+')','Giá trị thừa ('+u+')','Số trạm có sai lệch']].concat([...L,...(T?[T]:[])].map(o=>[o.b,o.tot,o.done,...(hasDash?[o.dd??'']:[]),o.doing,o.none,Math.round(o.pct*10)/10,o.T.ok,o.T.thieu,o.T.thua,Math.round(kkRate(o.T)*10)/10,o.V.ok,o.V.thieu,o.V.thua,Math.round(kkRate(o.V)*10)/10,xv(o.vt),xv(o.vx),o.bad]))};
const kkStAoa=L=>{const u=uName();return[['Trạm','Mã trạm chuẩn','Chi nhánh','Tình trạng','Trong giao khoán','Số dòng','Đã kiểm','Thiết bị thiếu','Thiết bị thừa','Vật tư thiếu','Vật tư thừa','Giá trị thiếu ('+u+')','Giá trị thừa ('+u+')','Người kiểm kê','Ngày bắt đầu','Ngày kết thúc']].concat(L.map(s=>[s.tram,s.site,s.b,s.bkk?'Bất khả kháng – '+s.bkk.note:s.done?'Hoàn thành':'Đang kiểm kê',s.extra?'Không (giao theo sheet kiểm kê)':'Có',s.n,s.chk,s.T.thieu,s.T.thua,s.V.thieu,s.V.thua,xv(s.vt),xv(s.vx),s.ppl.join(', '),kkD(s.first),kkD(s.last)]))};
const kkDayAoa=A=>{const brs=BRS.filter(b=>A.days.some(r=>r.m[b]));return[['Ngày',...brs,'Cộng','Lũy kế','Dòng đã kiểm']].concat(A.days.map(r=>[vnd(r.d),...brs.map(b=>r.m[b]||0),r.n,r.cum,r.ln]),[['Cộng',...brs.map(b=>A.days.reduce((a,r)=>a+(r.m[b]||0),0)),A.days.reduce((a,r)=>a+r.n,0),'','']])};
const kkSpAoa=A=>[['Chi nhánh','Tổng số trạm','Đã kiểm kê xong','Ngày bắt đầu','Ngày gần nhất','Số ngày có kiểm kê','Bình quân trạm/ngày','Trạm còn lại','Cần thêm (ngày)']].concat(Object.values(A.SP).filter(x=>A.B[x.b].tot).map(x=>[x.b,A.B[x.b].tot,A.B[x.b].done,kkD(x.first),kkD(x.last),x.act,Math.round(x.avg*10)/10,x.rem,x.est==null?'Chưa bắt đầu':x.est]));
const kkPlanAoa=A=>{const P=kkPlan(A);return[['Kế hoạch hoàn thành trước hạn '+vnd(P.dl)+' · còn '+P.D+' ngày làm việc ('+P.wd+' ngày/tuần)'],['Chi nhánh','Tổng số trạm','Đã xong','Trạm còn lại','Cần trạm/ngày','Nhóm hiện có','Năng suất trạm/nhóm/ngày','Nhóm cần có','Cần bổ sung','Nếu giữ nguyên nhân lực','Cần thêm (ngày)']].concat(P.rows.map(r=>[r.b,r.tot,r.done,r.rem,Math.round(r.need*10)/10,r.cur,Math.round(r.prod*100)/100,r.req??'',r.add??'',r.ok?'Kịp hạn':'Trễ hạn',r.finish??'']),[['Toàn mạng','','',P.T.rem,Math.round(P.T.need*10)/10,P.T.cur,Math.round(P.net*100)/100,P.T.req,P.T.add,'','']])};
function kkXls(A){const wb=XLSX.utils.book_new(),u=uName(),B=Object.values(A.B).filter(o=>o.tot||o.done||o.doing);
 addSheet(wb,'Theo chi nhánh',kkBrAoa(B,A.T,A.hasDash),[12,10,12,12,12,12,12,10,10,10,12,10,10,10,12,14,14,12]);
 addSheet(wb,'Theo ngày',kkDayAoa(A),[12,9,9,9,9,9,9,9,9,9,10,10,12]);addSheet(wb,'Tốc độ kiểm kê',kkSpAoa(A),[12,10,12,13,13,12,12,12,12]);addSheet(wb,'Kế hoạch đạt hạn',kkPlanAoa(A),[12,10,10,12,12,12,14,12,12,18,14]);
 addSheet(wb,'Theo trạm',kkStAoa(A.st),[12,12,10,13,10,8,8,10,10,10,10,14,14,30,13,13]);
 addSheet(wb,'Chi tiết sai lệch',kkRowsAoa(kkPick(A,'A','sai','')),[12,10,9,9,10,46,22,10,10,14,34,26,16]);
 addSheet(wb,'Theo mã hàng',[['Mã hàng','Tên hàng','Số lượng thiếu','Số lượng thừa','Giá trị thiếu ('+u+')','Giá trị thừa ('+u+')','Số trạm']].concat([...A.items].sort((a,b)=>b.vt-a.vt).map(x=>[x.code,x.nm,x.thieu,x.thua,xv(x.vt),xv(x.vx),x.n])),[10,56,12,12,14,14,9]);
 addSheet(wb,'Người kiểm kê',[['Người kiểm kê','Chi nhánh','Số trạm','Đã kiểm kê xong','Số dòng','Dòng sai lệch','Ngày đầu','Lần cuối']].concat(A.ppl.map(x=>[x.p,x.b,x.st,x.done,x.rows,x.bad,kkD(x.first),x.last?vnd(x.last.slice(0,10))+' '+x.last.slice(11):''])),[32,14,9,12,9,12,12,16]);
 addSheet(wb,'Thiết bị sai trạm',[['Trạm kiểm kê','Chi nhánh','Mã hàng','Tên hàng','Serial','Đang ở trạm','Tủ','Người kiểm kê']].concat(A.mis.map(({s,r})=>[s.site,s.b,r.code,r.nm,r.ser,r.at,r.cab,r.who])),[12,10,10,50,24,12,12,28]);
 {const L=A.st.filter(s=>s.bkk);if(L.length)addSheet(wb,'Trạm bất khả kháng',[['Mã trạm','Chi nhánh','Lý do / ghi chú','Ngày ghi nhận','Trong giao khoán','Tình trạng']].concat(L.map(s=>[s.site,s.b,s.bkk.note,vnd(s.bkk.d),s.extra?'Không':'Có','Tính là đã kiểm kê'])),[12,10,46,12,12,18])}
 if(D.gk)addSheet(wb,'Trạm chưa kiểm kê',[['Trạm','Chi nhánh','Nhân viên giao khoán','Giá trị tài sản trạm ('+u+')']].concat(A.notyet.map(x=>[x.s,x.b,x.staff,xv(x.v)])),[12,10,32,18]);
 const BB=B.filter(o=>o.tot),T=A.T,f1=v=>Math.round(v*10)/10;
 xWrite(wb,'Phan_tich_kiem_ke_'+ymd(new Date())+'.xlsx',{title:'Báo cáo phân tích kiểm kê trạm',sub:(A.F.b?'Chi nhánh '+A.F.b:'Toàn mạng'),
  kpis:[['Tổng trạm',T.tot],['Đã kiểm kê xong',T.done,f1(T.pct)+'%'],['Đang kiểm kê',T.doing],['Chưa kiểm kê',T.none],['Bất khả kháng',T.bk||0],['Thiết bị sai lệch',T.T.thieu+T.T.thua,'thiếu '+T.T.thieu+' · thừa '+T.T.thua],['Vật tư sai lệch',T.V.thieu+T.V.thua,'thiếu '+T.V.thieu+' · thừa '+T.V.thua],...(A.hasPrice?[['Giá trị thiếu ('+u+')',xv(T.vt)]]:[])],
  charts:[{type:'stack',title:'Tiến độ kiểm kê theo chi nhánh (số trạm)',catName:'Chi nhánh',cats:BB.map(o=>o.b),ser:[{name:'Đã kiểm kê xong',vals:BB.map(o=>o.done),color:'F26F21'},{name:'Đang kiểm kê',vals:BB.map(o=>o.doing),color:'FFC000'},{name:'Chưa kiểm kê',vals:BB.map(o=>o.none),color:'BFBFBF'}]},
   {type:'doughnut',title:'Tình trạng toàn mạng',catName:'Tình trạng',cats:['Đã kiểm kê xong','Đang kiểm kê','Chưa kiểm kê'],ser:[{name:'Số trạm',vals:[T.done,T.doing,T.none],pc:['F26F21','FFC000','BFBFBF']}]},
   {type:'col',title:'Tỷ lệ hoàn thành theo chi nhánh (%)',catName:'Chi nhánh',cats:BB.map(o=>o.b),ser:[{name:'% hoàn thành',vals:BB.map(o=>f1(o.pct))}]},
   ...(A.days.length>1?[{type:'line',title:'Lũy kế trạm hoàn thành theo ngày',catName:'Ngày',cats:A.days.map(r=>vnd(r.d)),ser:[{name:'Lũy kế',vals:A.days.map(r=>r.cum)},{name:'Trong ngày',vals:A.days.map(r=>r.n),color:'1F3864'}],lbl:false}]:[]),
   ...(A.items.length?[{type:'bar',title:'Top 10 mã hàng thiếu nhiều nhất',catName:'Mã hàng',cats:[...A.items].sort((a,b)=>b.thieu-a.thieu).slice(0,10).map(x=>x.code+' '+String(x.nm||'').slice(0,28)),ser:[{name:'Số lượng thiếu',vals:[...A.items].sort((a,b)=>b.thieu-a.thieu).slice(0,10).map(x=>x.thieu)}]}]:[])]})}
/* ================= BÁO CÁO KIỂM KÊ (tổng + từng chi nhánh) ================= */
const KKCC=()=>L3('Căn cứ Kế hoạch số 2026_393795/PL-ASS_DEPT ngày 05/11/2026 về việc kiểm kê tài sản cuối năm 2026 tại Công ty Natcom;','Pursuant to Plan No. 2026_393795/PL-ASS_DEPT dated 05/11/2026 on the 2026 year-end asset inventory at Natcom;','Dapre Plan nimewo 2026_393795/PL-ASS_DEPT dat 05/11/2026 sou envantè byen fen ane 2026 nan Konpayi Natcom;');
const KKBK=k=>'kk_'+bkL(k),KKBC=(b,k)=>'kkcn_'+b+'_'+bkL(k);
function kkDefs(A){fmtDoc();const T=A.T,B=Object.values(A.B).filter(o=>o.tot),act=B.filter(o=>o.done+o.doing),zero=B.filter(o=>!o.done&&!o.doing),best=[...act].sort((a,b)=>b.pct-a.pct)[0],hiErr=B.filter(o=>o.T.ok+o.T.thieu+o.T.thua>=20&&kkRate(o.T)>=50),hiV=B.filter(o=>o.V.ok+o.V.thieu+o.V.thua>=20&&kkRate(o.V)>=50),u=uName(),f0=v=>dn0.format(v),f1=v=>dn1.format(v);
 const all=A.st.map(s=>s.last).filter(Boolean).sort(),d2=kkD(all[all.length-1]),top3=[...A.items].sort((a,b)=>b.vt-a.vt).slice(0,3),P=kkPlan(A),late=P.rows.filter(r=>!r.ok&&r.rem),qb=[...new Set([...hiErr,...hiV].map(o=>o.b))],dash=T.dd&&T.dd<T.done;
 const BKn=A.st.filter(s=>s.bkk).length;const ev=[...(BKn?[L3(`**Bất khả kháng:** ${f0(BKn)} trạm không ra vào được đã được giảm trừ khối lượng kiểm kê (tính là đã kiểm kê); tiến độ thực tế không tính các trạm này là **${f0(T.done-T.bk)}/${f0(T.tot-T.bk)} trạm (${f1(T.tot-T.bk?(T.done-T.bk)/(T.tot-T.bk)*100:0)}%)**.`,`**Force majeure:** ${f0(BKn)} inaccessible sites were deducted from the inventory workload (counted as done); actual progress excluding them is **${f0(T.done-T.bk)}/${f0(T.tot-T.bk)} sites (${f1(T.tot-T.bk?(T.done-T.bk)/(T.tot-T.bk)*100:0)}%)**.`,`**Fòs majè:** ${f0(BKn)} sit ki pa t ka antre retire nan travay envantè a (konte kòm fini); pwogrè reyèl san yo se **${f0(T.done-T.bk)}/${f0(T.tot-T.bk)} sit (${f1(T.tot-T.bk?(T.done-T.bk)/(T.tot-T.bk)*100:0)}%)**.`)]:[]),L3(`**Tiến độ: CHƯA ĐẠT.** Đến ngày ${d2}, toàn mạng kiểm kê xong **${f0(T.done)}/${f0(T.tot)} trạm (${f1(T.pct)}%)**, ${f0(T.doing)} trạm đang kiểm kê, **${f0(T.none)} trạm chưa kiểm kê**${best?`; tốt nhất là ${best.b} (${f1(best.pct)}%)`:''}${zero.length?`; ${zero.map(o=>o.b).join(', ')} chưa triển khai`:''}.`,`**Progress: OFF TRACK.** As of ${d2}, **${f0(T.done)}/${f0(T.tot)} sites (${f1(T.pct)}%)** are done, ${f0(T.doing)} in progress, **${f0(T.none)} not started**${best?`; best is ${best.b} (${f1(best.pct)}%)`:''}${zero.length?`; ${zero.map(o=>o.b).join(', ')} not started`:''}.`,`**Pwogrè: PA SOU WOUT.** Rive ${d2}, **${f0(T.done)}/${f0(T.tot)} sit (${f1(T.pct)}%)** fini, ${f0(T.doing)} an kou, **${f0(T.none)} poko kòmanse**${best?`; pi bon an se ${best.b} (${f1(best.pct)}%)`:''}${zero.length?`; ${zero.map(o=>o.b).join(', ')} poko kòmanse`:''}.`),
  L3(`**Khả năng đạt hạn ${vnd(P.dl)}:** cần **${f1(P.T.need)} trạm/ngày** trong ${P.D} ngày làm việc còn lại; với ${f0(P.T.cur)} nhóm hiện có chỉ đạt khoảng ${f1(P.T.cur*P.net)} trạm/ngày, **phải bổ sung ${f0(P.T.add)} nhóm**${late.length?`; ${late.length} chi nhánh sẽ trễ hạn nếu không bổ sung nhân lực`:''}.`,`**Ability to meet ${vnd(P.dl)}:** **${f1(P.T.need)} sites/day** are needed over ${P.D} working days; the ${f0(P.T.cur)} current teams manage about ${f1(P.T.cur*P.net)} sites/day, so **${f0(P.T.add)} more teams are needed**${late.length?`; ${late.length} branches will be late without extra staff`:''}.`,`**Kapasite pou rive ${vnd(P.dl)}:** fò fè **${f1(P.T.need)} sit/jou** pandan ${P.D} jou travay; ak ${f0(P.T.cur)} ekip yo fè anviwon ${f1(P.T.cur*P.net)} sit/jou, kidonk **fò ajoute ${f0(P.T.add)} ekip**${late.length?`; ${late.length} branch ap an reta san moun anplis`:''}.`),
  L3(`**Chất lượng kiểm kê:** thiết bị đã kiểm ${f0(T.T.ok+T.T.thieu+T.T.thua)}, sai lệch **${f0(T.T.thieu+T.T.thua)} (${f1(kkRate(T.T))}%)** – thiếu ${f0(T.T.thieu)}, thừa ${f0(T.T.thua)}; vật tư sai lệch **${f0(T.V.thieu+T.V.thua)} (${f1(kkRate(T.V))}%)**${qb.length?`; tỷ lệ sai bất thường (từ 50%) tại **${qb.join(', ')}**, cần kiểm tra lại cách ghi nhận`:''}.`,`**Inventory quality:** ${f0(T.T.ok+T.T.thieu+T.T.thua)} devices checked, **${f0(T.T.thieu+T.T.thua)} discrepancies (${f1(kkRate(T.T))}%)** – ${f0(T.T.thieu)} short, ${f0(T.T.thua)} surplus; materials **${f0(T.V.thieu+T.V.thua)} (${f1(kkRate(T.V))}%)**${qb.length?`; abnormal error rates (50%+) at **${qb.join(', ')}**, recording must be checked`:''}.`,`**Kalite envantè:** ${f0(T.T.ok+T.T.thieu+T.T.thua)} aparèy verifye, **${f0(T.T.thieu+T.T.thua)} diferans (${f1(kkRate(T.T))}%)** – ${f0(T.T.thieu)} manke, ${f0(T.T.thua)} an plis; materyèl **${f0(T.V.thieu+T.V.thua)} (${f1(kkRate(T.V))}%)**${qb.length?`; to erè anòmal (50%+) nan **${qb.join(', ')}**, fò verifye anrejistreman an`:''}.`),
  A.hasPrice?L3(`**Giá trị chênh lệch** (tạm tính theo đơn giá sổ sách, chưa xác minh): hàng thiếu **${fmU(T.vt)} ${u}**, hàng thừa ${fmU(T.vx)} ${u}.${top3.length?` Ba mã hàng thiếu giá trị lớn nhất: ${top3.map(x=>`**${x.code}** – ${kkS(x.nm)} (**${fmU(x.vt)} ${u}**)`).join('; ')}.`:''} Số liệu cần chi nhánh xác minh trước khi kết luận thất thoát.`,`**Value difference** (provisional, at book unit price, not yet verified): shortage **${fmU(T.vt)} ${u}**, surplus ${fmU(T.vx)} ${u}.${top3.length?` Top 3 shortage items by value: ${top3.map(x=>`**${x.code}** – ${kkS(x.nm)} (**${fmU(x.vt)} ${u}**)`).join('; ')}.`:''} Branches must verify these figures before any loss is concluded.`,`**Diferans valè** (pwovizwa, dapre pri liv, poko verifye): manke **${fmU(T.vt)} ${u}**, an plis ${fmU(T.vx)} ${u}.${top3.length?` 3 atik ki manke plis valè: ${top3.map(x=>`**${x.code}** – ${kkS(x.nm)} (**${fmU(x.vt)} ${u}**)`).join('; ')}.`:''} Branch yo dwe verifye chif sa yo anvan nou konkli gen pèt.`):'',
  A.mis.length?L3(`**Thiết bị nằm sai trạm:** ${f0(A.mis.length)} thiết bị ghi nhận ở trạm khác so với hệ thống.`,`**Devices at the wrong site:** ${f0(A.mis.length)} devices found at another site than in the system.`,`**Aparèy nan move sit:** ${f0(A.mis.length)} aparèy nan yon lòt sit pase sistèm nan.`):'',
  dash?L3(`**Ghi nhận trên tool:** ${f0(T.done)} trạm đã nhập đủ dữ liệu nhưng mới **${f0(T.dd)} trạm bấm Hoàn thành**.`,`**Tool recording:** ${f0(T.done)} sites have complete data but only **${f0(T.dd)} were marked complete**.`,`**Anrejistreman nan zouti a:** ${f0(T.done)} sit gen tout done men sèlman **${f0(T.dd)} make fini**.`):''].filter(Boolean);
 const kn=[L3(`1. **Phê duyệt** Báo cáo kết quả kiểm kê vật tư, thiết bị tại trạm đến ngày ${d2} và các phụ lục kèm theo.`,`1. **Approve** this report on site materials and equipment inventory results as of ${d2} and its appendices.`,`1. **Apwouve** rapò sa a sou rezilta envantè materyèl ak ekipman sou sit rive ${d2} ak anèks yo.`),
  L3('2. **Chỉ đạo:**','2. **Direct:**','2. **Bay lòd:**'),
  L3(`a) **Bổ sung ${f0(P.T.add)} nhóm kiểm kê** tại các chi nhánh còn thiếu (${P.rows.filter(r=>r.add).map(r=>r.b+' +'+r.add).join(', ')}), nâng tổng số nhóm toàn mạng **từ ${f0(P.T.cur)} nhóm hiện có lên ${f0(P.T.req)} nhóm**; toàn mạng phải đạt tối thiểu **${f1(P.T.need)} trạm/ngày** để hoàn thành trước **${vnd(P.dl)}**; Giám đốc chi nhánh chịu trách nhiệm về tiến độ của chi nhánh.`,`a) **Add ${f0(P.T.add)} inventory teams** at the short-staffed branches (${P.rows.filter(r=>r.add).map(r=>r.b+' +'+r.add).join(', ')}), raising the network total **from ${f0(P.T.cur)} current teams to ${f0(P.T.req)} teams**; the network must reach at least **${f1(P.T.need)} sites/day** to finish by **${vnd(P.dl)}**; branch directors are accountable for their progress.`,`a) **Ajoute ${f0(P.T.add)} ekip envantè** nan branch ki manke moun (${P.rows.filter(r=>r.add).map(r=>r.b+' +'+r.add).join(', ')}), pou total rezo a **soti ${f0(P.T.cur)} ekip kounye a rive ${f0(P.T.req)} ekip**; rezo a dwe fè omwen **${f1(P.T.need)} sit/jou** pou fini anvan **${vnd(P.dl)}**; direktè branch yo responsab pwogrè yo.`),
  L3('b) Áp dụng **chế tài tiến độ** hằng ngày theo Mục I.4; chi nhánh giải trình các trường hợp thiếu, thừa và xác định trách nhiệm cá nhân theo người giao khoán trạm.','b) Apply the daily **progress enforcement** in Section I.4; branches explain shortages and surpluses and identify personal responsibility by site assignee.','b) Aplike **kontwòl pwogrè** chak jou dapre Seksyon I.4; branch yo esplike mank ak sa ki an plis epi idantifye responsablite moun ki asiyen nan sit la.'),
  L3('3. **Giao** các đơn vị triển khai các nhiệm vụ theo Mục IV; Phòng QLTS theo dõi, đôn đốc và báo cáo kết quả hằng tuần đến khi hoàn thành.','3. **Assign** units to carry out the tasks in Section IV; the Asset Management Department follows up and reports weekly until completion.','3. **Bay** inite yo travay ki nan Seksyon IV; Sèvis Jesyon Byen ap swiv epi fè rapò chak semèn jiskaske li fini.')];
 return{so:'',ty:L3(`V/v kết quả kiểm kê vật tư, thiết bị tại trạm (cập nhật đến ngày ${d2})`,`Re: site materials and equipment inventory results (as of ${d2})`,`Konsènan: rezilta envantè materyèl ak ekipman sou sit (rive ${d2})`),kg:L3('Ban Tổng Giám đốc Công ty','Board of Management','Direksyon Jeneral Konpayi a'),ev:ev.join('\n'),kn:kn.join('\n'),ky:L3('PHÒNG QLTS\nCFO\nCTO','ASSET MGMT DEPT.\nCFO\nCTO','SÈVIS JESYON BYEN\nCFO\nCTO'),pd:L3('TỔNG GIÁM ĐỐC','CHIEF EXECUTIVE OFFICER','DIREKTÈ JENERAL'),cc:KKCC(),nn:L3('- Như trên;\n- Các chi nhánh (để t/h);\n- Lưu: QLTS.','- As above;\n- Branches (for action);\n- File: Asset Mgmt.','- Jan sa ye anwo a;\n- Branch yo (pou egzekisyon);\n- Achiv: Jesyon Byen.')}}
function kkBar(p,c){return{x:Math.round(p*10)/10,h:bcBar([[Math.min(100,p),c]],9,14)}}
function kkTabs(A,brOnly){fmtDoc();const u=uName(),B=Object.values(A.B).filter(o=>(o.tot||o.done||o.doing)&&(!brOnly||o.b===brOnly)).sort((a,b)=>b.pct-a.pct),T=A.T,pc=v=>dn1.format(v)+'%',TM=L3('Toàn mạng','Whole network','Tout rezo a');
 const H=(...a)=>a.map(x=>L3(...x)),STT=['STT','No.','Nº'],CN=['Chi nhánh','Branch','Branch'];
 const tp={h:H(STT,CN,['Tổng số trạm','Total sites','Total sit'],['Đã kiểm kê xong','Done','Fini'],['Đang kiểm kê','In progress','An kou'],['Chưa kiểm kê','Not started','Poko fèt'],['Tỷ lệ hoàn thành','Completion','Pousantaj fini'],['Biểu đồ','Chart','Grafik']),lc:[1,7],r:B.map((o,i)=>[i+1,o.b,dn0.format(o.tot),dn0.format(o.done),dn0.format(o.doing),dn0.format(o.none),pc(o.pct),kkBar(o.pct,bc(o.b))]),t:brOnly?null:['',TM,dn0.format(T.tot),dn0.format(T.done),dn0.format(T.doing),dn0.format(T.none),pc(T.pct),kkBar(T.pct,'#1F3864')]};
 const g=k=>(o=>[dn0.format(o[k].ok+o[k].thieu+o[k].thua),dn0.format(o[k].ok),dn0.format(o[k].thieu),dn0.format(o[k].thua),pc(kkRate(o[k])),kkBar(kkRate(o[k]),kkRate(o[k])>=50?'#E0533D':kkRate(o[k])>=20?'#F26F21':'#13A37F')]);
 const hg=H(STT,CN,['Đã kiểm','Checked','Verifye'],['Đạt','OK','OK'],['Thiếu','Short','Manke'],['Thừa','Surplus','An plis'],['Tỷ lệ sai','Error rate','To erè'],['Biểu đồ','Chart','Grafik']);
 const BA=B.filter(o=>o.done+o.doing);
 const tT={h:hg,lc:[1,7],r:BA.map((o,i)=>[i+1,o.b,...g('T')(o)]),t:brOnly?null:['',TM,...g('T')(T)],note:L3('Chưa có dữ liệu.','No data yet.','Poko gen done.')},tV={h:hg,lc:[1,7],r:BA.map((o,i)=>[i+1,o.b,...g('V')(o)]),t:brOnly?null:['',TM,...g('V')(T)],note:L3('Chưa có dữ liệu.','No data yet.','Poko gen done.')};
 const tGt={u,h:H(STT,CN,['Số trạm có sai lệch','Sites with discrepancies','Sit ki gen diferans'],['Giá trị thiếu','Shortage value','Valè ki manke'],['Giá trị thừa','Surplus value','Valè an plis'],['Chênh lệch ròng','Net difference','Diferans nèt']),lc:[1],r:BA.map((o,i)=>[i+1,o.b,dn0.format(o.bad),fmU(o.vt),fmU(o.vx),fmU(o.vx-o.vt)]),t:brOnly?null:['',TM,dn0.format(T.bad),fmU(T.vt),fmU(T.vx),fmU(T.vx-T.vt)],note:L3('Chưa có dữ liệu.','No data yet.','Poko gen done.')};
 const brs=BRS.filter(b=>A.days.some(r=>r.m[b])&&(!brOnly||b===brOnly)),dA=A.days.filter(r=>!brOnly||r.m[brOnly]),dl=dA.slice(-15);
 let c=dA.slice(0,dA.length-dl.length).reduce((a,r)=>a+(brOnly?r.m[brOnly]||0:r.n),0);
 const tD={h:[L3('Ngày','Date','Dat'),...brs,...(brOnly?[]:[L3('Cộng','Total','Total')]),L3('Lũy kế','Cumulative','Kimilatif')],lc:[0],r:dl.map(r=>{const n=brOnly?r.m[brOnly]||0:r.n;c+=n;return[vnd(r.d),...brs.map(b=>r.m[b]?dn0.format(r.m[b]):''),...(brOnly?[]:[dn0.format(n)]),dn0.format(c)]}),note:L3('Chưa có trạm hoàn thành.','No site completed yet.','Poko gen sit ki fini.')};
 const today=new Date(),estD=n=>{if(n==null)return L3('Chưa bắt đầu','Not started','Poko kòmanse');const d=new Date(today);d.setDate(d.getDate()+n);return vnd(ymd(d))};
 const tS={h:H(CN,['Ngày bắt đầu','Start date','Dat kòmansman'],['Số ngày có kiểm kê','Working days','Jou travay'],['Bình quân trạm/ngày','Avg sites/day','Mwayèn sit/jou'],['Trạm còn lại','Remaining sites','Sit ki rete'],['Cần thêm (ngày)','Days needed','Jou ki rete'],['Dự kiến hoàn thành','Expected completion','Dat fen prevwa']),lc:[0,6],r:Object.values(A.SP).filter(x=>A.B[x.b].tot&&(!brOnly||x.b===brOnly)).sort((a,b)=>b.avg-a.avg).map(x=>[x.b,kkD(x.first),dn0.format(x.act),x.avg?dn1.format(x.avg):'',dn0.format(x.rem),x.est==null?'–':dn0.format(x.est),estD(x.est)])};
 const its=A.items.filter(x=>(x.vt>0||x.thieu>0)&&(!brOnly||kkPick(A,'A','thieu',brOnly,r=>r.code===x.code).length)).sort((a,b)=>b.vt-a.vt||b.thieu-a.thieu);
 const itB=x=>{if(!brOnly)return x;const L=kkPick(A,'A','thieu',brOnly,r=>r.code===x.code);return{...x,thieu:L.reduce((a,{r})=>a+Math.max(0,r.q1-r.q2),0),vt:L.reduce((a,{r})=>a+r.vt,0),n:new Set(L.map(({s})=>s.site)).size}};
 const its2=(brOnly?its.map(itB).sort((a,b)=>b.vt-a.vt||b.thieu-a.thieu):its).slice(0,10);
 const tI={u,h:H(STT,['Mã hàng','Item code','Kòd atik'],['Tên hàng','Item name','Non atik'],['SL thiếu','Qty short','Kantite manke'],['Số trạm','Sites','Sit'],['Giá trị thiếu','Shortage value','Valè ki manke']),lc:[1,2],fs:'10pt',r:its2.map((x,i)=>[i+1,x.code,x.nm,dn2.format(x.thieu),dn0.format(x.n),fmU(x.vt)]),note:L3('Không có mã thiếu.','No shortage.','Pa gen mank.')};
 const sts=A.st.filter(s=>(!brOnly||s.b===brOnly)&&(s.vt||s.T.thieu+s.T.thua+s.V.thieu+s.V.thua)).sort((a,b)=>b.vt-a.vt||(b.T.thieu+b.V.thieu)-(a.T.thieu+a.V.thieu));
 const hs=H(STT,CN,['Trạm','Site','Sit'],['Tình trạng','Status','Eta'],['TB thiếu','Dev. short','Ap. manke'],['TB thừa','Dev. surplus','Ap. an plis'],['VT thiếu','Mat. short','Mat. manke'],['VT thừa','Mat. surplus','Mat. an plis'],['Giá trị thiếu','Shortage value','Valè ki manke'],['Người kiểm kê','Inventory staff','Moun ki fè envantè'],['Ngày','Date','Dat']);
 const srow=(s,i)=>[i+1,s.b,s.tram,s.done?L3('Hoàn thành','Done','Fini'):L3('Đang kiểm kê','In progress','An kou'),s.T.thieu||'',s.T.thua||'',s.V.thieu||'',s.V.thua||'',s.vt?fmU(s.vt):'',s.ppl.join(', '),kkD(s.last)];
 const nn=L3('Không có trạm sai lệch.','No site with discrepancies.','Pa gen sit ki gen diferans.');
 const tTop={u,h:hs,lc:[1,2,3,9],fs:'9.5pt',r:sts.slice(0,10).map(srow),note:nn},pSt={u,h:hs,lc:[1,2,3,9],fs:'9pt',r:sts.map(srow),note:nn};
 const pp=A.ppl.filter(p=>!brOnly||p.b.split(', ').includes(brOnly)).sort((a,b)=>b.st-a.st);
 const tP={h:H(STT,['Người kiểm kê','Inventory staff','Moun ki fè envantè'],CN,['Số trạm','Sites','Sit'],['Đã xong','Done','Fini'],['Số dòng','Lines','Liy'],['Dòng sai lệch','Discrepancy lines','Liy ak diferans'],['Lần cuối','Last','Dènye fwa']),lc:[1,2],fs:'10pt',r:pp.slice(0,brOnly?50:15).map((x,i)=>[i+1,x.p,x.b,dn0.format(x.st),dn0.format(x.done),dn0.format(x.rows),dn0.format(x.bad),kkD(x.last)]),note:L3('Chưa có.','None yet.','Poko genyen.')};
 const mis=A.mis.filter(({s})=>!brOnly||s.b===brOnly),no=L3('Không có.','None.','Pa genyen.');
 const pMis={h:H(STT,CN,['Trạm kiểm kê','Inventoried site','Sit envantè'],['Mã hàng','Item code','Kòd atik'],['Tên hàng','Item name','Non atik'],['Serial','Serial','Seri'],['Đang ở trạm','Now at site','Kounye a nan sit']),lc:[1,2,3,4,5,6],fs:'9pt',r:mis.map(({s,r},i)=>[i+1,s.b,s.site,r.code,r.nm,r.ser,r.at+(r.cab?' / '+r.cab:'')]),note:no};
 const ny=A.notyet.filter(s=>!brOnly||s.b===brOnly);
 const pNy={u,h:H(STT,CN,['Trạm','Site','Sit'],['Nhân viên giao khoán','Assigned staff','Anplwaye asiyen'],['Giá trị tài sản trạm','Site asset value','Valè byen sit la']),lc:[1,2,3],fs:'9.5pt',r:ny.slice(0,brOnly?3000:100).map((x,i)=>[i+1,x.b,x.s,x.staff,fmU(x.v)]),note:no};
 const det=kkPick(A,'A','sai',brOnly||'').sort((a,b)=>(b.r.vt+b.r.vx)-(a.r.vt+a.r.vx));
 const pDet={u,h:H(STT,['Trạm','Site','Sit'],['Kết quả','Result','Rezilta'],['Mã hàng','Item code','Kòd atik'],['Tên hàng','Item name','Non atik'],['Serial','Serial','Seri'],['SL hệ thống','System qty','Kantite sistèm'],['SL thực tế','Actual qty','Kantite reyèl'],['Giá trị chênh lệch','Value difference','Diferans valè']),lc:[1,2,3,4,5],fs:'8.5pt',r:det.map(({s,r},i)=>[i+1,s.tram,r.st==='thieu'?L3('Thiếu','Short','Manke'):L3('Thừa','Surplus','An plis'),r.code,r.nm,r.ser,dn2.format(r.q1),dn2.format(r.q2),r.vt?'-'+fmU(r.vt):r.vx?'+'+fmU(r.vx):'']),note:no};
 const PN=kkPlan(A,brOnly),fx=v=>v==null?'–':dn1.format(v);
 const tPl={h:H(CN,['Trạm còn lại','Remaining sites','Sit ki rete'],['Cần trạm/ngày','Sites needed/day','Sit pa jou'],['Nhóm hiện có','Current teams','Ekip kounye a'],['Năng suất trạm/nhóm/ngày','Sites/team/day','Sit/ekip/jou'],['Nhóm cần có','Teams required','Ekip ki nesesè'],['Cần bổ sung','Additional teams','Ekip pou ajoute'],['Nếu giữ nguyên nhân lực','With current staffing','Ak moun ki la yo'],['Ngày không đạt','Days off target','Jou ki pa rive'],['Mức xử lý','Escalation','Nivo tretman']),lc:[0,7,9],fs:'9.5pt',r:PN.rows.map(r=>[r.b,dn0.format(r.rem),fx(r.need),dn0.format(r.cur),fx(r.prod)+(r.own?'':' *'),r.req==null?'–':dn0.format(r.req),r.add==null?'–':r.add?'+'+dn0.format(r.add):L3('Đủ','Sufficient','Ase'),r.ok?L3('Kịp hạn','On time','A lè'):L3('Trễ hạn','Late','An reta')+(r.finish!=null?' (~'+dn0.format(r.finish)+L3(' ngày',' days',' jou')+')':''),r.miss>=14?'≥14':dn0.format(r.miss),KKLV()[r.lv]]),t:brOnly?null:[TM,dn0.format(PN.T.rem),fx(PN.T.need),dn0.format(PN.T.cur),fx(PN.net),dn0.format(PN.T.req),'+'+dn0.format(PN.T.add),'','','']};
 /* trạm bất khả kháng: giảm trừ khối lượng kiểm kê */
 const bkL=A.st.filter(s=>s.bkk&&(!brOnly||s.b===brOnly)).sort((a,b)=>a.b.localeCompare(b.b)||a.site.localeCompare(b.site)),BKB=B.filter(o=>o.bk),pr=(a,b)=>b?pc(a/b*100):'–';
 const tBk={h:H(STT,CN,['Tổng số trạm giao khoán','Total assigned sites','Total sit asiyen'],['Trạm bất khả kháng (giảm trừ)','Force-majeure sites (deducted)','Sit fòs majè (retire)'],['Khối lượng phải kiểm kê thực tế','Sites actually to inventory','Sit pou fè envantè vre'],['Đã kiểm kê thực tế','Actually inventoried','Envantè fèt vre'],['Tỷ lệ thực tế','Actual rate','To reyèl'],['Tỷ lệ sau giảm trừ','Rate after deduction','To apre retire']),lc:[1],
  r:BKB.map((o,i)=>[i+1,o.b,dn0.format(o.tot),dn0.format(o.bk),dn0.format(o.tot-o.bk),dn0.format(o.done-o.bk),pr(o.done-o.bk,o.tot-o.bk),pc(o.pct)]),
  t:brOnly||BKB.length<2?null:['',TM,dn0.format(T.tot),dn0.format(T.bk),dn0.format(T.tot-T.bk),dn0.format(T.done-T.bk),pr(T.done-T.bk,T.tot-T.bk),pc(T.pct)]};
 const pBk={h:H(STT,['Mã trạm','Site code','Kòd sit'],CN,['Lý do bất khả kháng','Force-majeure reason','Rezon fòs majè'],['Ngày ghi nhận','Recorded on','Dat anrejistre'],['Đã có dữ liệu kiểm kê','Inventory data','Done envantè']),lc:[1,2,3],r:bkL.map((s,i)=>[i+1,s.site,s.b,s.bkk.note,vnd(s.bkk.d),s.n?L3('Có ('+s.n+' dòng)','Yes ('+s.n+' lines)','Wi ('+s.n+' liy)'):L3('Không','No','Non')])};
 return{PN,tPl,tp,tD,tS,tT,tV,tGt,tI,tTop,tP,pSt,pMis,pNy,pDet,tBk,pBk,bkN:bkL.length,nyN:ny.length,misN:mis.length,detN:det.length,stN:sts.length}}
function kkHead(V,so,approve){const d=new Date();return`<table width="100%" style="border:none;border-collapse:collapse"><tr><td width="46%" align="center" valign="top" style="border:none;font-size:12.5pt;text-align:center"><b>${esc(V('dv'))}</b><br><b><u>${esc(V('ph'))}</u></b><br><span style="font-size:12.5pt">Số: ${esc(so)}</span></td>
 <td align="center" valign="top" style="border:none;font-size:12.5pt;text-align:center"><b>${L3('CỘNG HOÀ HAITI','REPUBLIC OF HAITI','REPIBLIK DAYITI')}</b><br><b><u>${L3('Tự do – Bình đẳng – Bác ái','Liberty – Equality – Fraternity','Libète – Egalite – Fratènite')}</u></b><br><i>${esc(V('dd'))}, ${L3(`ngày ${d.getDate()} tháng ${d.getMonth()+1} năm ${d.getFullYear()}`,d.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}),d.getDate()+' '+['janvye','fevriye','mas','avril','me','jen','jiyè','out','septanm','oktòb','novanm','desanm'][d.getMonth()]+' '+d.getFullYear())}</i></td></tr>
 ${approve?`<tr><td align="center" valign="top" style="border:none;text-align:center;font-size:13pt;padding-top:10px"><b>${L3('PHÊ DUYỆT','APPROVAL','APWOBASYON')}</b><br><span style="font-size:12pt">${L3('Ngày&nbsp;&nbsp;&nbsp;&nbsp; tháng&nbsp;&nbsp;&nbsp;&nbsp; năm '+d.getFullYear(),'Date: ……/……/'+d.getFullYear(),'Dat: ……/……/'+d.getFullYear())}</span><br><b>${esc(V('pd'))}</b><br><br><br></td><td style="border:none"></td></tr>`:''}</table>`}
const kkDocBase=()=>({dv:L3('CÔNG TY NATCOM S.A.','NATCOM S.A.','KONPAYI NATCOM S.A.'),ph:L3('PHÒNG QUẢN LÝ TÀI SẢN','ASSET MANAGEMENT DEPARTMENT','SÈVIS JESYON BYEN'),dd:'Port-au-Prince'});
/* giá trị ô chỉnh sửa: dv/ph/dd chung; còn lại theo báo cáo tổng (b='') hoặc từng chi nhánh */
const kkKey=(b,k)=>!b||['dv','ph','dd'].includes(k)?KKBK(k):KKBC(b,k);
const kkVal=(D0,b)=>k=>{const v=BCK[kkKey(b,k)];return v!=null&&v!==''?v:D0[k]};
/* bảng văn bản: tiêu đề "Bảng N.", độ rộng cột, ô số căn phải, dòng tổng in đậm */
const KKTH='#DEEAF6';
function kkT(t,o){o=o||{};if(!t)return'';const cap=o.cap?`<p align="center" style="margin:8px 0 2px;font-size:11.5pt;text-align:center"><b><i>${o.cap}${t.u?` (${L3('đơn vị','unit','inite')}: ${esc(t.u)})`:''}</i></b></p>`:'';
 if(t.note&&!t.r.length)return cap+`<p style="margin:2px 0 6px;font-size:11pt"><i>${esc(t.note)}</i></p>`;
 const L=new Set(t.lc||[]),W=o.w||[],NW=new Set(o.nw||[]),C0=t.h[0]&&/^(STT|No\.|Nº|TT)$/.test(t.h[0]),lim=o.lim,R=lim&&t.r.length>lim?t.r.slice(0,lim):t.r,fs=o.fs||t.fs||'10pt',BD='border:1px solid #000;';
 const al=j=>j===0&&C0?'center':L.has(j)?'left':'right',cv=c=>c&&typeof c==='object'?c.h:esc(c??'');
 const td=(c,j,b)=>`<td align="${al(j)}" valign="middle" style="${BD}text-align:${al(j)};padding:1px 4px${NW.has(j)?';white-space:nowrap':''}${b?';font-weight:bold':''}">${cv(c)}</td>`;
 const th=(x,w,extra='')=>`<th${w?` width="${w}%"`:''}${extra} style="${BD}background:${KKTH};padding:2px 3px;text-align:center;font-weight:bold">${esc(x)}</th>`;
 let hd;if(o.g){let ci=0;const top=o.g.map(g=>{const c=th(g[0],g[2]?W[ci]:0,`${g[1]>1?` colspan="${g[1]}"`:''}${g[2]?' rowspan="2"':''}`);ci+=g[1];return c}).join('');const off=o.g.filter(g=>g[2]).length;hd=`<tr>${top}</tr><tr>${o.h2.map((x,k)=>th(x,W[off+k])).join('')}</tr>`}
 else hd=`<tr>${t.h.map((x,k)=>th(x,W[k])).join('')}</tr>`;
 return`${cap}<table border="1" cellspacing="0" cellpadding="2" width="100%" style="border-collapse:collapse;font-size:${fs};margin:0 0 4px">${hd}${R.map(r=>r.grp?`<tr><td colspan="${t.h.length}" style="${BD}font-weight:bold;padding:1px 4px;background:#F2F2F2">${cv(r.grp)}</td></tr>`:'<tr>'+r.map((c,j)=>td(c,j)).join('')+'</tr>').join('')}${t.t?'<tr>'+t.t.map((c,j)=>td(c,j,1)).join('')+'</tr>':''}</table>${R.length<t.r.length?`<p style="margin:0 0 6px;font-size:10pt"><i>${L3(`… còn ${t.r.length-R.length} dòng, xem đầy đủ trong file tải về.`,`… ${t.r.length-R.length} more rows in the downloaded file.`,`… gen ${t.r.length-R.length} lòt liy nan fichye ki telechaje a.`)}</i></p>`:''}`}
const KKPB='<div class="bcpb"></div>';
function kkPL(V,word,full){let pn=0;const PL=[];return{PL,pl:(t,tb,lim,o)=>{pn++;PL.push(`${full?PB:KKPB}<p align="center" style="margin:0 0 2px;font-size:13pt"><b>${L3('PHỤ LỤC','APPENDIX','ANÈKS')} ${p2(pn)}</b></p><p align="center" style="margin:0 0 2px"><b>${t}</b></p><p align="center" style="margin:0 0 8px"><i>(${word} ${esc(V('so'))||'……'} ${L3('ngày','dated','dat')} ${vnd(ymd(new Date()))})</i></p>${kkT(tb,{...(o||{}),lim})}`);return L3('Phụ lục ','Appendix ','Anèks ')+p2(pn)}}}
const KKW={tp:[6,10,10,11,11,11,11,30],tGt:[6,14,20,20,20,20],tTop:[5,8,12,10,6,6,6,6,9,19,13],tI:[6,9,54,9,8,14],tP:[6,27,13,8,8,9,11,13],pMis:[5,8,10,8,39,18,12],pNy:[6,10,14,45,25],pDet:[5,11,7,8,33,14,7,7,8]};
/* bảng gộp: thiết bị + vật tư; kế hoạch đạt hạn; chế tài */
function kkTabs2(A,b){const Tb=kkTabs(A,b),f0=v=>dn0.format(v),f1=v=>dn1.format(v),pc=v=>f1(v)+'%',TM=L3('Toàn mạng','Whole network','Tout rezo a');
 const BA=Object.values(A.B).filter(o=>(o.done+o.doing)&&(!b||o.b===b)).sort((x,y)=>y.pct-x.pct),T=A.T;
 const g=o=>{const r=[];for(const k of['T','V']){const x=o[k],n=x.ok+x.thieu+x.thua,rt=kkRate(x);r.push(f0(n),f0(x.ok),f0(x.thieu),f0(x.thua),{x:rt,h:rt>=50?`<b>${pc(rt)}</b>`:pc(rt)})}return r};
 Tb.tKQ={h:['',''],lc:[1],r:BA.map((o,i)=>[i+1,o.b,...g(o)]),t:b?null:['',TM,...g(T)],note:L3('Chưa có dữ liệu.','No data yet.','Poko gen done.')};Tb.tKQ.h=new Array(12).fill('');Tb.tKQ.h[0]='STT';
 const P=Tb.PN,SP=A.SP;
 Tb.tPN={h:[L3('Chi nhánh','Branch','Branch'),L3('Đã xong / Tổng','Done / Total','Fini / Total'),L3('BQ hiện tại (trạm/ngày)','Current avg (sites/day)','Mwayèn kounye a (sit/jou)'),L3('Trạm còn lại','Remaining','Ki rete'),L3('Cần (trạm/ngày)','Needed (sites/day)','Bezwen (sit/jou)'),L3('Nhóm hiện có','Current teams','Ekip kounye a'),L3('Năng suất (trạm/nhóm/ngày)','Productivity (sites/team/day)','Pwodiktivite (sit/ekip/jou)'),L3('Nhóm cần có','Teams needed','Ekip ki nesesè'),L3('Bổ sung','Add','Ajoute'),L3('Đánh giá','Assessment','Evalyasyon')],lc:[0,9],
  r:P.rows.map(r=>[r.b,`${f0(r.done)}/${f0(r.tot)}`,SP[r.b]&&SP[r.b].avg?f1(SP[r.b].avg):'–',f0(r.rem),f1(r.need),f0(r.cur),f1(r.prod)+(r.own?'':'*'),r.req==null?'–':f0(r.req),{x:r.add,h:r.add?`<b>+${f0(r.add)}</b>`:L3('Đủ','OK','Ase')},{x:r.ok,h:r.ok?L3('Kịp hạn','On time','A lè'):`<b>${L3('Trễ hạn','Late','An reta')}</b>${r.finish!=null?L3(` (~${f0(r.finish)} ngày)`,` (~${f0(r.finish)} days)`,` (~${f0(r.finish)} jou)`):''}`}]),
  t:b?null:[TM,`${f0(T.done)}/${f0(T.tot)}`,A.days.length?f1(T.done/A.days.length):'–',f0(P.T.rem),f1(P.T.need),f0(P.T.cur),f1(P.net),f0(P.T.req),'+'+f0(P.T.add),'']};
 Tb.tES={h:[L3('Chi nhánh','Branch','Branch'),L3('Chỉ tiêu (trạm/ngày)','Daily target (sites)','Objektif (sit/jou)'),L3('Ngày liên tiếp không đạt','Consecutive days off target','Jou youn dèyè lòt ki pa rive'),L3('Mức xử lý','Escalation','Nivo tretman')],lc:[0,3],
  r:P.rows.filter(r=>r.rem).sort((x,y)=>y.lv-x.lv||y.miss-x.miss).map(r=>[r.b,f0(r.tg),r.miss>=14?'≥14':f0(r.miss),{x:r.lv,h:r.lv>=2?`<b>${KKLV()[r.lv]}</b>`:KKLV()[r.lv]}])};
 return Tb}
const kkKQo=()=>{const h=[L3('Đã kiểm','Checked','Verifye'),L3('Đạt','OK','OK'),L3('Thiếu','Short','Manke'),L3('Thừa','Surplus','An plis'),L3('Tỷ lệ sai','Error rate','To erè')];return{g:[['STT',1,1],[L3('Chi nhánh','Branch','Branch'),1,1],[L3('Thiết bị','Devices','Aparèy'),5],[L3('Vật tư','Materials','Materyèl'),5]],h2:[...h,...h],w:[6,10,8,7,7,7,9,8,8,8,7,9]}};
/* giải pháp và phân công thực hiện */
function kkSol(A){const P=kkPlan(A),T=A.T,f0=v=>dn0.format(v),f1=v=>dn1.format(v),dd=n=>{const d=new Date();d.setDate(d.getDate()+n);return vnd(ymd(d))},B=Object.values(A.B).filter(o=>o.tot);
 const add=P.rows.filter(r=>r.add),ns=P.rows.filter(r=>!r.cur&&r.rem),qb=[...new Set(B.filter(o=>(o.T.ok+o.T.thieu+o.T.thua>=20&&kkRate(o.T)>=50)||(o.V.ok+o.V.thieu+o.V.thua>=20&&kkRate(o.V)>=50)).map(o=>o.b))],bad=B.filter(o=>o.bad).map(o=>o.b),mis=[...new Set(A.mis.map(x=>x.s.b))];
 const QL=L3('Phòng QLTS','Asset Mgmt Dept.','Sèvis Jesyon Byen'),TT=L3('GĐ.TTKT','Tech. Center Dir.','Dir. Sant Teknik'),CN=L3('Các chi nhánh','Branches','Branch yo');
 const R=[],grp=t=>R.push({grp:{x:t,h:esc(t)}});let n=0;const it=(nd,ct,ph,th,kq)=>R.push([++n,{x:nd,h:kkMk(nd)},ct,ph,th,kq]);
 grp(L3('A. TIẾN ĐỘ KIỂM KÊ','A. INVENTORY PROGRESS','A. PWOGRÈ ENVANTÈ'));
 if(add.length)it(L3(`**Bổ sung ${f0(P.T.add)} nhóm kiểm kê:** ${add.map(r=>`${r.b} +${r.add}`).join(', ')}; giao danh sách trạm cố định theo tuyến, ưu tiên trạm giá trị lớn.`,`**Add ${f0(P.T.add)} inventory teams:** ${add.map(r=>`${r.b} +${r.add}`).join(', ')}; assign fixed site routes, high-value sites first.`,`**Ajoute ${f0(P.T.add)} ekip envantè:** ${add.map(r=>`${r.b} +${r.add}`).join(', ')}; bay chak ekip yon wout sit fiks, sit ki gen gwo valè an premye.`),add.map(r=>r.b).join(', '),`${QL}, ${TT}`,dd(2),L3(`Đủ ${f0(P.T.req)} nhóm; ≥ ${f1(P.T.need)} trạm/ngày`,`${f0(P.T.req)} teams; ≥ ${f1(P.T.need)} sites/day`,`${f0(P.T.req)} ekip; ≥ ${f1(P.T.need)} sit/jou`));
 if(ns.length)it(L3(`**Triển khai ngay** kiểm kê tại ${ns.map(r=>r.b).join(', ')} (chưa có nhóm nào kiểm kê).`,`**Start immediately** at ${ns.map(r=>r.b).join(', ')} (no team yet).`,`**Kòmanse touswit** nan ${ns.map(r=>r.b).join(', ')} (poko gen ekip).`),ns.map(r=>r.b).join(', '),QL,dd(1),L3('Có kết quả kiểm kê hằng ngày','Daily inventory results','Rezilta envantè chak jou'));
 it(L3(`**Theo dõi tiến độ hằng ngày** trên tool, áp dụng chế tài tiến độ (Mục I.4); gửi báo cáo nhanh cho GĐ.TTKT mỗi sáng và giao ban trực tuyến với các chi nhánh.`,`**Track progress daily** in the tool and apply the enforcement rules (Section I.4); send a brief report to the Technical Center Director every morning and hold online check-ins with branches.`,`**Swiv pwogrè a chak jou** nan zouti a epi aplike kontwòl pwogrè (Seksyon I.4); voye yon rapò kout bay Direktè Sant Teknik chak maten epi fè reyinyon sou entènèt ak branch yo.`),QL,`${TT}, ${CN}`,L3(`Hằng ngày đến ${vnd(P.dl)}`,`Daily until ${vnd(P.dl)}`,`Chak jou jiska ${vnd(P.dl)}`),L3('Báo cáo tiến độ hằng ngày','Daily progress report','Rapò pwogrè chak jou'));
 grp(L3('B. CHẤT LƯỢNG KIỂM KÊ VÀ XỬ LÝ CHÊNH LỆCH','B. QUALITY AND HANDLING OF DIFFERENCES','B. KALITE AK TRETMAN DIFERANS'));
 if(qb.length)it(L3(`**Kiểm tra lại kết quả** tại ${qb.join(', ')} (tỷ lệ sai từ 50%): xác nhận serial và số lượng thực tế trước khi lập hồ sơ thiếu.`,`**Re-check results** at ${qb.join(', ')} (error rate 50%+): confirm actual serials and quantities before recording shortages.`,`**Verifye rezilta yo ankò** nan ${qb.join(', ')} (to erè 50%+): konfime seri ak kantite reyèl anvan anrejistre mank.`),qb.join(', '),QL,dd(5),L3('Kết quả được xác nhận lại','Results re-confirmed','Rezilta konfime ankò'));
 if(bad.length)it(L3(`**Giải trình chênh lệch:** từng trường hợp thiếu${A.hasPrice?` (${fmU(T.vt)} ${uName()})`:''}, thừa; xác định trách nhiệm cá nhân theo người giao khoán trạm.`,`**Explain differences:** each shortage${A.hasPrice?` (${fmU(T.vt)} ${uName()})`:''} and surplus; identify personal responsibility by site assignee.`,`**Esplike diferans yo:** chak mank${A.hasPrice?` (${fmU(T.vt)} ${uName()})`:''} ak sa ki an plis; idantifye responsablite moun ki asiyen nan sit la.`),bad.join(', '),QL,dd(7),L3('100% dòng sai lệch có giải trình','100% of discrepancy lines explained','100% liy diferans yo esplike'));
 if(A.mis.length)it(L3(`**Điều chuyển trên hệ thống** ${f0(A.mis.length)} thiết bị đang nằm ở trạm khác (Phụ lục 02).`,`**Transfer in the system** the ${f0(A.mis.length)} devices located at another site (Appendix 02).`,`**Fè transfè nan sistèm nan** pou ${f0(A.mis.length)} aparèy ki nan yon lòt sit (Anèks 02).`),mis.join(', '),QL,dd(5),L3('Sổ sách khớp thực tế','Records match reality','Dosye koresponn ak reyalite'));
 if(T.dd&&T.dd<T.done)it(L3(`**Bấm Hoàn thành** trên tool ngay khi kiểm xong trạm (${f0(T.done-T.dd)} trạm đủ dữ liệu chưa bấm).`,`**Press Complete** in the tool as soon as a site is done (${f0(T.done-T.dd)} complete sites not yet marked).`,`**Peze Fini** nan zouti a touswit apre chak sit (${f0(T.done-T.dd)} sit ki konplè poko make).`),L3('Người kiểm kê','Inventory staff','Moun envantè'),CN,L3('Ngay','Immediately','Touswit'),L3('Số trạm hoàn thành khớp dữ liệu','Completed count matches data','Kantite sit fini koresponn ak done'));
 return{h:[L3('TT','No.','Nº'),L3('Nội dung','Task','Travay'),L3('Chủ trì','Lead','Responsab'),L3('Phối hợp','Support','Sipò'),L3('Thời hạn','Deadline','Dat limit'),L3('Kết quả cần đạt','Expected result','Rezilta atann')],lc:[1,2,3,4,5],r:R}}
function kkRepHtml(A,full,mode){const D0={...kkDocBase(),...kkDefs(A)},V=kkVal(D0,''),Tb=kkTabs2(A),lim=full?0:40,H=(id,t)=>`<p id="bcs-${id}" style="margin:10px 0 3px;font-size:13pt"><b>${t}</b></p>`;
 let n=0,bn=0;const sec=(t,body)=>{n++;return`<p style="margin:6px 0 2px;text-indent:1cm"><b>${n}. ${t}</b></p>${body}`},cap=t=>L3('Bảng','Table','Tablo')+` ${++bn}. ${t}`,rs=()=>{n=0};
 const{PL,pl}=kkPL(V,L3('Kèm theo Báo cáo số','Attached to Report No.','Ann atachman Rapò nimewo'),full);
 const ref=x=>`<p style="margin:0 0 4px;font-size:11pt;text-indent:1cm"><i>${x}</i></p>`,P=t=>bcP(kkMk(t)),B=t=>bcP('- '+kkMk(t));
 const p1=pl(L3('DANH SÁCH TRẠM CÓ SAI LỆCH KIỂM KÊ','SITES WITH INVENTORY DISCREPANCIES','SIT KI GEN DIFERANS ENVANTÈ'),Tb.pSt,lim,{w:KKW.tTop,nw:[10]}),p2_=pl(L3('THIẾT BỊ ĐANG NẰM Ở TRẠM KHÁC SO VỚI HỆ THỐNG','DEVICES LOCATED AT ANOTHER SITE THAN IN THE SYSTEM','APARÈY KI NAN YON LÒT SIT PASE SISTÈM NAN'),Tb.pMis,lim,{w:KKW.pMis}),p3=pl(L3('100 TRẠM CHƯA KIỂM KÊ CÓ GIÁ TRỊ TÀI SẢN LỚN NHẤT','100 NOT-YET-INVENTORIED SITES WITH THE HIGHEST ASSET VALUE','100 SIT KI POKO FÈ ENVANTÈ KI GEN PLIS VALÈ'),Tb.pNy,lim,{w:KKW.pNy}),p4=Tb.bkN?pl(L3('DANH SÁCH TRẠM BẤT KHẢ KHÁNG ĐƯỢC GIẢM TRỪ KIỂM KÊ','FORCE-MAJEURE SITES DEDUCTED FROM THE INVENTORY','LIS SIT FÒS MAJÈ KI RETIRE NAN ENVANTÈ'),Tb.pBk,0,{w:[6,12,10,50,12,10]}):'';
 if(mode==='pl')return docTr(PL.join('').replace(PB,''));
 const all=A.st.map(s=>s.last).filter(Boolean).sort(),ut=new Date(KKX.K.t),u=uName(),dw=Math.max(8,Math.floor(70/Math.max(1,Tb.tD.h.length-1)));
 const knL=bcLines(V('kn')).map(x=>`<p style="margin:3px 0;text-align:justify;text-indent:${/^[a-zđ]\)/i.test(x)?'1.5cm':'1cm'}">${kkMk(x)}</p>`).join('');
 return docTr(`${kkHead(V,V('so'),true)}<p align="center" style="margin:12px 0 0;font-size:14pt"><b>${L3('BÁO CÁO','REPORT','RAPÒ')}</b></p><p align="center" style="margin:2px 0 8px;font-size:13pt"><b>${esc(V('ty'))}</b></p><p align="center" style="margin:0 0 8px">${L3('Kính gửi:','To:','Pou:')} ${esc(V('kg'))}.</p>
 ${bcLines(V('cc')).map(x=>P(x)).join('')}${P(L3(`Căn cứ dữ liệu kiểm kê thực tế trên tool kiểm kê trạm từ ngày ${kkD(all[0])} đến ngày ${kkD(all[all.length-1])} (cập nhật lúc ${ut.toLocaleString('vi-VN')}),`,`Based on actual inventory data in the site inventory tool from ${kkD(all[0])} to ${kkD(all[all.length-1])} (updated ${ut.toLocaleString('en-US')}),`,`Dapre done envantè reyèl nan zouti envantè sit la soti ${kkD(all[0])} rive ${kkD(all[all.length-1])} (mete ajou ${ut.toLocaleString('fr-FR')}),`))}
 ${P(L3('Phòng Quản lý tài sản kính báo cáo Ban Tổng Giám đốc kết quả kiểm kê vật tư, thiết bị tại trạm, cụ thể như sau:','The Asset Management Department respectfully reports the site materials and equipment inventory results as follows:','Sèvis Jesyon Byen fè rapò sou rezilta envantè materyèl ak ekipman sou sit yo konsa:'))}
 ${H('i',L3('I. TIẾN ĐỘ KIỂM KÊ','I. INVENTORY PROGRESS','I. PWOGRÈ ENVANTÈ'))}
 ${sec(L3('Tiến độ theo chi nhánh','Progress by branch','Pwogrè pa branch'),kkT(Tb.tp,{cap:cap(L3('Tiến độ kiểm kê theo chi nhánh','Inventory progress by branch','Pwogrè envantè pa branch')),w:KKW.tp,lc:[1]}))}
 ${Tb.bkN?sec(L3('Trạm bất khả kháng được giảm trừ kiểm kê','Force-majeure sites deducted from the inventory','Sit fòs majè ki retire nan envantè'),P(kkBkTxt(Tb,p4))+kkT(Tb.tBk,{cap:cap(L3('Giảm trừ khối lượng kiểm kê do bất khả kháng','Inventory workload deducted for force majeure','Travay envantè retire pou fòs majè')),w:[6,10,14,16,16,14,12,12]})):''}
 ${sec(L3('Tiến độ theo ngày','Progress by day','Pwogrè pa jou'),kkT(Tb.tD,{cap:cap(L3('Số trạm hoàn thành theo ngày (15 ngày gần nhất)','Sites completed per day (last 15 days)','Sit fini chak jou (15 dènye jou)')),w:[18,...new Array(Tb.tD.h.length-1).fill(dw)],nw:[0]}))}
 ${sec(L3(`Khả năng hoàn thành trước hạn ${vnd(Tb.PN.dl)}`,`Ability to finish by ${vnd(Tb.PN.dl)}`,`Kapasite pou fini anvan ${vnd(Tb.PN.dl)}`),kkPlanLines(Tb.PN).map(B).join('')+kkT(Tb.tPN,{cap:cap(L3('Nhân lực cần có để hoàn thành đúng hạn','Staffing needed to finish on time','Moun ki nesesè pou fini a lè')),w:[10,11,9,8,9,8,10,8,7,20],nw:[1]})+ref(L3('Nhóm = một người kiểm kê có tên trên tool; năng suất = số trạm đã xong ÷ số ngày-người đã kiểm kê; (*) chi nhánh chưa đủ dữ liệu, lấy bình quân toàn mạng.','Team = one inventory staff named in the tool; productivity = sites done ÷ person-days worked; (*) not enough branch data, network average used.','Ekip = yon moun envantè ki gen non nan zouti a; pwodiktivite = sit fini ÷ jou-moun travay; (*) pa ase done, nou pran mwayèn rezo a.')))}
 ${sec(L3('Chế tài tiến độ','Progress enforcement','Kontwòl pwogrè'),B(kkEsc())+(kkEscNow(Tb.PN)?B(kkEscNow(Tb.PN)):'')+kkT(Tb.tES,{cap:cap(L3('Theo dõi chế tài tiến độ theo chi nhánh','Enforcement status by branch','Eta kontwòl pa branch')),w:[14,16,20,50]}))}
 ${H('ii',L3('II. KẾT QUẢ KIỂM KÊ','II. INVENTORY RESULTS','II. REZILTA ENVANTÈ'))}${(rs(),'')}
 ${sec(L3('Kết quả kiểm kê thiết bị và vật tư','Device and material results','Rezilta aparèy ak materyèl'),kkT(Tb.tKQ,{cap:cap(L3('Kết quả kiểm kê thiết bị, vật tư theo chi nhánh','Device and material results by branch','Rezilta aparèy ak materyèl pa branch')),...kkKQo()}))}
 ${A.hasPrice?sec(L3('Giá trị chênh lệch','Value difference','Diferans valè'),kkT(Tb.tGt,{cap:cap(L3('Giá trị chênh lệch theo chi nhánh','Value difference by branch','Diferans valè pa branch')),w:KKW.tGt})):''}
 ${sec(L3('Trạm sai lệch lớn nhất','Sites with the largest discrepancies','Sit ki gen plis diferans'),kkT(Tb.tTop,{cap:cap(L3('10 trạm có giá trị thiếu lớn nhất','Top 10 sites by shortage value','10 sit ki manke plis valè')),w:KKW.tTop,nw:[10],fs:'9.5pt'})+ref(L3(`Danh sách đầy đủ ${Tb.stN} trạm tại `,`Full list of ${Tb.stN} sites in `,`Lis konplè ${Tb.stN} sit nan `)+p1+'.'))}
 ${sec(L3('Mã hàng thiếu lớn nhất','Top shortage items','Atik ki manke plis'),kkT(Tb.tI,{cap:cap(L3('10 mã hàng thiếu giá trị lớn nhất','Top 10 shortage items by value','10 atik ki manke ak plis valè')),w:KKW.tI}))}
 ${sec(L3('Thiết bị nằm sai trạm','Devices at the wrong site','Aparèy nan move sit'),P(L3(`Có **${dn0.format(Tb.misN)} thiết bị** được người kiểm kê ghi nhận đang ở trạm khác so với hệ thống; chi tiết tại `,`**${dn0.format(Tb.misN)} devices** were recorded at another site than in the system; details in `,`**${dn0.format(Tb.misN)} aparèy** yo anrejistre nan yon lòt sit pase sistèm nan; detay nan `)+p2_+'.'))}
 ${sec(L3('Người kiểm kê','Inventory staff','Moun ki fè envantè'),kkT(Tb.tP,{cap:cap(L3('Kết quả theo người kiểm kê','Results by inventory staff','Rezilta pa moun envantè')),w:KKW.tP,nw:[7]}))}
 ${sec(L3('Trạm chưa kiểm kê','Sites not yet inventoried','Sit ki poko fè envantè'),P(L3(`Còn **${dn0.format(Tb.nyN)} trạm** giao khoán chưa có dữ liệu kiểm kê; 100 trạm có giá trị tài sản lớn nhất cần ưu tiên tại `,`**${dn0.format(Tb.nyN)} assigned sites** have no inventory data yet; the 100 highest-value sites to prioritise are in `,`**${dn0.format(Tb.nyN)} sit asiyen** poko gen done envantè; 100 sit ki gen plis valè pou bay priyorite yo nan `)+p3+'.'))}
 ${H('iii',L3('III. ĐÁNH GIÁ','III. ASSESSMENT','III. EVALYASYON'))}${bcLines(V('ev')).map(B).join('')}
 ${H('iv',L3('IV. GIẢI PHÁP VÀ PHÂN CÔNG THỰC HIỆN','IV. SOLUTIONS AND RESPONSIBILITIES','IV. SOLISYON AK REPATISYON TRAVAY'))}${kkT(kkSol(A),{w:[5,38,15,13,13,16],nw:[4],fs:'10pt'})}
 ${H('v',L3('V. KIẾN NGHỊ, ĐỀ XUẤT','V. RECOMMENDATIONS','V. REKÒMANDASYON'))}${P(L3('Phòng Quản lý tài sản kính trình Ban Tổng Giám đốc:','The Asset Management Department respectfully requests the Board of Management to:','Sèvis Jesyon Byen mande Direksyon Jeneral la:'))}${knL}
 ${P(L3('Trên cơ sở kết quả kiểm kê và các giải pháp nêu trên, Phòng Quản lý tài sản kính trình Ban Tổng Giám đốc xem xét, phê duyệt./.','On the basis of the inventory results and solutions above, the Asset Management Department respectfully submits this report to the Board of Management for review and approval.','Sou baz rezilta envantè ak solisyon ki anwo yo, Sèvis Jesyon Byen soumèt rapò sa a bay Direksyon Jeneral la pou egzamine epi apwouve.'))}${bcSign(V('ky'),V('nn'))}${mode==='bc'?'':`<div id="bcs-pl">${PL.join('')}</div>`}`)}
/* đoạn văn trạm bất khả kháng */
function kkBkTxt(Tb,ref){const f0=v=>dn0.format(v),L=Tb.pBk.r,R0=[...new Set(L.map(r=>r[3]).filter(Boolean))].slice(0,3).join('; ');
 return L3(`Có **${f0(Tb.bkN)} trạm** không thể ra vào để kiểm kê do bất khả kháng${R0?` (${R0})`:''}. Các trạm này được **giảm trừ khối lượng kiểm kê**, ghi nhận là đã kiểm kê với ghi chú "Bất khả kháng", và sẽ kiểm kê bổ sung khi điều kiện cho phép; danh sách chi tiết tại `,`**${f0(Tb.bkN)} site${Tb.bkN>1?'s':''}** could not be accessed for inventory due to force majeure${R0?` (${R0})`:''}. They are **deducted from the inventory workload**, recorded as inventoried with the note "Force majeure", and will be inventoried later when conditions allow; full list in `,`**${f0(Tb.bkN)} sit** pa t ka antre pou fè envantè akoz fòs majè${R0?` (${R0})`:''}. Yo **retire nan kantite travay envantè a**, yo anrejistre kòm envantè fèt ak nòt "Fòs majè", epi y ap fè envantè yo pita lè kondisyon pèmèt; lis konplè nan `)+ref+'.'}
/* thông báo từng chi nhánh */
function kkCnDefs(A,b){fmtDoc();const o=A.B[b],sp=A.SP[b],B=Object.values(A.B).filter(x=>x.tot).sort((p,q)=>q.pct-p.pct),rk=B.findIndex(x=>x.b===b)+1,u=uName(),f0=v=>dn0.format(v),f1=v=>dn1.format(v),han=(()=>{const d=new Date();d.setDate(d.getDate()+14);return vnd(ymd(d))})();
 const bk=o.bk||0;const ev=[...(bk?[L3(`**Bất khả kháng:** ${f0(bk)} trạm không ra vào được đã được giảm trừ khối lượng kiểm kê (tính là đã kiểm kê); tiến độ thực tế không tính các trạm này là **${f0(o.done-bk)}/${f0(o.tot-bk)} trạm**.`,`**Force majeure:** ${f0(bk)} inaccessible sites were deducted from the inventory workload (counted as done); actual progress excluding them is **${f0(o.done-bk)}/${f0(o.tot-bk)} sites**.`,`**Fòs majè:** ${f0(bk)} sit ki pa t ka antre retire nan travay envantè a (konte kòm fini); pwogrè reyèl san yo se **${f0(o.done-bk)}/${f0(o.tot-bk)} sit**.`)]:[]),L3(`**Tiến độ:** đã kiểm kê xong **${f0(o.done)}/${f0(o.tot)} trạm (${f1(o.pct)}%)**, xếp thứ ${rk}/${B.length} chi nhánh; ${f0(o.doing)} trạm đang kiểm kê, **${f0(o.none)} trạm chưa kiểm kê**.`,`**Progress:** **${f0(o.done)}/${f0(o.tot)} sites (${f1(o.pct)}%)** done, ranked ${rk}/${B.length}; ${f0(o.doing)} in progress, **${f0(o.none)} not started**.`,`**Pwogrè:** **${f0(o.done)}/${f0(o.tot)} sit (${f1(o.pct)}%)** fini, plas ${rk}/${B.length}; ${f0(o.doing)} an kou, **${f0(o.none)} poko kòmanse**.`),
  sp&&sp.avg?L3(`**Tốc độ:** bình quân ${f1(sp.avg)} trạm/ngày; nếu giữ tốc độ này cần thêm khoảng ${f0(sp.est)} ngày để hoàn thành.`,`**Pace:** ${f1(sp.avg)} sites/day on average; at this pace about ${f0(sp.est)} more days are needed.`,`**Vitès:** mwayèn ${f1(sp.avg)} sit/jou; ak vitès sa a fò gen anviwon ${f0(sp.est)} jou ankò.`):L3('**Tốc độ:** chi nhánh chưa có trạm nào hoàn thành kiểm kê.','**Pace:** the branch has not completed any site yet.','**Vitès:** branch lan poko fini okenn sit.'),
  o.T.ok+o.T.thieu+o.T.thua?L3(`**Chất lượng:** thiết bị sai lệch **${f0(o.T.thieu+o.T.thua)} (${f1(kkRate(o.T))}%)**, vật tư sai lệch **${f0(o.V.thieu+o.V.thua)} (${f1(kkRate(o.V))}%)**${A.hasPrice?`, giá trị thiếu **${fmU(o.vt)} ${u}**`:''}${kkRate(o.T)>=50&&o.T.ok+o.T.thieu+o.T.thua>=20?'; tỷ lệ sai thiết bị bất thường, cần rà soát lại cách ghi nhận và serial thực tế':''}.`,`**Quality:** device discrepancies **${f0(o.T.thieu+o.T.thua)} (${f1(kkRate(o.T))}%)**, material discrepancies **${f0(o.V.thieu+o.V.thua)} (${f1(kkRate(o.V))}%)**${A.hasPrice?`, shortage value **${fmU(o.vt)} ${u}**`:''}${kkRate(o.T)>=50&&o.T.ok+o.T.thieu+o.T.thua>=20?'; abnormal device error rate, recording and serials must be re-checked':''}.`,`**Kalite:** diferans aparèy **${f0(o.T.thieu+o.T.thua)} (${f1(kkRate(o.T))}%)**, diferans materyèl **${f0(o.V.thieu+o.V.thua)} (${f1(kkRate(o.V))}%)**${A.hasPrice?`, valè ki manke **${fmU(o.vt)} ${u}**`:''}${kkRate(o.T)>=50&&o.T.ok+o.T.thieu+o.T.thua>=20?'; to erè aparèy la anòmal, fò verifye anrejistreman ak seri yo':''}.`):''].filter(Boolean);
 const PLX=kkPlan(A,b),pr=PLX.rows[0];const yc=[pr&&pr.add?L3(`**Bổ sung ngay ${f0(pr.add)} nhóm kiểm kê** (nâng lên ${f0(pr.req)} nhóm), đạt tối thiểu **${f1(pr.need)} trạm/ngày** để hoàn thành trước ${vnd(PLX.dl)}; gửi danh sách nhóm và phân tuyến về Phòng QLTS trong 2 ngày.`,`**Add ${f0(pr.add)} inventory teams now** (up to ${f0(pr.req)}), reaching at least **${f1(pr.need)} sites/day** to finish by ${vnd(PLX.dl)}; send the team list and routes to the Asset Management Department within 2 days.`,`**Ajoute touswit ${f0(pr.add)} ekip envantè** (rive ${f0(pr.req)}), pou fè omwen **${f1(pr.need)} sit/jou** epi fini anvan ${vnd(PLX.dl)}; voye lis ekip yo ak wout yo bay Sèvis Jesyon Byen nan 2 jou.`):'',L3(`**Hoàn thành kiểm kê ${f0(o.none+o.doing)} trạm còn lại** trước ${vnd(PLX.dl)}, ưu tiên các trạm có giá trị tài sản lớn (Phụ lục 03).`,`**Complete the remaining ${f0(o.none+o.doing)} sites** before ${vnd(PLX.dl)}, prioritising high-value sites (Appendix 03).`,`**Fini ${f0(o.none+o.doing)} sit ki rete yo** anvan ${vnd(PLX.dl)}, bay priyorite sit ki gen gwo valè (Anèks 03).`),
  L3('**Giải trình chênh lệch:** rà soát từng dòng thiếu, thừa tại Phụ lục 01; gửi biên bản xác minh kèm hình ảnh.','**Explain differences:** review each shortage and surplus line in Appendix 01; send verification records with photos.','**Esplike diferans yo:** revize chak liy mank ak an plis nan Anèks 01; voye pwosè-vèbal verifikasyon ak foto.'),
  L3('**Điều chuyển trên hệ thống** các thiết bị đang nằm ở trạm khác (Phụ lục 02).','**Transfer in the system** the devices located at another site (Appendix 02).','**Fè transfè nan sistèm nan** pou aparèy ki nan yon lòt sit (Anèks 02).'),
  kkEsc(),L3('**Bấm Hoàn thành** trên tool kiểm kê ngay sau khi kiểm xong mỗi trạm.','**Press Complete** in the inventory tool as soon as each site is done.','**Peze Fini** nan zouti envantè a touswit apre chak sit.')];
 return{so:'',cc:KKCC(),ty:L3(`V/v kết quả kiểm kê tài sản trạm và yêu cầu thực hiện – Chi nhánh ${b}`,`Re: site inventory results and required actions – Branch ${b}`,`Konsènan: rezilta envantè sit ak aksyon pou fè – Branch ${b}`),kg:L3(`Giám đốc Chi nhánh ${b}`,`Director, Branch ${b}`,`Direktè Branch ${b}`),ev:ev.join('\n'),yc:yc.filter(Boolean).join('\n'),th:L3(`Chi nhánh gửi kết quả và giải trình về Phòng QLTS trước ngày **${han}**.`,`The branch sends results and explanations to the Asset Management Department before **${han}**.`,`Branch lan voye rezilta ak eksplikasyon bay Sèvis Jesyon Byen anvan **${han}**.`),ky:L3('PHÒNG QLTS','ASSET MGMT DEPT.','SÈVIS JESYON BYEN'),nn:L3(`- Như trên;\n- Ban Giám đốc (b/c);\n- Lưu: QLTS.`,`- As above;\n- Management (for info);\n- File: Asset Mgmt.`,`- Jan sa ye anwo a;\n- Direksyon (pou enfòmasyon);\n- Achiv: Jesyon Byen.`)}}
function kkCnHtml(A,b,full,mode){const D0={...kkDocBase(),...kkCnDefs(A,b)},V=kkVal(D0,b),Tb=kkTabs2(A,b),lim=full?0:40,H=(id,t)=>`<p id="bcs-${id}" style="margin:10px 0 3px;font-size:13pt"><b>${t}</b></p>`;
 let n=0,bn=0;const sec=(t,body)=>{n++;return`<p style="margin:6px 0 2px;text-indent:1cm"><b>${n}. ${t}</b></p>${body}`},cap=t=>L3('Bảng','Table','Tablo')+` ${++bn}. ${t}`;
 const{PL,pl}=kkPL(V,L3('Kèm theo Thông báo số','Attached to Notice No.','Ann atachman Avi nimewo'),full);
 const p1=pl(L3(`CHI TIẾT CÁC DÒNG THIẾU, THỪA – CHI NHÁNH ${b}`,`SHORTAGE AND SURPLUS LINES – BRANCH ${b}`,`LIY MANK AK AN PLIS – BRANCH ${b}`),Tb.pDet,lim,{w:KKW.pDet,fs:'9pt'}),p2x=pl(L3(`THIẾT BỊ NẰM Ở TRẠM KHÁC – CHI NHÁNH ${b}`,`DEVICES AT ANOTHER SITE – BRANCH ${b}`,`APARÈY NAN YON LÒT SIT – BRANCH ${b}`),Tb.pMis,lim,{w:KKW.pMis}),p3=pl(L3(`TRẠM CHƯA KIỂM KÊ – CHI NHÁNH ${b}`,`SITES NOT YET INVENTORIED – BRANCH ${b}`,`SIT KI POKO FÈ ENVANTÈ – BRANCH ${b}`),Tb.pNy,lim,{w:KKW.pNy}),p4=Tb.bkN?pl(L3(`TRẠM BẤT KHẢ KHÁNG ĐƯỢC GIẢM TRỪ – CHI NHÁNH ${b}`,`FORCE-MAJEURE SITES DEDUCTED – BRANCH ${b}`,`SIT FÒS MAJÈ KI RETIRE – BRANCH ${b}`),Tb.pBk,0,{w:[6,12,10,50,12,10]}):'';
 if(mode==='pl')return docTr(PL.join('').replace(PB,''));
 const P=t=>bcP(kkMk(t)),B=t=>bcP('- '+kkMk(t)),ref=x=>`<p style="margin:0 0 4px;font-size:11pt;text-indent:1cm"><i>${x}</i></p>`,ut=new Date(KKX.K.t),dw=Math.max(10,Math.floor(70/Math.max(1,Tb.tD.h.length-1)));
 return docTr(`${kkHead(V,V('so'))}<p align="center" style="margin:12px 0 0;font-size:14pt"><b>${L3('THÔNG BÁO','NOTICE','AVI')}</b></p><p align="center" style="margin:2px 0 8px;font-size:13pt"><b>${esc(V('ty'))}</b></p><p align="center" style="margin:0 0 8px">${L3('Kính gửi:','To:','Pou:')} ${esc(V('kg'))}.</p>
 ${bcLines(V('cc')).map(x=>P(x)).join('')}${P(L3(`Căn cứ dữ liệu tool kiểm kê trạm cập nhật lúc ${ut.toLocaleString('vi-VN')}, Phòng Quản lý tài sản thông báo kết quả kiểm kê của Chi nhánh ${b} như sau:`,`Based on the site inventory tool data updated ${ut.toLocaleString('en-US')}, the Asset Management Department notifies Branch ${b} of its inventory results:`,`Dapre done zouti envantè sit la mete ajou ${ut.toLocaleString('fr-FR')}, Sèvis Jesyon Byen avize Branch ${b} rezilta envantè li:`))}
 ${H('i',L3('I. KẾT QUẢ KIỂM KÊ','I. INVENTORY RESULTS','I. REZILTA ENVANTÈ'))}
 ${sec(L3('Tiến độ và khả năng đạt hạn','Progress and ability to meet the deadline','Pwogrè ak kapasite pou rive a lè'),kkT(Tb.tp,{cap:cap(L3('Tiến độ kiểm kê','Inventory progress','Pwogrè envantè')),w:KKW.tp})+kkPlanLines(Tb.PN,b).map(B).join('')+kkT(Tb.tPN,{cap:cap(L3('Nhân lực cần có để hoàn thành đúng hạn','Staffing needed to finish on time','Moun ki nesesè pou fini a lè')),w:[10,11,9,8,9,8,10,8,7,20],nw:[1]})+kkT(Tb.tES,{cap:cap(L3('Theo dõi chế tài tiến độ','Enforcement status','Eta kontwòl')),w:[14,16,20,50]}))}
 ${Tb.bkN?sec(L3('Trạm bất khả kháng được giảm trừ kiểm kê','Force-majeure sites deducted from the inventory','Sit fòs majè ki retire nan envantè'),P(kkBkTxt(Tb,p4))+kkT(Tb.tBk,{cap:cap(L3('Giảm trừ khối lượng kiểm kê do bất khả kháng','Inventory workload deducted for force majeure','Travay envantè retire pou fòs majè')),w:[6,10,14,16,16,14,12,12]})):''}
 ${sec(L3('Số trạm hoàn thành theo ngày','Sites completed per day','Sit fini chak jou'),kkT(Tb.tD,{cap:cap(L3('Số trạm hoàn thành theo ngày','Sites completed per day','Sit fini chak jou')),w:[30,35,35],nw:[0]}))}
 ${sec(L3('Kết quả thiết bị và vật tư','Device and material results','Rezilta aparèy ak materyèl'),kkT(Tb.tKQ,{cap:cap(L3('Kết quả kiểm kê thiết bị, vật tư','Device and material results','Rezilta aparèy ak materyèl')),...kkKQo()})+(A.hasPrice?kkT(Tb.tGt,{cap:cap(L3('Giá trị chênh lệch','Value difference','Diferans valè')),w:KKW.tGt}):''))}
 ${sec(L3('Trạm sai lệch lớn nhất','Sites with the largest discrepancies','Sit ki gen plis diferans'),kkT(Tb.tTop,{cap:cap(L3('10 trạm có giá trị thiếu lớn nhất','Top 10 sites by shortage value','10 sit ki manke plis valè')),w:KKW.tTop,nw:[10],fs:'9.5pt'})+ref(L3(`Chi tiết ${dn0.format(Tb.detN)} dòng thiếu, thừa tại `,`Details of ${dn0.format(Tb.detN)} shortage/surplus lines in `,`Detay ${dn0.format(Tb.detN)} liy mank/an plis nan `)+p1+'.'))}
 ${sec(L3('Mã hàng thiếu lớn nhất','Top shortage items','Atik ki manke plis'),kkT(Tb.tI,{cap:cap(L3('Mã hàng thiếu giá trị lớn nhất','Top shortage items by value','Atik ki manke ak plis valè')),w:KKW.tI}))}
 ${sec(L3('Thiết bị nằm sai trạm','Devices at the wrong site','Aparèy nan move sit'),P(L3(`**${dn0.format(Tb.misN)} thiết bị**, chi tiết tại `,`**${dn0.format(Tb.misN)} devices**, details in `,`**${dn0.format(Tb.misN)} aparèy**, detay nan `)+p2x+'.'))}
 ${sec(L3('Người kiểm kê','Inventory staff','Moun ki fè envantè'),kkT(Tb.tP,{cap:cap(L3('Kết quả theo người kiểm kê','Results by inventory staff','Rezilta pa moun envantè')),w:KKW.tP,nw:[7]}))}
 ${sec(L3('Trạm chưa kiểm kê','Sites not yet inventoried','Sit ki poko fè envantè'),P(L3(`**${dn0.format(Tb.nyN)} trạm**, xếp theo giá trị tài sản tại `,`**${dn0.format(Tb.nyN)} sites**, sorted by asset value, in `,`**${dn0.format(Tb.nyN)} sit**, ranje dapre valè, nan `)+p3+'.'))}
 ${H('ii',L3('II. ĐÁNH GIÁ','II. ASSESSMENT','II. EVALYASYON'))}${bcLines(V('ev')).map(B).join('')}${H('iii',L3('III. YÊU CẦU CHI NHÁNH THỰC HIỆN','III. ACTIONS REQUIRED FROM THE BRANCH','III. SA BRANCH LAN DWE FÈ'))}${bcLines(V('yc')).map((x,i)=>P((i+1)+'. '+x)).join('')}${H('iv',L3('IV. THỜI HẠN VÀ BÁO CÁO KẾT QUẢ','IV. DEADLINE AND REPORTING','IV. DAT LIMIT AK RAPÒ'))}${bcLines(V('th')).map(P).join('')}
 ${bcSign(V('ky'),V('nn'))}${mode==='bc'?'':`<div id="bcs-pl">${PL.join('')}</div>`}`)}
const kkTbAoa=t=>[t.h,...t.r,...(t.t?[t.t]:[])].map(r=>r.map(c=>c&&typeof c==='object'?c.x:c));
function kkRepXls(A,b){fmtDoc();const Tb=kkTabs(A,b||''),wb=XLSX.utils.book_new(),L=[['tPl',L3('Kế hoạch đạt hạn','Deadline plan','Plan dat limit')],['tp',L3('Tiến độ','Progress','Pwogrè')],['tD',L3('Theo ngày','By day','Pa jou')],['tS',L3('Tốc độ','Pace','Vitès')],['tT',L3('Thiết bị','Devices','Aparèy')],['tV',L3('Vật tư','Materials','Materyèl')],['tGt',L3('Giá trị chênh lệch','Value difference','Diferans valè')],['tI',L3('Mã thiếu nhiều nhất','Top shortage items','Atik ki manke plis')],['tP',L3('Người kiểm kê','Inventory staff','Moun envantè')],['pSt',L3('PL Trạm sai lệch','App Sites discrepancies','Anèks Sit diferans')],['pDet',L3('PL Chi tiết thiếu thừa','App Short-surplus lines','Anèks Liy mank')],['pMis',L3('PL Thiết bị sai trạm','App Wrong-site devices','Anèks Move sit')],['pNy',L3('PL Trạm chưa kiểm kê','App Not inventoried','Anèks Poko fèt')],['tBk',L3('Giảm trừ bất khả kháng','Force-majeure deduction','Retire fòs majè')],['pBk',L3('PL Trạm bất khả kháng','App Force-majeure sites','Anèks Sit fòs majè')]];
 const T0=TRX;TRX=null;try{for(const[k,n]of L){const t=Tb[k];if(t&&t.r.length)addSheet(wb,n,kkTbAoa(t))}}finally{TRX=T0}
 xWrite(wb,(b?'Thong_bao_kiem_ke_'+b:'Bao_cao_kiem_ke')+'_'+ymd(new Date())+(DLG==='vi'?'':'_'+DLG.toUpperCase())+'.xlsx');fmtVi()}
function kkXlsAllBr(A){fmtDoc();const wb=XLSX.utils.book_new(),T0=TRX;TRX=null;try{
 addSheet(wb,L3('Tổng hợp','Summary','Rezime'),kkTbAoa(kkTabs(A).tp));
 for(const o of Object.values(A.B).filter(o=>o.tot).sort((a,b)=>b.pct-a.pct)){const t=kkTabs(A,o.b).pDet;addSheet(wb,o.b,t.r.length?kkTbAoa(t):[t.h,[L3('Không có dòng thiếu, thừa.','No shortage or surplus lines.','Pa gen liy mank oswa an plis.')]])}}finally{TRX=T0}
 xWrite(wb,'Kiem_ke_tat_ca_chi_nhanh_'+ymd(new Date())+(DLG==='vi'?'':'_'+DLG.toUpperCase())+'.xlsx');fmtVi()}
async function vKkBc(){const el=$('#p-kkbc');if(!S.admin){el.innerHTML=emptyState('Báo cáo kiểm kê chỉ dành cho admin','Đăng nhập admin để lập báo cáo tổng và thông báo từng chi nhánh.','<button class="btn p" type="button" id="kbLg">Đăng nhập admin</button>');$('#kbLg').onclick=()=>adminLogin(()=>show('kkbc'));return}const K=await kkLoad();if(!K){el.innerHTML=emptyState('Chưa kết nối dữ liệu kiểm kê','Mở tab Kiểm kê trạm để kết nối Google Sheet kiểm kê hoặc nạp file kiểm kê.','<button class="btn p" type="button" data-go="tab:kk">Mở tab Kiểm kê trạm</button>');return}
 const A=kkAgg(kkBase(K),{});kkSub();fmtDoc();const brs=Object.values(A.B).filter(o=>o.tot).sort((a,b)=>b.pct-a.pct);if(!KKX.cn||!A.B[KKX.cn]||!A.B[KKX.cn].tot)KKX.cn=(brs[0]||{}).b||'';
 const isT=KKX.rep==='tong',b=isT?'':KKX.cn;
 el.innerHTML=`<div class="sub"><button type="button" data-r="tong" class="${isT?'on':''}">Báo cáo tổng</button><button type="button" data-r="cn" class="${!isT?'on':''}">Thông báo từng chi nhánh</button></div>
 ${!isT?`<div class="bcchips">${brs.map(x=>`<button type="button" data-cb="${x.b}" class="${x.b===b?'on':''}"><b>${x.b}</b><span style="color:${x.pct<10?'#E0533D':x.pct<30?'#F26F21':'#13A37F'}">${nf1.format(x.pct)}%</span></button>`).join('')}</div>`:''}
 <div class="bcbar"><button class="btn p s" type="button" id="kbW">${isT?'Tải báo cáo kèm phụ lục (.doc)':'Tải thông báo '+b+' kèm phụ lục (.doc)'}</button><button class="btn s" type="button" id="kbW1">${isT?'Tải riêng báo cáo (.doc)':'Tải riêng thông báo (.doc)'}</button><button class="btn s" type="button" id="kbW2">Tải riêng phụ lục (.doc)</button><button class="btn s" type="button" id="kbX">${isT?'Tải bảng số liệu (.xlsx)':'Tải file Excel '+b}</button>${!isT?'<button class="btn s" type="button" id="kbXA">Tải Excel tất cả chi nhánh</button>':''}<button class="btn s" type="button" id="kbRs">Lập lại lời văn</button>${dlgSel()}<span class="mu">Lời văn tool tự lập theo số liệu kiểm kê; sửa bên trái, bản Word cập nhật ngay.</span></div>
 <div class="bcw"><div class="card bcf" id="kbF"></div><div class="bcr"><div class="bct">${(isT?[['i','I. Tiến độ'],['ii','II. Kết quả'],['iii','III. Đánh giá'],['iv','IV. Giải pháp'],['v','V. Kiến nghị'],['pl','Phụ lục']]:[['i','I. Kết quả'],['ii','II. Đánh giá'],['iii','III. Yêu cầu'],['iv','IV. Thời hạn'],['pl','Phụ lục']]).map(([k,t])=>`<button type="button" data-s="${k}">${t}</button>`).join('')}</div><div class="bcv" id="bcv"><div class="bcp nt" id="bcpg"></div></div></div></div>`;
 const D0={...kkDocBase(),...(isT?kkDefs(A):kkCnDefs(A,b))},val=kkVal(D0,b);
 const F=(k,l,ta,r)=>bcF('data-kb',k,l,val(k),ta,r);
 $('#kbF').innerHTML=isT?`<h3>Thông tin báo cáo</h3>${F('so','Số hiệu')}${F('ty','Trích yếu',1,2)}${F('kg','Kính gửi')}${F('pd','Dòng dưới chữ PHÊ DUYỆT')}${F('cc','Căn cứ (mỗi dòng 1 căn cứ)',1,3)}<h3 style="margin-top:12px">Lời văn</h3><p class="mu" style="font-size:11.5px;margin:6px 0 0">Mỗi dòng 1 ý; để chữ trong **…** thì chữ đó in đậm.</p>${F('ev','III. Đánh giá',1,10)}${F('kn','V. Kiến nghị, đề xuất',1,10)}<h3 style="margin-top:12px">Chân ký</h3>${F('ky','Người ký (mỗi dòng 1 chức danh, xếp từ trái sang phải)',1,3)}${F('nn','Nơi nhận',1,3)}${F('dv','Đơn vị')}${F('ph','Phòng')}${F('dd','Địa danh')}`
  :`<h3>Thông tin thông báo – ${b}</h3>${F('so','Số hiệu')}${F('ty','Trích yếu',1,2)}${F('kg','Kính gửi')}${F('cc','Căn cứ (mỗi dòng 1 căn cứ)',1,3)}<h3 style="margin-top:12px">Lời văn – ${b}</h3><p class="mu" style="font-size:11.5px;margin:6px 0 0">Mỗi dòng 1 ý; để chữ trong **…** thì chữ đó in đậm.</p>${F('ev','II. Đánh giá',1,7)}${F('yc','III. Yêu cầu chi nhánh thực hiện',1,8)}${F('th','IV. Thời hạn và báo cáo kết quả',1,3)}<h3 style="margin-top:12px">Chân ký</h3>${F('ky','Người ký',1,2)}${F('nn','Nơi nhận',1,3)}${F('dv','Đơn vị')}${F('ph','Phòng')}${F('dd','Địa danh')}`;
 const pv=()=>{$('#bcpg').innerHTML=isT?kkRepHtml(A,false):kkCnHtml(A,b,false)};pv();
 $$('#kbF [data-kb]').forEach(i=>i.oninput=()=>{BCK[kkKey(b,i.dataset.kb)]=i.value;bcSave();pv()});
 $$('#p-kkbc [data-r]').forEach(x=>x.onclick=()=>{KKX.rep=x.dataset.r;vKkBc()});$$('#p-kkbc [data-cb]').forEach(x=>x.onclick=()=>{KKX.cn=x.dataset.cb;vKkBc()});
 bcNav();const s=$('#dlg');if(s)s.onchange=()=>{DLG=s.value;try{localStorage.setItem('tts_doclg',DLG)}catch(e){}vKkBc()};
 $('#kbRs').onclick=()=>{if(!confirm('Lập lại lời văn theo số liệu hiện tại? Phần anh đã sửa sẽ mất.'))return;for(const k of['ev','kn','ty','yc','th','cc','so'])delete BCK[kkKey(b,k)];bcSave();vKkBc()};
 $('#kbW').onclick=()=>{bcDoc(isT?kkRepHtml(A,true):kkCnHtml(A,b,true),(isT?'Bao_cao_kiem_ke_':'Thong_bao_kiem_ke_'+b+'_')+ymd(new Date())+(DLG==='vi'?'':'_'+DLG.toUpperCase())+'.doc');fmtVi()};
 const nm=x=>(isT?'Bao_cao_kiem_ke_':'Thong_bao_kiem_ke_'+b+'_')+x+ymd(new Date())+(DLG==='vi'?'':'_'+DLG.toUpperCase())+'.doc';
 $('#kbW1').onclick=()=>{bcDoc(isT?kkRepHtml(A,true,'bc'):kkCnHtml(A,b,true,'bc'),nm(''));fmtVi()};$('#kbW2').onclick=()=>{bcDoc(isT?kkRepHtml(A,true,'pl'):kkCnHtml(A,b,true,'pl'),nm('Phu_luc_'));fmtVi()};
 $('#kbX').onclick=()=>kkRepXls(A,b);if($('#kbXA'))$('#kbXA').onclick=()=>kkXlsAllBr(A);fmtVi()}

/* ===== SERIAL ONLINE (ZTE + Juniper) đối chiếu với serial kiểm kê – chỉ admin =====
 ON={zte:{file,t,rows},jun:{file,t,rows}}; rows=[[device,site,serial,model,board]] */
const ONX={D:null,f:{b:'',st:'',q:''},sub:'cn'};
const onN=s=>String(s??'').replace(/\s/g,'').toUpperCase();
const onSp=s=>String(s??'').split(/[,;\n\/|]+/).map(onN).filter(z=>!onBad(z));
const onBad=s=>!s||s==='--'||s==='N/A'||s==='NA'||s==='0'||/^-+$/.test(s);
const onSite=dev=>{const d=onN(dev).replace(/^ME_/,'');const m=d.match(/[A-Z]{3}\d{3}(?:[A-Z](?![A-Z]))?/);return m?m[0]:d.slice(0,6)};
function parseOn(rs,kind){const hi=kind==='zte'?hdrAt(rs,['me name','sn']):hdrAt(rs,['device','chassis_serial']);const H=rs[hi].map(lc),c=k=>H.indexOf(k);
 const ix=kind==='zte'?[c('me name'),c('sn'),c('board type'),c('board name'),c('product type')]:[c('device'),c('chassis_serial'),c('model'),-1,-1];
 const rows=[];let blank=0;for(const r of rs.slice(hi+1)){const dev=String(r[ix[0]]??'').trim();if(!dev)continue;const sn=onN(r[ix[1]]);if(onBad(sn))blank++;
  rows.push([dev.replace(/\s+$/,''),onSite(dev),onBad(sn)?'':sn,String(r[ix[2]]??'').trim(),ix[3]>=0?String(r[ix[3]]??'').trim():(kind==='jun'?'Chassis':'')])}
 const st=new Set(rows.map(r=>r[1]));
 return{data:{kind,rows},lvl:rows.length?'ok':'warn',L:[['ok',`${kind==='zte'?'ZTE':'Juniper'}: ${rows.length.toLocaleString('vi-VN')} dòng thiết bị · ${st.size} trạm · ${(rows.length-blank).toLocaleString('vi-VN')} có serial${blank?` (${blank} dòng không có serial, bỏ qua khi đối chiếu)`:''}`]]}}
async function onLoad(){if(ONX.D)return ONX.D;try{ONX.D=await ST.get('online')||{}}catch(e){ONX.D={}}return ONX.D}
async function onSave(kind,file,rows){const D0=await onLoad();D0[kind]={file,t:new Date().toISOString(),rows};ONX.D=D0;await ST.set('online',D0)}
/* đối chiếu: chỉ trạm đã kiểm kê xong; serial truyền dẫn online của trạm đó so với serial kiểm kê của chính trạm */
function onCalc(){const D0=ONX.D||{},K=KKX.K,base=K?kkBase(K):null;
 const OM=new Map(),OS=new Map();for(const kind of['zte','jun'])for(const[dev,code,sn,model,board]of(D0[kind]&&D0[kind].rows)||[]){if(!sn)continue;const z=res(code);const site=z?z.s.replace(/\*$/,''):code;const o={kind,dev,site,sn,model,board};if(!OM.has(sn))OM.set(sn,o);if(!OS.has(site))OS.set(site,[]);OS.get(site).push(o)}
 const KS=new Map();const done=base?base.st.filter(s=>s.done):[];if(base)for(const s of base.st)for(const r of s.rows)for(const z of onSp(r.ser)){if(!KS.has(z))KS.set(z,[]);KS.get(z).push({s,r})}
 const L=[],SR=[];
 for(const s of done){const on=OS.get(s.site)||[],mine=new Map();for(const r of s.rows)for(const z of onSp(r.ser))mine.set(z,r)
  const o={s,b:s.b,site:s.site,n:on.length,khop:0,thieu:0,lech:0,sai:0};
  for(const x of on){const r=mine.get(x.sn),other=(KS.get(x.sn)||[]).filter(h=>h.s.site!==s.site);const st=r?'khop':other.length?'lech':'thieu';o[st]++;
   L.push({...x,b:s.b,st,s,kst:r?KKST[r.st][0]:'',code:r?r.code:'',at:st==='lech'?other.map(h=>h.s.site).join(', '):'',who:s.ppl.join(', ')})}
  for(const[z,r]of mine){const x=OM.get(z);if(x&&x.site!==s.site){o.sai++;L.push({...x,b:s.b,st:'sai',s,kst:KKST[r.st][0],code:r.code,at:s.site,onsite:x.site,who:s.ppl.join(', ')})}}
  SR.push(o)}
 const B={};for(const o of SR){const x=B[o.b]||(B[o.b]={b:o.b,st:0,stOn:0,n:0,khop:0,thieu:0,lech:0,sai:0,full:0});x.st++;if(o.n)x.stOn++;if(o.n&&o.khop===o.n)x.full++;for(const k of['n','khop','thieu','lech','sai'])x[k]+=o[k]}
 const T={b:'Toàn mạng',st:0,stOn:0,n:0,khop:0,thieu:0,lech:0,sai:0,full:0};for(const x of Object.values(B))for(const k in T)if(k!=='b')T[k]+=x[k];
 return{L,SR,B:Object.values(B).sort((a,b)=>b.n-a.n),T,hasKK:!!base,onN:OM.size}}
const ONST=()=>({khop:[trS('Khớp (đúng serial, đúng trạm)'),'ok'],thieu:[trS('Kiểm kê không thấy serial'),'err'],lech:[trS('Kiểm kê ghi ở trạm khác'),'warn'],sai:[trS('Serial online thuộc trạm khác'),'warn']});
async function vOn(){const el=$('#p-on');if(!S.admin){el.innerHTML=emptyState('Chỉ dành cho admin','Đăng nhập admin để dùng chức năng đối chiếu serial online.','');return}
 await onLoad();if(!KKX.K)await kkLoad();const D0=ONX.D||{},R=onCalc(),T=R.T,F=ONX.f,ST0=ONST(),pc=(a,b)=>b?nf1.format(a/b*100)+'%':'–';
 const src=k=>D0[k]?`<b>${k==='zte'?'ZTE':'Juniper'}</b>: ${esc(D0[k].file)} · ${D0[k].rows.length.toLocaleString('vi-VN')} dòng · ${new Date(D0[k].t).toLocaleString('vi-VN')}`:`<b>${k==='zte'?'ZTE':'Juniper'}</b>: <span class="red">chưa có file</span>`;
 el.innerHTML=`<div class="card"><h3>File serial thiết bị truyền dẫn online <small>ZTE: cột A tên thiết bị (mã trạm), cột L serial · Juniper: cột A tên thiết bị, cột D serial</small><span class="r"><label class="btn s p" style="cursor:pointer">Thêm file serial online<input type="file" id="onF" accept=".xlsx,.xls,.csv" multiple hidden></label></span></h3><p style="margin:2px 0">${src('zte')}</p><p style="margin:2px 0">${src('jun')}</p><p class="mu" style="margin:6px 0 0;font-size:12px">Cách đối chiếu: chỉ lấy các trạm đã kiểm kê xong; với mỗi trạm, lấy serial thiết bị truyền dẫn online của trạm đó soi với serial kiểm kê ghi tại chính trạm đó.</p>${!R.hasKK?'<div class="al warn" style="margin-top:8px">Chưa có dữ liệu kiểm kê – mở tab Kiểm kê trạm để kết nối Google Sheet kiểm kê.</div>':''}</div>
 ${R.onN&&R.SR.length?`<div class="k">${kpi('Trạm đã kiểm kê xong',T.st,T.stOn+' trạm có thiết bị truyền dẫn online','o')}${kpi('Serial truyền dẫn online',T.n,'tại các trạm đã kiểm kê xong')}${kpi('Khớp (đúng serial, đúng trạm)',`<a class="kkl" data-on="khop">${T.khop}</a>`,pc(T.khop,T.n)+' · '+T.full+' trạm khớp 100%','g')}${kpi('Kiểm kê không thấy serial',`<a class="kkl red" data-on="thieu">${T.thieu}</a>`,pc(T.thieu,T.n),'w')}${kpi('Kiểm kê ghi ở trạm khác',`<a class="kkl" data-on="lech">${T.lech}</a>`,'','w')}${kpi('Serial online thuộc trạm khác',`<a class="kkl" data-on="sai">${T.sai}</a>`,'kiểm kê ghi tại trạm này, online thuộc trạm khác','w')}</div>
 <div class="al info" style="margin:-4px 0 12px;font-size:12.5px"><b>Khớp</b> = serial trên hệ thống online trùng serial kiểm kê <b>và</b> cùng mã trạm. <b>Kiểm kê không thấy serial</b> = trạm có thiết bị online nhưng kiểm kê không ghi serial này. <b>Kiểm kê ghi ở trạm khác</b> = serial trùng nhưng kiểm kê ghi ở trạm khác. <b>Serial online thuộc trạm khác</b> = serial kiểm kê ghi tại trạm này nhưng hệ thống online ghi ở trạm khác.</div><div class="sub" id="onSub">${[['cn','Theo chi nhánh'],['tr','Theo trạm'],['ct','Chi tiết serial']].map(([k,t])=>`<button type="button" data-k="${k}" class="${ONX.sub===k?'on':''}">${t}</button>`).join('')}<span class="r"><button class="btn s p" type="button" id="onX">Xuất Excel đối chiếu</button></span></div><div id="onB"></div>`:R.onN?emptyState('Chưa có trạm kiểm kê xong','Khi có trạm kiểm kê xong, tool tự đối chiếu serial truyền dẫn của trạm đó.',''):emptyState('Chưa có file serial online','Bấm "Thêm file serial online" hoặc nạp ở tab Nạp dữ liệu: file ZTE Device (Board Report) và Juniper Device Summary.','')}`;
 $('#onF').onchange=async e=>{for(const f of e.target.files){const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});const rs=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:'',raw:false});const kind=hdrAt(rs,['me name','sn'])>=0?'zte':hdrAt(rs,['device','chassis_serial'])>=0?'jun':'';if(!kind){toast(f.name+': '+trS('không phải file ZTE Device hoặc Juniper Device Summary'));continue}const r=parseOn(rs,kind);await onSave(kind,f.name,r.data.rows);toast(r.L[0][1])}vOn()};
 if(!R.onN||!R.SR.length)return;
 $$('#onSub [data-k]').forEach(b=>b.onclick=()=>{ONX.sub=b.dataset.k;vOn()});$('#onX').onclick=()=>onXls(R);
 $$('#p-on [data-on]').forEach(a=>a.onclick=e=>{e.preventDefault();ONX.sub='ct';F.st=a.dataset.on;F.b='';vOn()});
 const box=$('#onB'),K4=['khop','thieu','lech','sai'];
 if(ONX.sub==='cn')box.innerHTML=`<div class="card"><h3>Đối chiếu theo chi nhánh <small>bấm số để xem chi tiết</small></h3>${tbl('onb',[{h:'Chi nhánh',k:'b',l:1,f:x=>`<b>${x.b}</b>`},{h:'Trạm KK xong',k:'st'},{h:'Trạm có TB online',k:'stOn'},{h:'Serial online',k:'n'},...K4.map(k=>({h:ST0[k][0],k,f:x=>x[k]?`<a class="kkl ${k==='thieu'?'red':''}" data-ob="${x.b}|${k}">${x[k]}</a>`:''})),{h:'Tỷ lệ khớp',v:x=>x.n?x.khop/x.n:-1,f:x=>`<b class="${x.n&&x.khop/x.n<.8?'red':''}">${pc(x.khop,x.n)}</b>`},{h:'Trạm khớp 100%',k:'full'}],R.B,{sk:8,foot:`<td class="l"><b>Toàn mạng</b></td><td><b>${T.st}</b></td><td><b>${T.stOn}</b></td><td><b>${T.n}</b></td>${K4.map(k=>`<td><b>${T[k]}</b></td>`).join('')}<td><b>${pc(T.khop,T.n)}</b></td><td><b>${T.full}</b></td>`})}</div>`;
 else if(ONX.sub==='tr'){const L=R.SR.filter(o=>o.n||o.sai).filter(o=>!F.b||o.b===F.b);box.innerHTML=`<div class="card"><h3>Theo trạm đã kiểm kê xong <small>${L.length} trạm có thiết bị truyền dẫn · bấm dòng xem serial</small></h3>${tbl('ont',[{h:'Trạm',k:'site',l:1,f:x=>`<b>${esc(x.site)}</b>`},{h:'Chi nhánh',k:'b',l:1},{h:'Serial online',k:'n'},...K4.map(k=>({h:ST0[k][0],k,f:x=>x[k]?(k==='khop'?x[k]:`<b class="red">${x[k]}</b>`):''})),{h:'Tỷ lệ khớp',v:x=>x.n?x.khop/x.n:-1,f:x=>pc(x.khop,x.n)},{h:'Người kiểm kê',l:1,v:x=>x.s.ppl.join(', '),f:x=>esc(x.s.ppl.join(', '))},{h:'Ngày kiểm kê',l:1,v:x=>x.s.last,f:x=>kkD(x.s.last)}],L,{sk:7,sd:1,click:x=>{ONX.sub='ct';F.q=x.site;F.st='';F.b='';vOn()}})}</div>`}
 else{const q=onN(F.q),L=R.L.filter(x=>(!F.b||x.b===F.b)&&(!F.st||x.st===F.st)&&(!q||onN(x.site+x.sn+x.dev+x.model+x.at+(x.s?x.s.site:'')).includes(q)));
  box.innerHTML=`<div class="kkf card"><label>Chi nhánh<select id="onFb"><option value="">Tất cả chi nhánh</option>${R.B.map(o=>`<option ${F.b===o.b?'selected':''}>${o.b}</option>`).join('')}</select></label><label>Kết quả<select id="onFs"><option value="">Tất cả</option>${Object.entries(ST0).map(([k,v])=>`<option value="${k}" ${F.st===k?'selected':''}>${v[0]}</option>`).join('')}</select></label><label class="g">Tìm kiếm<input type="search" id="onFq" value="${esc(F.q)}" placeholder="Mã trạm, serial, tên thiết bị…"></label></div>
  <div class="card"><h3>Chi tiết serial <small>${L.length.toLocaleString('vi-VN')} dòng</small></h3>${tbl('onc',[{h:'Kết quả',l:1,v:x=>K4.indexOf(x.st),f:x=>`<span class="tag ${ST0[x.st][1]}">${ST0[x.st][0]}</span>`},{h:'Chi nhánh',k:'b',l:1},{h:'Trạm kiểm kê',l:1,v:x=>x.s.site,f:x=>`<b>${esc(x.s.site)}</b>`},{h:'Hãng',l:1,v:x=>x.kind,f:x=>x.kind==='zte'?'ZTE':'Juniper'},{h:'Thiết bị online',k:'dev',l:1},{h:'Model / card',l:1,v:x=>x.model,f:x=>esc(x.model+(x.board&&x.board!==x.model?' · '+x.board:''))},{h:'Serial',k:'sn',l:1},{h:'Trạm theo online',k:'site',l:1},{h:'Kiểm kê ghi ở trạm',l:1,v:x=>x.st==='lech'?x.at:x.st==='sai'?x.s.site:x.st==='khop'?x.s.site:'',f:x=>x.st==='lech'?`<b class="red">${esc(x.at)}</b>`:x.st==='thieu'?'<span class="red">–</span>':esc(x.s.site)},{h:'Kết quả kiểm kê',k:'kst',l:1},{h:'Người kiểm kê',k:'who',l:1}],L,{sk:0,h:620})}</div>`;
  let tm;$('#onFb').onchange=e=>{F.b=e.target.value;vOn()};$('#onFs').onchange=e=>{F.st=e.target.value;vOn()};$('#onFq').oninput=e=>{clearTimeout(tm);tm=setTimeout(()=>{F.q=e.target.value;vOn().then(()=>{const i=$('#onFq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}})},400)}}
 $$('#p-on [data-ob]').forEach(a=>a.onclick=e=>{e.preventDefault();const[b,k]=a.dataset.ob.split('|');F.b=b;F.st=k;F.q='';ONX.sub='ct';vOn()})}
function onXls(R){const wb=XLSX.utils.book_new(),ST0=ONST(),pc=(a,b)=>b?Math.round(a/b*1000)/10:'',K4=['khop','thieu','lech','sai'];
 addSheet(wb,'Theo chi nhánh',[['Chi nhánh','Trạm KK xong','Trạm có TB online','Serial online',...K4.map(k=>ST0[k][0]),'Tỷ lệ khớp (%)','Trạm khớp 100%']].concat([...R.B,R.T].map(o=>[o.b,o.st,o.stOn,o.n,...K4.map(k=>o[k]),pc(o.khop,o.n),o.full])));
 addSheet(wb,'Theo trạm',[['Trạm','Chi nhánh','Serial online',...K4.map(k=>ST0[k][0]),'Tỷ lệ khớp (%)','Người kiểm kê','Ngày kiểm kê']].concat(R.SR.filter(o=>o.n||o.sai).map(o=>[o.site,o.b,o.n,...K4.map(k=>o[k]),pc(o.khop,o.n),o.s.ppl.join(', '),kkD(o.s.last)])));
 addSheet(wb,'Chi tiết serial',[['Kết quả','Chi nhánh','Trạm kiểm kê','Hãng','Thiết bị online','Model','Card','Serial','Trạm theo online','Kiểm kê ghi ở trạm','Kết quả kiểm kê','Mã hàng','Người kiểm kê']].concat(R.L.map(x=>[ST0[x.st][0],x.b,x.s.site,x.kind==='zte'?'ZTE':'Juniper',x.dev,x.model,x.board,x.sn,x.site,x.st==='lech'?x.at:x.st==='thieu'?'':x.s.site,x.kst,x.code,x.who])));
 xWrite(wb,'Doi_chieu_serial_truyen_dan_'+ymd(new Date())+'.xlsx')}

/* ================= KẾ HOẠCH CẤP MỚI / THU HỒI: đối chiếu mã trạm – mã hàng – số lượng ================= */
const PLK={sel:{x:'',w:''},br:{x:'',w:''},st:{x:'',w:''},q:{x:'',w:''}};
const PLST={ok:['Khớp','ok'],sqd:['Phiếu ghi số QĐ khác','err'],som:['Trước ngày quyết định','err'],thieu:['Thiếu','warn'],chua:['Chưa thực hiện','info'],vuot:['Vượt số lượng','err'],sma:['Sai mã hàng','err'],ntr:['Ngoài kế hoạch (sai trạm)','err']};
const plBadge=k=>`<span class="tag ${PLST[k][1]}">${PLST[k][0]}</span>`;
/* đối chiếu một kế hoạch theo một chiều: x = cấp mới (Export), w = thu hồi (Import remove/recall) */
const plKey=l=>[l[0],l[1],l[2],l[3],l[5],l[6]].join('|');
async function plCheck(dc,dir,opt){const c=await planCalc(dc);if(!c)return null;const p=c.p;const dcN=p.dcn||String(dc).split(' · ')[0];const N=p.items.length;
 const its=p.items.map((it,i)=>({...it,i})).filter(it=>it.dir===dir);if(!its.length)return{p,dir,none:true,rows:[],bad:[],T:{}};
 const c2i=new Map();for(const it of its)for(const k of it.codes.flatMap(eqc))if(!c2i.has(k))c2i.set(k,it.i);
 const ov=p.ov||{},EX=new Set(ov.ex||[]),IGN=new Set(ov.ign||[]),MAP=ov.map||{},QO=ov.q||{},ADD=ov.add||{};
 /* số lượng kế hoạch theo trạm (+ chỉnh sửa của admin) */
 const P=new Map();const mk=(s,b,cab)=>{let o=P.get(s);if(!o){o={s,b,cab,q:Array(N).fill(0),q0:Array(N).fill(0),dq:Array(N).fill(0),pq:Array(N).fill(0),L:{},XL:{}};P.set(s,o)}return o};
 for(const[cab,q]of p.rows){const z=res(cab);const o=mk(z?z.s:cl(cab),z?z.b:'?',cab);q.forEach((v,i)=>{o.q[i]+=v;o.q0[i]+=v})}
 for(const k in ADD){const[s,i]=k.split('|');const z=res(s);const o=mk(s,z?z.b:'?',s);o.q[+i]+=ADD[k];o.q0[+i]+=ADD[k]}
 for(const k in QO){const[s,i]=k.split('|');const z=res(s);const o=mk(s,z?z.b:'?',s);o.q[+i]=QO[k]}
 const byDC=dir==='x'?c.DX:c.DW,byM=dir==='x'?c.X:c.W,bad=[],ign=[];const seen=new Set(),fr=p.from||'';
 const put=(o,i,l,src,key)=>{(EX.has(key)?o.XL:o.L)[i]=((EX.has(key)?o.XL:o.L)[i]||[]).concat([{l,src,key}]);if(EX.has(key))return;if(src==='qd')o.dq[i]+=l[3];else o.pq[i]+=l[3]};
 const badP=(x)=>{if(IGN.has(x.key))ign.push(x);else bad.push(x)};
 /* 1) phiếu ghi đúng số QĐ của kế hoạch */
 for(const l of byDC){const key=plKey(l);const z=res(l[1],l[7]);const s=z?z.s:cl(l[1]),b=z?z.b:(l[7]||'?');const o=P.get(s),i=MAP[key]!=null?MAP[key]:c2i.get(l[2]);seen.add(l);
  const base={d:l[0],raw:l[1],s,b:o?o.b:b,c:l[2],q:l[3],wh:l[5],dc:l[6],src:'qd',key,l};
  if(fr&&l[0]<=fr){badP({...base,k:'som'});continue}
  if(!o){badP({...base,k:'ntr'});continue}
  if(i==null||!(o.q[i]>0)){badP({...base,k:'sma',exp:its.filter(it=>o.q[it.i]>0).map(it=>it.codes[0]).join(', ')});continue}
  put(o,i,l,'qd',key)}
 /* 2) phiếu không ghi số QĐ (hoặc QĐ khác) nhưng trùng mã trạm + mã hàng: dự đoán thuộc kế hoạch */
 const dB=x=>String(x||'').split('/')[0].trim().toUpperCase(),dcB=dB(dcN);
 for(const l of byM){if(seen.has(l))continue;const key=plKey(l);const z=res(l[1],l[7]);const s=z?z.s:cl(l[1]),b=z?z.b:(l[7]||'?');const o=P.get(s),i=MAP[key]!=null?MAP[key]:c2i.get(l[2]);const same=!!l[6]&&dB(l[6])===dcB;
  const base={d:l[0],raw:l[1],s,b:o?o.b:b,c:l[2],q:l[3],wh:l[5],dc:l[6],src:'qd',key,l};
  if(fr&&l[0]<=fr){if(same&&o)badP({...base,k:'som'});continue}
  if(same){if(!o){badP({...base,k:'ntr'});continue}if(i==null||!(o.q[i]>0)){badP({...base,k:'sma',exp:its.filter(it=>o.q[it.i]>0).map(it=>it.codes[0]).join(', ')});continue}put(o,i,l,'qd',key);continue}
  if(!o||i==null||!(o.q[i]>0))continue;
  if(opt&&opt.strict&&l[6]){badP({...base,k:'sqd',src:'du'});continue}/* phiếu ghi số QĐ khác: không tính, báo sai */
  put(o,i,l,'du',key)}
 const rows=[];for(const o of P.values())for(const it of its){const q=o.q[it.i];if(!(q>0)&&!(o.L[it.i]||o.XL[it.i]))continue;if(!(q>0))continue;const dq=Math.round(o.dq[it.i]*1000)/1000,pq=Math.round(o.pq[it.i]*1000)/1000,a=dq+pq,df=Math.round((a-q)*1000)/1000;
  const k=a<=0?'chua':Math.abs(df)<1e-9?'ok':df>0?'vuot':'thieu',ed=(o.q[it.i]!==o.q0[it.i])||!!(o.XL[it.i]||[]).length||(o.L[it.i]||[]).some(x=>MAP[x.key]!=null);
  rows.push({s:o.s,b:o.b,cab:o.cab,i:it.i,c:it.codes[0],codes:it.codes,n:(it.n||'').replace(/^#\s*/,''),q,q0:o.q0[it.i],dq,pq,a,df,k,ed,L:o.L[it.i]||[],XL:o.XL[it.i]||[],src:dq&&pq?'both':dq?'qd':pq?'du':''})}
 const T={sites:new Set(rows.map(r=>r.s)).size,lines:rows.length,q:0,a:0,dq:0,pq:0,ign:ign.length,ed:rows.filter(r=>r.ed).length};for(const r of rows){T.q+=r.q;T.a+=Math.min(r.a,r.q);T.dq+=r.dq;T.pq+=r.pq}
 for(const k in PLST)T[k]=0;for(const r of rows)T[r.k]++;for(const x of bad)T[x.k]++;
 T.qn={};for(const k in PLST)T.qn[k]=0;for(const r of rows)T.qn[r.k]+=r.k==='vuot'?r.df:r.k==='ok'?r.q:Math.max(0,r.q-r.a);for(const x of bad)T.qn[x.k]+=x.q;T.nqd=rows.filter(r=>r.dq>0).length;T.ndu=rows.filter(r=>r.pq>0).length;
 const st=new Map();for(const r of rows){const o=st.get(r.s)||{s:r.s,b:r.b,n:0,ok:0};o.n++;if(r.k==='ok'||r.k==='vuot')o.ok++;st.set(r.s,o)}T.sDone=[...st.values()].filter(o=>o.ok===o.n).length;
 T.pct=T.q?T.a/T.q*100:0;
 const B={};const B0=b=>({b,sites:new Set(),lines:0,q:0,a:0,ok:0,som:0,thieu:0,chua:0,vuot:0,sma:0,ntr:0});for(const r of rows){const o=B[r.b]||(B[r.b]=B0(r.b));o.sites.add(r.s);o.lines++;o.q+=r.q;o.a+=Math.min(r.a,r.q);o[r.k]++}
 for(const x of bad){const o=B[x.b]||(B[x.b]=B0(x.b));o[x.k]++}
 const bl=Object.values(B).map(o=>({...o,ns:o.sites.size,pct:o.q?o.a/o.q*100:0})).sort((a,b)=>BRS.indexOf(a.b)-BRS.indexOf(b.b));
 return{p,dir,its,rows,bad,ign,T,B:bl}}
const plNext=d=>{const x=new Date(d+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+1);return x.toISOString().slice(0,10)};
const PLDESC={qd:'Dòng có phiếu ghi đúng số quyết định',du:'Dòng có phiếu dự đoán (không ghi số QĐ, trùng mã trạm + mã hàng)',ok:'Khớp: đã thực hiện đúng bằng số lượng kế hoạch',thieu:'Thiếu: đã thực hiện nhưng ít hơn kế hoạch',chua:'Chưa thực hiện: kế hoạch có nhưng chưa có phiếu',vuot:'Vượt: đã thực hiện nhiều hơn kế hoạch',sma:'Sai mã hàng: phiếu ghi số QĐ, đúng trạm nhưng mã hàng không có trong kế hoạch',ntr:'Sai trạm: phiếu ghi số QĐ nhưng mã trạm không có trong kế hoạch',som:'Trước ngày quyết định',ed:'Đã chỉnh sửa',ign:'Lỗi đã bỏ qua'};
const plBtn=(dir,k,cl,n,t,sub)=>`<button type="button" class="plb ${cl} ${PLK.st[dir]===k?'on':''}" data-pst="${k}"><b>${n}</b><i>${t}</i><span>${sub}</span></button>`;
const vPlanX=()=>vPl('x'),vPlanW=()=>vPl('w');
async function vPl(dir){const el=$('#p-'+(dir==='x'?'plan':'plw'));const W=dir==='w';$('#p-'+(W?'plan':'plw')).innerHTML='';
 if(!D.idx.plans.length){el.innerHTML=emptyState('Chưa có file kế hoạch','Bấm <b>+ Thêm kế hoạch</b> và chọn file kế hoạch (ví dụ Annex …phase_3…xlsx). Tool tự tìm cột mã tủ và dòng mã hàng; cột có chữ "recall" hoặc "remove" là thu hồi, còn lại là cấp mới; lưu xong hiện ngay 2 tab Kế hoạch cấp mới và Kế hoạch thu hồi.',S.admin?'<button class="btn p" type="button" id="plAdd">+ Thêm kế hoạch</button>':'Chỉ admin thêm được kế hoạch.');const b=$('#plAdd');if(b)b.onclick=()=>plAdd(dir);return}
 ld('Đang đối chiếu kế hoạch…');const all=[];for(const dc of D.idx.plans){const r=await plCheck(dc,dir);if(r&&!r.none)all.push([dc,r])}ld('');
 if(!all.length){el.innerHTML=emptyState(W?'Chưa có kế hoạch thu hồi':'Chưa có kế hoạch cấp mới',W?'Các file kế hoạch đã nạp không có cột mã hàng chứa chữ "recall" hoặc "remove". Admin có thể đổi loại từng mã ở nút "Sửa kế hoạch".':'Các file kế hoạch đã nạp chỉ có mã thu hồi.',S.admin?'<button class="btn p" type="button" id="plAdd">+ Thêm kế hoạch</button>':'');const b=$('#plAdd');if(b)b.onclick=()=>plAdd(dir);return}
 let sel=PLK.sel[dir];if(!all.some(([d])=>d===sel))sel=all[all.length-1][0];PLK.sel[dir]=sel;const R=all.find(([d])=>d===sel)[1],T=R.T,p=R.p;
 const vb=W?'thu hồi':'xuất',src=W?'Import Summary (thu hồi)':'Export Summary (xuất)';
 const xMax=[...(D.idx.cov[dir]||[])].map(c=>c[1]).sort().slice(-1)[0];
 const f0=v=>nf0.format(v);
 el.innerHTML=`${S.admin?`<div class="al info"><b class="t">Cách đối chiếu:</b> lấy từng <b>mã trạm + mã hàng + số lượng</b> trong kế hoạch so với file ${src}. <b>Theo QĐ</b> là phiếu ghi đúng số quyết định ${esc(sel)}; <b>Dự đoán</b> là phiếu không ghi số QĐ nhưng trùng mã trạm và mã hàng của kế hoạch. Chỉ tính phiếu <b>sau ngày quyết định</b>${p.from?' '+vnd(p.from)+' (từ '+vnd(plNext(p.from))+')':' (chưa có ngày quyết định: admin nhập ở nút Sửa kế hoạch)'}; phiếu ghi số QĐ nhưng ngày trước hoặc bằng ngày quyết định bị đánh dấu lỗi. Phiếu ghi đúng số QĐ nhưng mã trạm không có trong kế hoạch là <b>sai trạm</b>; trạm có trong kế hoạch nhưng mã hàng không có là <b>sai mã hàng</b>. Báo cáo chỉ so mã hàng và số lượng, không tính giá trị. Phiếu ${vb} có đến ngày ${xMax?vnd(xMax):'–'}.</div>`:''}
 <div class="card"><div class="kkf"><label>Kế hoạch <select id="plSel">${all.map(([d,r])=>`<option value="${esc(d)}" ${d===sel?'selected':''}>${esc(d)} · ${esc(r.p.name||'')}</option>`).join('')}</select></label>
  <label>Chi nhánh <select id="plBr"><option value="">Tất cả</option>${R.B.map(o=>`<option ${PLK.br[dir]===o.b?'selected':''}>${esc(o.b)}</option>`).join('')}</select></label>
  <label>Trạng thái <select id="plSt"><option value="">Tất cả</option>${Object.entries(PLST).map(([k,v])=>`<option value="${k}" ${PLK.st[dir]===k?'selected':''}>${v[0]}</option>`).join('')}<option value="qd" ${PLK.st[dir]==='qd'?'selected':''}>Có phiếu theo QĐ</option><option value="du" ${PLK.st[dir]==='du'?'selected':''}>Có phiếu dự đoán</option><option value="ed" ${PLK.st[dir]==='ed'?'selected':''}>Đã chỉnh sửa</option><option value="ign" ${PLK.st[dir]==='ign'?'selected':''}>Lỗi đã bỏ qua</option></select></label>
  <label>Tìm <input type="search" id="plQ" list="plDl" autocomplete="off" placeholder="gõ mã trạm, mã hàng, tên hàng" value="${esc(PLK.q[dir])}"><datalist id="plDl">${[...new Map(R.rows.map(r=>[r.s,r.b])).entries()].sort().map(([s2,b2])=>`<option value="${esc(s2)}">${esc(b2)}</option>`).join('')}${R.its.map(it=>`<option value="${esc(it.codes[0])}">${esc((it.n||'').replace(/^#\s*/,'').slice(0,60))}</option>`).join('')}</datalist></label>
  <span class="r">${S.admin?'<button class="btn s p" type="button" id="plAdd">+ Thêm kế hoạch</button>':''}<button class="btn s p" type="button" id="plX">Tải Excel đối chiếu</button><button class="btn s" type="button" id="plU">Tải kế hoạch đã cập nhật số ${vb}</button>${S.admin?`<button class="btn s" type="button" data-rdc="${esc(sel)}">Đổi số QĐ</button><button class="btn s" type="button" data-cls="${esc(sel)}">Sửa kế hoạch</button>`:''}</span></div></div>
 <div class="k">${kpi('Số trạm trong kế hoạch',f0(T.sites),f0(T.sDone)+' trạm đã '+vb+' đủ tất cả mã')}${kpi('Tỷ lệ '+vb+' theo số lượng',nf1.format(T.pct)+'%','đã '+vb+' '+Q(T.a)+' / kế hoạch '+Q(T.q)+' (không tính phần vượt)',T.pct>=95?'g':T.pct>=50?'':'w')}</div>
 <div class="card"><h3>Kiểm tra từng nhóm<small>bấm vào ô để xem danh sách trạm, mã hàng bên dưới${S.admin?'; bấm từng dòng để kiểm tra, chỉnh sửa':''}</small></h3>
 ${S.admin?`<div class="mu" style="margin:2px 0 6px">Đơn vị: <b>dòng</b> = một cặp mã trạm × mã hàng trong kế hoạch; <b>SL</b> = số lượng hàng.</div>`:''}
 <h4 class="plh">Nguồn số liệu ${vb}</h4><div class="plck">${plBtn(dir,'qd','',f0(T.nqd)+' dòng','Phiếu ghi đúng số QĐ',Q(T.dq)+' SL · phiếu có ghi số quyết định '+esc(sel))}${plBtn(dir,'du','',f0(T.ndu)+' dòng','Dự đoán (phiếu không ghi QĐ)',Q(T.pq)+' SL · trùng mã trạm + mã hàng của kế hoạch, ngày sau QĐ')}</div>
 <h4 class="plh">So với kế hoạch (theo trạm × mã hàng)</h4><div class="plck">${plBtn(dir,'ok','g',f0(T.ok)+' dòng','Khớp kế hoạch',Q(T.qn.ok)+' SL · đã '+vb+' đúng bằng số lượng kế hoạch')}${plBtn(dir,'thieu','w',f0(T.thieu)+' dòng','Thiếu so với kế hoạch','còn thiếu '+Q(T.qn.thieu)+' SL · đã '+vb+' nhưng ít hơn kế hoạch')}${plBtn(dir,'chua','',f0(T.chua)+' dòng','Chưa '+vb,'còn '+Q(T.qn.chua)+' SL · kế hoạch có nhưng chưa có phiếu nào')}${plBtn(dir,'vuot','r',f0(T.vuot)+' dòng','Vượt kế hoạch','thừa '+Q(T.qn.vuot)+' SL · đã '+vb+' nhiều hơn kế hoạch')}</div>
 <h4 class="plh">Phiếu ghi số QĐ ${esc(sel)} nhưng sai</h4><div class="plck">${plBtn(dir,'sma','r',f0(T.sma)+' phiếu','Sai mã hàng',Q(T.qn.sma)+' SL · đúng trạm kế hoạch nhưng mã hàng không có trong kế hoạch của trạm')}${plBtn(dir,'ntr','r',f0(T.ntr)+' phiếu','Sai trạm (ngoài kế hoạch)',Q(T.qn.ntr)+' SL · mã trạm không có trong kế hoạch')}${plBtn(dir,'som','r',f0(T.som)+' phiếu','Trước ngày quyết định',Q(T.qn.som)+' SL · ngày phiếu không sau ngày QĐ '+(p.from?vnd(p.from):''))}</div>
 <h4 class="plh">Chỉnh sửa của admin</h4><div class="plck">${plBtn(dir,'ed','',f0(T.ed)+' dòng','Đã chỉnh sửa','sửa số lượng kế hoạch, loại phiếu hoặc đưa phiếu vào kế hoạch')}${plBtn(dir,'ign','',f0(T.ign)+' phiếu','Lỗi đã bỏ qua','phiếu sai đã được admin xác nhận bỏ qua')}${PLK.st[dir]?plBtn(dir,'','','✕','Bỏ lọc','xem tất cả'):''}</div></div>
 <div class="card"><h3>Theo chi nhánh</h3>${tbl('plb'+dir,[{h:'Chi nhánh',k:'b',l:1},{h:'Số trạm',k:'ns'},{h:'Dòng trạm × mã',k:'lines'},{h:'SL kế hoạch',k:'q',f:x=>Q(x.q)},{h:'SL đã '+vb,k:'a',f:x=>Q(x.a)},{h:'%',k:'pct',f:x=>nf1.format(x.pct)+'%'},{h:'Khớp',k:'ok'},{h:'Thiếu',k:'thieu'},{h:'Chưa',k:'chua'},{h:'Vượt',k:'vuot'},{h:'Sai mã',k:'sma'},{h:'Sai trạm',k:'ntr'},{h:'Trước ngày QĐ',k:'som'}],R.B,{click:x=>{PLK.br[dir]=x.b;vPl(dir)}})}</div>
 <div class="card" id="plTbC"><h3>Chi tiết trạm × mã hàng <small id="plCnt"></small></h3><div id="plTb"></div></div>
 <div class="card" id="plBdC"><h3>Phiếu ghi số QĐ ${esc(sel)} nhưng sai trạm, sai mã hàng hoặc trước ngày quyết định <small id="plBc"></small></h3><div id="plBd"></div></div>`;
 const draw=()=>{const br=PLK.br[dir],stt=PLK.st[dir],q=lc(PLK.q[dir]);const okR=x=>(!br||x.b===br)&&(!q||lc([x.s,x.raw,x.cab,x.c,(x.codes||[]).join(' '),x.n||nmL(x.c)].join(' ')).includes(q));
  const BADK=['sma','ntr','som'];const rs=stt==='ign'||BADK.includes(stt)?[]:R.rows.filter(x=>okR(x)&&(!stt||(stt==='ed'?x.ed:stt==='qd'?x.dq>0:stt==='du'?x.pq>0:x.k===stt))),bs=stt==='ign'?R.ign.filter(okR):!stt?R.bad.filter(okR):BADK.includes(stt)?R.bad.filter(x=>okR(x)&&x.k===stt):[];
  $('#plTbC').style.display=stt==='ign'||BADK.includes(stt)?'none':'';$('#plBdC').style.display=stt&&!BADK.includes(stt)&&stt!=='ign'?'none':'';
  $('#plCnt').textContent=(stt&&PLDESC[stt]?'Đang xem: '+PLDESC[stt]+' · ':'')+f0(rs.length)+' dòng';$('#plBc').textContent=(stt&&PLDESC[stt]&&$('#plTbC').style.display==='none'?'Đang xem: '+PLDESC[stt]+' · ':'')+f0(bs.length)+' phiếu';
  $('#plTb').innerHTML=tbl('pld'+dir,[{h:'Trạm',k:'s',l:1},{h:'Mã tủ (KH)',k:'cab',l:1},{h:'CN',k:'b',l:1},{h:'Mã hàng',k:'c',l:1,f:x=>esc(x.codes.join(', '))},{h:'Tên hàng',l:1,v:x=>x.n||nmL(x.c),f:x=>esc((x.n||nmL(x.c)).slice(0,48))},{h:'SL kế hoạch',k:'q',f:x=>Q(x.q)},{h:'Theo QĐ',k:'dq',f:x=>x.dq?Q(x.dq):'–'},{h:'Dự đoán',k:'pq',f:x=>x.pq?Q(x.pq):'–'},{h:'Tổng đã '+vb,k:'a',f:x=>Q(x.a)},{h:'Chênh lệch',k:'df',f:x=>x.df?`<span class="${x.df>0?'red':'dn'}">${x.df>0?'+':''}${Q(x.df)}</span>`:'0'},{h:'Trạng thái',k:'k',v:x=>PLST[x.k][0],f:x=>plBadge(x.k)+(x.ed?' <span class="tag info" title="Admin đã chỉnh sửa">✎ đã sửa</span>':'')}],rs,{click:x=>plRowMd(R,x,sel,dir),sk:0,sd:1});
  $('#plBd').innerHTML=bs.length?tbl('plbd'+dir,[{h:'Ngày',k:'d',f:x=>vnd(x.d)},{h:'Mã trạm/tủ trong phiếu',k:'raw',l:1},{h:'Trạm',k:'s',l:1},{h:'CN',k:'b',l:1},{h:'Mã hàng',k:'c',l:1},{h:'Tên hàng',l:1,v:x=>nmL(x.c),f:x=>esc(nmL(x.c).slice(0,48))},{h:'Số lượng',k:'q',f:x=>Q(x.q)},{h:'Kế hoạch tại trạm có mã',k:'exp',l:1,f:x=>esc(x.exp||'–')},{h:'Kho',k:'wh',l:1,f:x=>esc(whShort(x.wh))},{h:'Lỗi',k:'k',v:x=>PLST[x.k][0],f:x=>plBadge(x.k)+(stt==='ign'?' <span class="tag info">đã bỏ qua</span>':'')}],bs,{sk:0,click:x=>plBadMd(R,x,sel,dir,stt==='ign')}):'<div class="empty">Không có phiếu sai trạm, sai mã hàng'+(br||q||stt?' theo bộ lọc':'')+'</div>'};
 draw();
 $('#plSel').onchange=e=>{PLK.sel[dir]=e.target.value;PLK.br[dir]='';vPl(dir)};$('#plBr').onchange=e=>{PLK.br[dir]=e.target.value;draw()};$('#plSt').onchange=e=>{PLK.st[dir]=e.target.value;vPl(dir)};
 $$('[data-pst]').forEach(b=>b.onclick=()=>{PLK.st[dir]=b.dataset.pst;vPl(dir).then(()=>{const k=b.dataset.pst,t=['sma','ntr','som','ign'].includes(k)?'#plBdC':'#plTbC';const e=$(t);if(k&&e)e.scrollIntoView({behavior:'smooth',block:'start'})})});
 let tm;$('#plQ').oninput=e=>{clearTimeout(tm);tm=setTimeout(()=>{PLK.q[dir]=e.target.value;draw()},200)};$('#plQ').onchange=e=>{PLK.q[dir]=e.target.value;draw()};
 $('#plX').onclick=()=>plXls(sel,R);{const b=$('#plAdd');if(b)b.onclick=()=>plAdd(dir)}$('#plU').onclick=()=>xlsPlanUpd(sel);$$('#p-'+(dir==='x'?'plan':'plw')+' [data-rdc]').forEach(b=>b.onclick=()=>renameDC(b.dataset.rdc));$$('#p-'+(dir==='x'?'plan':'plw')+' [data-cls]').forEach(b=>b.onclick=()=>editCls(b.dataset.cls))}
function plXls(dc,R){const W=R.dir==='w',vb=W?'thu hồi':'xuất',wb=XLSX.utils.book_new();
 addSheet(wb,'Theo chi nhánh',[['Chi nhánh','Số trạm','Dòng trạm × mã','SL kế hoạch','SL đã '+vb,'% '+vb,'Khớp','Thiếu','Chưa thực hiện','Vượt số lượng','Sai mã hàng','Sai trạm','Trước ngày QĐ']].concat(R.B.map(o=>[o.b,o.ns,o.lines,o.q,o.a,Math.round(o.pct*10)/10,o.ok,o.thieu,o.chua,o.vuot,o.sma,o.ntr,o.som])).concat([['TỔNG',R.T.sites,R.T.lines,R.T.q,R.T.a,Math.round(R.T.pct*10)/10,R.T.ok,R.T.thieu,R.T.chua,R.T.vuot,R.T.sma,R.T.ntr,R.T.som]]),[12,9,12,12,12,9,8,8,12,12,12,10,12]);
 wb.Props={Title:'Doi chieu '+dc};
 addSheet(wb,'Trạm x mã hàng',[['Trạm','Mã tủ (KH)','Chi nhánh','Mã hàng','Tên hàng','SL kế hoạch','Theo QĐ','Dự đoán','Tổng đã '+vb,'Chênh lệch','Trạng thái']].concat(R.rows.map(x=>[x.s,x.cab,x.b,x.codes.join(', '),x.n||nmL(x.c),x.q,x.dq,x.pq,x.a,x.df,PLST[x.k][0]])),[10,12,9,14,46,11,10,10,12,11,16]);
 addSheet(wb,'Sai tram - sai ma',[['Ngày','Mã trạm/tủ trong phiếu','Trạm','Chi nhánh','Mã hàng','Tên hàng','Số lượng','Kế hoạch tại trạm có mã','Kho','Số QĐ','Lỗi']].concat(R.bad.map(x=>[vnd(x.d),x.raw,x.s,x.b,x.c,nmL(x.c),x.q,x.exp||'',x.wh,x.dc,PLST[x.k][0]])),[11,16,10,9,10,46,9,20,26,22,18]);
 xWrite(wb,(W?'Doi_chieu_thu_hoi_':'Doi_chieu_cap_moi_')+dc.replace(/[\/\\]/g,'-')+'_'+ymd(new Date())+'.xlsx')}
/* ---- thêm kế hoạch ngay tại tab: chọn file → tách cấp mới / thu hồi → lưu → hiện kết quả ---- */
function plAdd(dir){if(!S.admin){adminLogin(()=>plAdd(dir));return}const fi=document.createElement('input');fi.type='file';fi.accept='.xlsx,.xlsm,.xls,.xlsb';
 fi.onchange=async()=>{const f=fi.files[0];if(!f)return;ld('Đang đọc kế hoạch…');let d,r;try{d=await detect(f);if(d.t!=='plan'){ld('');toast('File này không phải file kế hoạch'+(d.t!=='?'?' (tool nhận ra là '+(LBL[d.t]||d.t)+')':'')+'. File kế hoạch cần dòng mã hàng 6 số và cột mã tủ/mã trạm.',7000);return}
  r=parsePlan(d.wb);if(!r.data){ld('');toast(r.L.map(x=>x[1]).join(' · '),7000);return}r.data.name=f.name;r.sug=await planSugg(r.data)}catch(e){ld('');toast('Lỗi khi đọc: '+(e.message||e),6000);return}ld('');plAddMd(f.name,r,dir)};fi.click()}
function plAddMd(name,r,dir){const p=r.data,its=p.items,dt=planDate(name);const cnt=()=>{const x=its.filter(i=>i.dir==='x').length;return`<b>${x}</b> mã cấp mới · <b>${its.length-x}</b> mã thu hồi`};
 openMd(`<h3>Thêm kế hoạch – ${esc(name.replace(/^[0-9a-f]{8}-/,''))}</h3>
 <div class="mu" style="margin-bottom:8px">${r.L.filter(x=>x[0]!=='info').map(x=>esc(String(x[1]).replace(/<[^>]+>/g,''))).join(' · ')}</div>
 <div class="fm" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,180px);align-items:end"><label>Tên giai đoạn (để phân biệt kế hoạch cùng số QĐ)<input type="text" id="paPh" placeholder="ví dụ Phase 3" value="${esc((/phase[ _-]*(\d)/i.exec(name)||[])[1]?'Phase '+(/phase[ _-]*(\d)/i.exec(name))[1]:'')}"></label><label>Số quyết định (DC)<input type="text" id="paDc" placeholder="ví dụ 2026_392823" value="${esc(r.sug&&r.sug[0]?r.sug[0][0]:'')}"></label><label>Ngày quyết định<input type="date" id="paDt" value="${esc(dt)}"></label></div>
 <div class="mu" style="margin:4px 0 8px">Gợi ý theo số trạm trùng trong phiếu: ${(r.sug||[]).map(s=>`<span class="chip" data-pas="${esc(s[0])}">${esc(s[0])} · ${s[1]} trạm</span>`).join(' ')||'không có'} · chỉ tính phiếu từ ngày hôm sau ngày quyết định</div>
 <div style="margin:6px 0">Tool tự tách: <span id="paCnt">${cnt()}</span> (cột có chữ recall, remove, thu hồi là thu hồi). Sửa nếu cần:</div>
 <div class="tw" style="max-height:42vh"><table><thead><tr><th class="l">Tên hàng trong kế hoạch</th><th class="l">Mã hàng</th><th>Tổng SL</th><th class="l">Loại</th></tr></thead><tbody>${its.map((x,j)=>`<tr><td class="l">${esc((x.n||'').replace(/^#\s*/,''))}</td><td class="l">${esc(x.codes.join(', '))}</td><td>${Q(p.rows.reduce((a,rw)=>a+(rw[1][j]||0),0))}</td><td class="l"><select data-pad="${j}"><option value="x" ${x.dir==='x'?'selected':''}>Cấp mới</option><option value="w" ${x.dir==='w'?'selected':''}>Thu hồi</option></select></td></tr>`).join('')}</tbody></table></div>
 <div class="act"><button class="btn" type="button" onclick="closeMd()">Hủy</button><button class="btn p" type="button" id="paOk">Lưu và xem kết quả</button></div>`);
 $$('[data-pas]').forEach(c=>c.onclick=()=>{$('#paDc').value=c.dataset.pas});
 $$('[data-pad]').forEach(s=>s.onchange=()=>{its[+s.dataset.pad].dir=s.value;$('#paCnt').innerHTML=cnt()});
 $('#paOk').onclick=async()=>{const dcn=normDC($('#paDc').value)||('KH '+name.replace(/\.[^.]+$/,'').replace(/^[0-9a-f]{8}-/,'').slice(0,40));const ph=($('#paPh').value||'').trim();const dc=ph?dcn+' · '+ph:dcn;
  if(D.idx.plans.includes(dc)&&!confirm('Đã có kế hoạch '+dc+'. Thay bằng file này?'))return;
  ld('Đang lưu kế hoạch…');try{const pl={dc,dcn,from:$('#paDt').value||'',name,sheet:p.sheet,items:its,rows:p.rows,upd:Date.now(),dv2:1};await ST.set('plan:'+dc,pl);D.plans[dc]=pl;if(!D.idx.plans.includes(dc))D.idx.plans.push(dc);
   await rebuildDC();D.idx.log=(D.idx.log||[]).concat([{u:Date.now(),f:name,t:LBL.plan,l:'ok',m:dc}]).slice(-200);D.idx.upd=Date.now();await ST.set('idx',D.idx);
   PLK.sel.x=PLK.sel.w=dc;PLK.br.x=PLK.br.w='';PLK.st.x=PLK.st.w='';closeMd();toast('Đã lưu kế hoạch '+dc);
   const hx=its.some(i=>i.dir==='x'),hw=its.some(i=>i.dir==='w');menu();show(dir==='w'&&hw||!hx?'plw':'plan')}catch(e){console.error(e);toast('Lỗi khi lưu: '+(e.message||e),6000)}finally{ld('')}}}

/* ---- kiểm tra & chỉnh sửa (admin): lưu vào kế hoạch p.ov ---- */
async function plSaveOv(dc,dir,fn){const p=await loadPlan(dc);const ov=p.ov||(p.ov={});for(const k of['ex','ign'])ov[k]=ov[k]||[];for(const k of['map','q','add'])ov[k]=ov[k]||{};fn(ov);
 ov.by=(ov.by||[]).concat([{u:Date.now()}]).slice(-50);p.upd=Date.now();ld('Đang lưu…');try{await ST.set('plan:'+dc,p);D.plans[dc]=p;toast('Đã lưu chỉnh sửa');closeMd();await vPl(dir)}catch(e){toast('Lỗi khi lưu: '+(e.message||e),6000)}finally{ld('')}}
function plLinesT(L,ed){if(!L.length)return'<div class="mu">Không có phiếu</div>';return`<div class="tw" style="max-height:34vh"><table><thead><tr><th class="l">Ngày</th><th class="l">Mã trạm/tủ trong phiếu</th><th class="l">Mã hàng</th><th>SL</th><th class="l">Kho</th><th class="l">Số QĐ</th><th class="l">Căn cứ</th>${ed?'<th>Tính</th>':''}</tr></thead><tbody>${L.map(x=>`<tr><td class="l">${vnd(x.l[0])}</td><td class="l">${esc(x.l[1])}</td><td class="l">${esc(x.l[2])}</td><td>${Q(x.l[3])}</td><td class="l">${esc(whShort(x.l[5]))}</td><td class="l">${esc(x.l[6]||'–')}</td><td class="l">${x.src==='qd'?'Theo QĐ':'Dự đoán'}</td>${ed?`<td><input type="checkbox" data-plk="${esc(x.key)}" ${x.x?'':'checked'}></td>`:''}</tr>`).join('')}</tbody></table></div>`}
function plRowMd(R,x,dc,dir){const vb=dir==='w'?'thu hồi':'xuất',ad=S.admin,k=x.s+'|'+x.i;const L=x.L.map(o=>({...o,x:0})).concat(x.XL.map(o=>({...o,x:1})));
 openMd(`<h3>Kiểm tra ${esc(x.s)} · ${esc(x.codes.join(', '))}<small> ${esc(x.n||nmL(x.c))}</small></h3>
 <div class="k" style="margin:6px 0">${kpi('SL kế hoạch',Q(x.q),x.q!==x.q0?'file kế hoạch: '+Q(x.q0):'')}${kpi('Đã '+vb,Q(x.a),'Theo QĐ '+Q(x.dq)+' · Dự đoán '+Q(x.pq))}${kpi('Chênh lệch',(x.df>0?'+':'')+Q(x.df),PLST[x.k][0],x.k==='ok'?'g':'w')}</div>
 ${ad?`<div class="fm" style="grid-template-columns:minmax(0,220px) 1fr;align-items:end"><label>Sửa SL kế hoạch tại trạm<input type="number" step="any" id="pqv" value="${x.q}"></label><div class="mu">Bỏ chọn ô "Tính" để loại phiếu không thuộc kế hoạch này (ví dụ phiếu dự đoán sai).</div></div>`:''}
 <h4 style="margin:10px 0 6px">Phiếu ${vb} được tính cho dòng này</h4>${plLinesT(L,ad)}
 <div class="act">${ad&&(x.q!==x.q0||x.XL.length)?'<button class="btn" type="button" id="prst">Khôi phục như file</button>':''}<button class="btn" type="button" onclick="closeMd()">Đóng</button>${ad?'<button class="btn p" type="button" id="pok">Lưu</button>':''}</div>`);
 if(!ad)return;
 $('#pok').onclick=()=>{const v=num($('#pqv').value);const un=$$('[data-plk]').filter(c=>!c.checked).map(c=>c.dataset.plk),ck=$$('[data-plk]').filter(c=>c.checked).map(c=>c.dataset.plk);
  plSaveOv(dc,dir,ov=>{if(v!==x.q0)ov.q[k]=v;else delete ov.q[k];ov.ex=ov.ex.filter(e=>!ck.includes(e)).concat(un.filter(e=>!ov.ex.includes(e)))})};
 const rb=$('#prst');if(rb)rb.onclick=()=>plSaveOv(dc,dir,ov=>{delete ov.q[k];const ks=L.map(o=>o.key);ov.ex=ov.ex.filter(e=>!ks.includes(e))})}
function plBadMd(R,x,dc,dir,isIgn){const ad=S.admin,its=R.its,vb=dir==='w'?'thu hồi':'xuất';const guess=its.find(it=>it.codes.flatMap(eqc).includes(x.c));
 const why={sma:`Trạm ${esc(x.s)} có trong kế hoạch nhưng mã hàng ${esc(x.c)} không có (kế hoạch tại trạm có mã: ${esc(x.exp||'–')}).`,ntr:`Mã trạm ${esc(x.raw)} (${esc(x.s)}) không có trong kế hoạch.`,som:`Ngày phiếu ${vnd(x.d)} không sau ngày quyết định ${R.p.from?vnd(R.p.from):''}.`}[x.k];
 openMd(`<h3>${plBadge(x.k)} ${esc(x.s)} · ${esc(x.c)}<small> ${esc(nmL(x.c))}</small></h3><div class="al warn" style="margin:6px 0">${why}</div>
 ${plLinesT([{l:x.l,src:'qd',key:x.key}],false)}
 ${ad&&!isIgn&&x.k!=='som'?`<div class="fm" style="margin-top:10px"><label>Tính phiếu này là mã kế hoạch<select id="pbi">${its.map(it=>`<option value="${it.i}" ${guess&&guess.i===it.i?'selected':''}>${esc(it.codes.join(', '))} – ${esc((it.n||'').replace(/^#\s*/,'').slice(0,50))}</option>`).join('')}</select></label><label><input type="checkbox" id="pba" checked> Cộng thêm ${Q(x.q)} vào số lượng kế hoạch của trạm ${esc(x.s)} nếu trạm chưa có mã này</label></div>`:''}
 <div class="act"><button class="btn" type="button" onclick="closeMd()">Đóng</button>${ad?(isIgn?'<button class="btn p" type="button" id="pbu">Báo lỗi lại</button>':`<button class="btn" type="button" id="pbg">Bỏ qua lỗi này</button>${x.k!=='som'?'<button class="btn p" type="button" id="pbk">Đưa vào kế hoạch</button>':''}`):''}</div>`);
 if(!ad)return;const g=id=>$(id);
 if(g('#pbu'))g('#pbu').onclick=()=>plSaveOv(dc,dir,ov=>{ov.ign=ov.ign.filter(e=>e!==x.key)});
 if(g('#pbg'))g('#pbg').onclick=()=>plSaveOv(dc,dir,ov=>{if(!ov.ign.includes(x.key))ov.ign.push(x.key)});
 if(g('#pbk'))g('#pbk').onclick=()=>{const i=+g('#pbi').value,addQ=g('#pba').checked;const row=R.rows.find(r=>r.s===x.s&&r.i===i);
  plSaveOv(dc,dir,ov=>{ov.map[x.key]=i;if(addQ&&!(row&&row.q>0)){const k=x.s+'|'+i;ov.add[k]=(ov.add[k]||0)+x.q}})}}

/* ================= KẾ HOẠCH PHASE 3: điều hành luồng hàng — thu hồi Phase 2 dùng lại, Dumez cấp mới, cấp bổ sung, thu về, điều chuyển ================= */
(()=>{if(!document.getElementById('p-p3')){const s=document.createElement('section');s.className='pg';s.id='p-p3';const a=document.getElementById('p-plw')||document.querySelector('main section.pg:last-of-type');if(a)a.after(s);else(document.querySelector('main')||document.body).appendChild(s)}
 const st=document.createElement('style');st.textContent=`body[data-tab="p3"] #gfl>label[for="fA"],body[data-tab="p3"] #fA,body[data-tab="p3"] #gfl>label[for="fB"],body[data-tab="p3"] #fB,body[data-tab="p3"] #fBr{display:none}
.p3f{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:12px}.p3f>div{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px 14px;cursor:pointer}.p3f>div:hover{border-color:var(--acc)}
.p3f h4{margin:0 0 2px;font-size:13.5px}.p3f p{margin:4px 0;font-size:12px;color:var(--mut);line-height:1.5}.p3f .pb{height:7px;background:var(--line2);border-radius:4px;overflow:hidden;margin:6px 0 2px;position:relative}.p3f .pb i{position:absolute;left:0;top:0;bottom:0;border-radius:4px}
.p3t{display:flex;gap:2px;border-bottom:1px solid var(--line);margin:0 0 12px;flex-wrap:wrap}.p3t button{border:0;background:none;border-bottom:3px solid transparent;padding:8px 14px;cursor:pointer;font:inherit;font-weight:500;color:var(--mut)}.p3t button.on{border-bottom-color:var(--acc);color:var(--ink)}.p3t .tag{margin-left:5px}
.p3bar{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px}.p3bar label{display:flex;flex-direction:column;font-size:12px;color:var(--mut);gap:3px}.p3bar label.g{flex:1;min-width:220px}.p3bar .r{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap}
.p3c rect{transition:opacity .15s}.p3c rect:hover{opacity:.8}.p3lg{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:var(--mut);margin-top:4px}.p3lg i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.p3sg{padding:6px 0}.p3sg>div{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--line2);font-size:13px}.p3sg>div:last-child{border:0}.p3sg b{font-weight:600}.p3sg p{margin:2px 0 0;color:var(--mut);font-size:12.5px}.p3sg .dt{width:9px;height:9px;border-radius:50%;margin-top:6px;flex:none}
@media(max-width:900px){.p3f{grid-template-columns:1fr}}`;document.head.appendChild(st)})();
const P3={cfg:null,sub:'th',br:'',g:'',q:'',wk:'',st:''};
const P3N={DUMEZ:'Dumez',MADELINE:'Madeline',KHAC:'Kho khác'};
const P3ROT=new Set(['288430','288432','295405']);/* kho ROT1 chỉ cấp BPQ7, PM5, VBPe3p */
const p3IsDz=(w,c,code)=>{const rot=/natcom_rotational1\b/i.test(String(c||''))||/natcom company'?s?\s*reuse stock|natcom_rotational1\b/i.test(String(w||''));if(rot)return!code||P3ROT.has(String(code));return/natcom_new\b/i.test(String(c||''))||/stocks\s*dumez(?![_\w])|natcom_new\b/i.test(String(w||''))};/* Dumez = 2 kho: NEW (Stocks DUMEZ / NATCOM_NEW) và ROT1 (Natcom Company' Reuse Stock / NATCOM_ROTATIONAL1) */
const p3Node=(w,c,code)=>{w=String(w||'');if(/madeline/i.test(w))return'MADELINE';if(p3IsDz(w,c,code))return'DUMEZ';const b=whBr(w);return b==='CTY'?'KHAC':(!b||b==='?')?'KHAC':b};
const p3NN=n=>P3N[n]||n;
const p3NormNode=s=>{s=String(s||'').trim().toUpperCase();if(/MADELINE/.test(s))return'MADELINE';if(/DUMEZ|KHO TỔNG|CÔNG TY|CTY/.test(s))return'DUMEZ';const m=/^OUE\s*0?(\d)$/.exec(s);if(m)return'OUE0'+m[1];return BRS.includes(s)?s:s};
async function p3Cfg(){if(!P3.cfg){try{P3.cfg=(await ST.get('p3cfg'))||{}}catch(e){P3.cfg={}}}const c=P3.cfg;c.dl=c.dl||'2027-01-31';c.d3=c.d3||'2026-12-05';c.days=c.days||14;c.alloc=c.alloc||{};return c}
async function p3SaveCfg(){await ST.set('p3cfg',P3.cfg)}
const p3Days=(a,b)=>Math.round((new Date(b+'T00:00:00Z')-new Date(a+'T00:00:00Z'))/864e5);
const p3Today=()=>new Date().toISOString().slice(0,10);
const p3Nm=s=>String(s||'').replace(/^#\s*/,'').replace(/[_ ]add$/i,'').replace(/\s+/g,' ').trim();
/* chọn kế hoạch P2 (có mã thu hồi) và P3 (cấp mới) */
const P3KN={'2026_396075':'2026-12-05','2026_392823':'2026-10-23'};/* ngày ký phê duyệt cuối cùng trên văn bản */
/* mẫu kế hoạch Phase 2, Phase 3 nằm trên Google Sheet (mục maukh), không nằm trong mã */
let KHM=null;async function khMau(){if(!KHM){try{KHM=(await ST.get('maukh'))||{}}catch(e){KHM={}}}return KHM}
async function p3Fix(k,p){let ch=false;const P2SEED=(await khMau()).p2;
 if(P2SEED&&/phase[ _-]*3[ _-]*2nd|_2nd/i.test(p.name||'')&&!p.items.some(i=>i.inf)&&p.items.filter(i=>i.dir==='w').length<P2SEED.items.filter(i=>i.dir==='w').length){p.items=JSON.parse(JSON.stringify(P2SEED.items));p.rows=P2SEED.rows;p.sheet=P2SEED.sheet;p.ov=null;ch=true}const is3=/phase[ _-]*3[ _-]*3rd|3rd[ _-]*time/i.test(p.name||'');let base=String(p.dcn||String(k).split(' · ')[0]).split('/')[0];
 if(is3&&base==='2026_392823'){p.dcn=normDC('2026_396075/AP-DAO_DEPT')||'2026_396075';base='2026_396075';ch=true}
 const kn=P3KN[base];if(kn&&(!p.from||p.from===planDate(p.name))&&p.from!==kn){p.from=kn;ch=true}
 if(ch){p.upd=Date.now();try{await ST.set('plan:'+k,p);await rebuildDC()}catch(e){}}}
async function p3Seed(){for(const k of D.idx.plans){const p=await loadPlan(k);if(p&&(/phase[ _-]*3[ _-]*3rd|3rd[ _-]*time/i.test(p.name||'')||String(p.dcn||k).startsWith('2026_396075')))return false}
 const P3SEED=(await khMau()).p3;if(!P3SEED)return false;
 const dcn=normDC('2026_396075/AP-DAO_DEPT')||'2026_396075',k=String(dcn).split('/')[0]+' · Phase 3';
 const p={dc:k,dcn,from:'2026-12-05',name:'20261203_14-29_Annex_0_Phase_3_3rd_time_1.xlsx',sheet:P3SEED.sheet,items:JSON.parse(JSON.stringify(P3SEED.items)),rows:P3SEED.rows,upd:Date.now(),dv2:1,seed:1};
 D.plans[k]=p;if(!D.idx.plans.includes(k))D.idx.plans.push(k);const c=await p3Cfg();c.p3=k;
 if(S.admin){try{await ST.set('plan:'+k,p);await rebuildDC();D.idx.log=(D.idx.log||[]).concat([{u:Date.now(),f:p.name,t:LBL.plan,l:'ok',m:k}]).slice(-200);D.idx.upd=Date.now();await ST.set('idx',D.idx);await p3SaveCfg()}catch(e){console.error(e)}}return true}
async function p3Pick(){await p3Seed();const c=await p3Cfg();const L=[];for(const k of D.idx.plans){const p=await loadPlan(k);if(p)await p3Fix(k,p);if(p)L.push({k,p,nw:p.items.filter(i=>i.dir==='w').length,nx:p.items.filter(i=>i.dir==='x').length})}
 const byF=(a,b)=>(a.p.from||'')<(b.p.from||'')?-1:1;if(!L.length)return{L};
 let p2=L.find(x=>x.k===c.p2),p3=L.find(x=>x.k===c.p3);
 if(!p3){const xs=L.filter(x=>x.nx).sort(byF);p3=xs.filter(x=>x.nw===0).pop()||xs.pop()}
 if(!p2){p2=L.filter(x=>x.nw&&x!==p3&&(x.p.from||'')<=(p3&&p3.p.from||'9')).sort(byF).pop()||L.filter(x=>x.nw&&x!==p3).pop()||null}
 return{L,p2,p3}}
function p3Groups(p2,p3){const wIts=p2?p2.items.map((it,i)=>({...it,i})).filter(it=>it.dir==='w'):[];const G=[];
 p3.items.forEach((it,i)=>{if(it.dir!=='x')return;const cs=new Set(it.codes.flatMap(eqc));const m=wIts.find(w=>w.codes.flatMap(eqc).some(x=>cs.has(x)));
  G.push({k:'c'+String(it.codes[0]).trim(),i3:i,i2:m?m.i:null,n:p3Nm(it.n),n2:m?p3Nm(m.n):'',codes:it.codes,cs:new Set([...cs,...(m?m.codes.flatMap(eqc):[])]),reuse:!!m})});
 const used=new Set(G.filter(g=>g.reuse).map(g=>g.i2));
 const R=wIts.filter(w=>!used.has(w.i)).map(w=>({k:'r'+String(w.codes[0]).trim(),i2:w.i,n:p3Nm(w.n),codes:w.codes,cs:new Set(w.codes.flatMap(eqc))}));return{G,R}}
/* phiếu chuyển kho (lưu trong doc.tf khi nạp file tổng xuất / tổng nhập) */
async function p3Tf(from){const X=[],W=[];for(const t of['x','w'])for(const ym of D.idx.months[t]||[]){if(from&&ym<from.slice(0,7))continue;const doc=await loadMov(t,ym);if(!doc||!doc.tf)continue;for(const l of doc.tf){if(from&&l[0]<=from)continue;(t==='x'?X:W).push(l)}}return{X,W}}
const p3HasTf=()=>!!(D.idx.tfv);
/* tính toàn bộ */
async function p3Calc(){const pk=await p3Pick();if(!pk.p3)return{pk};const c=await p3Cfg();const p3=pk.p3.p,p2=pk.p2?pk.p2.p:null;
 const{G,R}=p3Groups(p2,p3);const P3D=c.d3||p3.from||'';const f0=p3.from;p3.from=P3D;let R3;try{R3=await plCheck(pk.p3.k,'x',{strict:1})}finally{p3.from=f0}/* xuất ra trạm Phase 3: từ ngày QĐ Phase 3 + 1 */;const _r3=R3,R2=pk.p2?await plCheck(pk.p2.k,'w'):null;
 const B0=()=>Object.fromEntries(BRS.map(b=>[b,0]));const M={};for(const g of G.concat(R))M[g.k]={need:B0(),iss:B0(),rp:B0(),ra:B0(),rq:{},last:{}};
 for(const r of R3.rows||[]){const g=G.find(x=>x.i3===r.i);if(!g||!(r.b in M[g.k].need))continue;M[g.k].need[r.b]+=r.q;M[g.k].iss[r.b]+=r.a}
 if(R2)for(const r of R2.rows||[]){for(const g of G.concat(R)){if(g.i2!==r.i||!(r.b in M[g.k].rp))continue;M[g.k].rp[r.b]+=r.q;M[g.k].ra[r.b]+=r.a;for(const x of r.L){const d=x.l[0];if(!M[g.k].last[r.b]||d>M[g.k].last[r.b])M[g.k].last[r.b]=d}}}
 /* phiếu chuyển kho */
 const fr=[p2&&p2.from,p3.from].filter(Boolean).sort()[0]||'';const TF=await p3Tf(fr);const c2g=new Map();for(const g of G.concat(R))for(const x of g.cs)if(!c2g.has(x))c2g.set(x,g.k);
 const XO={},WI={},TFL=[];for(const g of G.concat(R)){XO[g.k]={};WI[g.k]={}}
 const add=(o,a,b,q)=>{(o[a]=o[a]||{})[b]=((o[a]||{})[b]||0)+q};
 const TFO=[],DCOK=new Set([p3.dcn||pk.p3.k,p2&&(p2.dcn||pk.p2.k)].filter(Boolean).map(x=>String(x).split(/[\/ ]/)[0].trim().toUpperCase()));
 const GM=Object.fromEntries(G.concat(R).map(g=>[g.k,g])),p3d=P3D,p2d=(p2&&p2.from)||p3d;
 for(const[src,L]of[['x',TF.X],['w',TF.W]])for(const l of L){const gk=c2g.get(l[3]);if(!gk)continue;const fn=p3Node(l[1],'',l[3]),tn=p3Node(l[2],'',l[3]);if(fn===tn)continue;
  if(p3d&&l[0]<p3d)continue;/* cấp về chi nhánh, điều chuyển, trả hàng: từ ngày QĐ Phase 3 */
  {const db=String(l[6]||'').split('/')[0].trim().toUpperCase();if(!db||!DCOK.has(db)){TFO.push({src,d:l[0],from:l[1],to:l[2],fn,tn,c:l[3],q:l[4],doc:l[5]||'',dc:l[6]||'',g:gk});continue}}/* chỉ tính phiếu chuyển kho ghi số QĐ Phase 3 (hoặc Phase 2 khi trả hàng thu hồi) *//* mọi phiếu chuyển kho của Phase 3 (Dumez cấp, điều chuyển, trả hàng dư) chỉ tính từ ngày QĐ Phase 3 + 1 */TFL.push({src,d:l[0],from:l[1],to:l[2],fn,tn,c:l[3],q:l[4],doc:l[5]||'',dc:l[6]||'',g:gk});
  if(src==='x')add(XO[gk],fn,tn,l[4]);else{add(WI[gk],tn,fn,l[4]);if(BRS.includes(tn)){const m=M[gk].last;if(!m[tn]||l[0]>m[tn])m[tn]=l[0]}}}
 /* phiếu xuất trạm dự đoán (không ghi số QĐ) chỉ được tính trong phạm vi nguồn Phase 3 chi nhánh đã có: thu hồi Phase 2 (nhóm dùng lại) + hàng nhận chuyển có ghi số QĐ */
 const XL=[];for(const g of G){for(const b of BRS){const rows=(R3.rows||[]).filter(r=>r.i===g.i3&&r.b===b);if(!rows.length)continue;
   let src=(g.reuse?M[g.k].ra[b]:0)+Object.values(WI[g.k][b]||{}).reduce((a,q)=>a+q,0);for(const r of rows)src-=r.dq;
   const lines=rows.flatMap(r=>r.L.filter(x=>x.src==='du').map(x=>({r,x}))).sort((a,b)=>a.x.l[0]<b.x.l[0]?-1:1);
   for(const{r,x}of lines){const q=x.l[3];if(src>=q-1e-9){src-=q;continue}const keep=Math.max(0,src);src=Math.max(0,src-q);const cut=q-keep;r.pq-=cut;x.cut=cut;XL.push({d:x.l[0],s:r.s,b,raw:x.l[1],c:x.l[2],n:p3Nm(r.n),q:cut,wh:x.l[5],g:g.k})}
   for(const r of rows){r.pq=Math.round(r.pq*1000)/1000;r.a=r.dq+r.pq;r.df=Math.round((r.a-r.q)*1000)/1000;r.k=r.a<=0?'chua':Math.abs(r.df)<1e-9?'ok':r.df>0?'vuot':'thieu';r.L=r.L.filter(x=>!(x.cut>=x.l[3]-1e-9))}
   M[g.k].iss[b]=rows.reduce((a,r)=>a+r.a,0)}}
 /* phương án theo chi nhánh: mặc định thiếu lấy Dumez, dư trả Dumez; admin/TH23 ghi đè */
 const AL={};for(const g of G.concat(R)){AL[g.k]={};for(const b of BRS){const m=M[g.k],need=m.need[b],rp=m.rp[b];let def=[];
   if(g.i3==null){if(rp>0)def=[{d:'out',n:'DUMEZ',q:rp}]}else if(!g.reuse){if(need>0)def=[{d:'in',n:'DUMEZ',q:need}]}else{const bal=rp-need;if(bal<0)def=[{d:'in',n:'DUMEZ',q:-bal}];else if(bal>0)def=[{d:'out',n:'DUMEZ',q:bal}]}
   const ov=(c.alloc[g.k]||{})[b];AL[g.k][b]={L:ov?ov:def,src:ov?'pa':'auto'}}}
 /* chỉ số theo chi nhánh × nhóm */
 const S={};const W=[];const today=p3Today();
 for(const g of G.concat(R)){S[g.k]={};const m=M[g.k];for(const b of BRS){const al=AL[g.k][b].L;const pin=al.filter(x=>x.d==='in').reduce((a,x)=>a+x.q,0),pout=al.filter(x=>x.d==='out').reduce((a,x)=>a+x.q,0);
   const recv=Object.entries(WI[g.k][b]||{}).reduce((a,[n,q])=>a+q,0),sent=Object.entries(XO[g.k]).reduce((a,[n,o])=>a+(n!==b?(o[b]||0):0),0),out=Object.entries(XO[g.k][b]||{}).reduce((a,[n,q])=>a+q,0);
   const stock=Math.round(((g.reuse||g.i3==null?m.ra[b]:0)+recv-m.iss[b]-out)*1000)/1000;
   const o={b,need:m.need[b],iss:m.iss[b],rp:m.rp[b],ra:m.ra[b],pin,pout,recv,sent,out,stock,last:m.last[b]||'',al};S[g.k][b]=o;
   const nm=g.n+(g.reuse&&g.n2&&g.n2!==g.n?' (thu hồi: '+g.n2+')':'');
   if(pin>0&&recv<pin){W.push({t:'nhan',b,g:g.k,gn:nm,plan:pin,act:recv,df:recv-pin,sug:sent>recv?`Kho xuất đã chuyển ${Q(sent)}, chi nhánh mới nhập ${Q(recv)}: kiểm tra hàng đang trên đường hoặc chi nhánh chưa làm phiếu nhập`:`Lập yêu cầu xuất từ ${al.filter(x=>x.d==='in').map(x=>p3NN(x.n)+' '+Q(x.q)).join(', ')}`})}
   const left=Math.max(0,m.need[b]-m.iss[b]);
   if(stock>0&&left>0){const dd=o.last?p3Days(o.last,today):null;W.push({t:'kho',b,g:g.k,gn:nm,plan:left,act:Math.min(stock,left),df:Math.min(stock,left),days:dd,sev:dd!=null&&dd>=c.days?'err':'warn',sug:`Còn ${Q(left)} chưa xuất ra trạm trong khi kho đang có ${Q(stock)}${dd!=null?' · nằm kho '+dd+' ngày':''}`})}
   {const src=(g.reuse||g.i3==null?m.ra[b]:0)+recv;if(m.iss[b]>src+1e-9)W.push({t:'am',b,g:g.k,gn:nm,plan:src,act:m.iss[b],df:src-m.iss[b],sev:'err',sug:`Đã xuất ra trạm ${Q(m.iss[b])} nhưng nguồn (thu hồi + nhận chuyển) chỉ có ${Q(src)}: kiểm tra lấy nhầm hàng dự án khác hoặc thiếu phiếu nhập, phiếu thu hồi`})}
   if(pout>0&&out<pout&&stock>0){const dd=o.last?p3Days(o.last,today):null;W.push({t:'tra',b,g:g.k,gn:nm,plan:pout,act:out,df:out-pout,days:dd,sev:dd!=null&&dd>=c.days?'err':'warn',sug:`Phương án: ${al.filter(x=>x.d==='out').map(x=>'chuyển '+p3NN(x.n)+' '+Q(x.q)).join(', ')}; đã chuyển ${Q(out)}`})}
   for(const[n,q]of Object.entries(XO[g.k][b]||{})){const pl=al.filter(x=>x.d==='out'&&x.n===n).reduce((a,x)=>a+x.q,0);if(q>pl)W.push({t:'pa',b,g:g.k,gn:nm,plan:pl,act:q,df:q-pl,sug:pl?`Chuyển ${p3NN(n)} ${Q(q)}, phương án chỉ ${Q(pl)}`:`Chuyển ${Q(q)} đến ${p3NN(n)}: không có trong phương án (${al.filter(x=>x.d==='out').map(x=>p3NN(x.n)+' '+Q(x.q)).join(', ')||'không chuyển'})`})}}}
 /* tồn kho thực tế theo báo cáo tồn kho */
 const TKD=await tkLoad(),TK={};for(const g of G.concat(R))TK[g.k]={};if(TKD)for(const r of TKD.rows){const gk=c2g.get(r[2]);if(!gk)continue;const n=p3TkNode(r[0],r[1],r[2]);if(!n)continue;TK[gk][n]=(TK[gk][n]||0)+r[3]}
 for(const g of G.concat(R)){if(!TKD)break;for(const b of BRS){const o=S[g.k][b],tk=TK[g.k][b]||0,left=Math.max(0,o.need-o.iss);o.tk=tk;const nm=g.n;
   const pend=Math.max(0,o.pin-o.recv);if(g.i3!=null&&left>0&&tk+pend<left)W.push({t:'tk',b,g:g.k,gn:nm,plan:left,act:tk,df:tk+pend-left,sev:'err',sug:`Còn phải cấp ra trạm ${Q(left)}, kho chi nhánh đang có ${Q(tk)} (tồn kho ${vnd(TKD.d)})${pend?', theo phương án còn được nhận '+Q(pend):''}; vẫn thiếu ${Q(left-tk-pend)}, cần bổ sung phương án${TK[g.k].DUMEZ?' · Dumez còn '+Q(TK[g.k].DUMEZ):' · Dumez hết hàng'}`});
   if((g.reuse||g.i3==null)&&o.stock>0&&o.stock-tk>=Math.max(1,o.stock*0.1))W.push({t:'lt',b,g:g.k,gn:nm,plan:o.stock,act:tk,df:tk-o.stock,sev:'warn',sug:`Theo phiếu (thu hồi + nhận − xuất trạm − chuyển đi) còn ${Q(o.stock)}, nhưng tồn kho thực tế ${vnd(TKD.d)} chỉ có ${Q(tk)}: kiểm tra phiếu thu hồi chưa nhập kho hoặc hàng đã xuất cho việc khác`})}}
 /* trạm */
 const ST3=new Map();for(const r of R3.rows||[]){let o=ST3.get(r.s);if(!o){o={s:r.s,b:r.b,cab:r.cab,rows:[],bad:[],rec:[]};ST3.set(r.s,o)}o.rows.push(r)}
 const ownDC=!p2||String(p2.dcn||pk.p2.k).split(/[\/ ]/)[0]!==String(p3.dcn||pk.p3.k).split(/[\/ ]/)[0];
 for(const x of R3.bad||[]){if(x.k!=='sma'&&x.k!=='sqd'&&!(x.k==='som'&&ownDC))continue;const o=ST3.get(x.s);if(o)o.bad.push(x)}/* phiếu cùng số QĐ nhưng trước ngày QĐ Phase 3 hoặc ở trạm ngoài Phase 3 là của Phase 2: không báo lỗi */
 if(R2)for(const r of R2.rows||[]){const o=ST3.get(r.s);if(o)o.rec.push(r)}
 for(const o of ST3.values()){o.n=o.rows.length;o.ok=o.rows.filter(r=>r.k==='ok').length;o.q=o.rows.reduce((a,r)=>a+r.q,0);o.a=o.rows.reduce((a,r)=>a+Math.min(r.a,r.q),0);o.any=o.rows.some(r=>r.a>0);
  o.sai=o.rows.filter(r=>r.k==='vuot'||(r.k==='thieu'&&r.a>0)).length+o.bad.length;o.miss=o.rows.filter(r=>r.a<=0);
  o.st=!o.any?'chua':o.sai?'sai':o.ok+o.rows.filter(r=>r.k==='vuot').length===o.n?'du':'dang';
  for(const r of o.rows)if(r.a>0&&Math.abs(r.df)>1e-9)W.push({t:'sl',b:o.b,s:o.s,g:'c'+String(r.codes[0]).trim(),gn:p3Nm(r.n),plan:r.q,act:r.a,df:r.df,sev:'err',sug:r.df>0?`Xuất thừa ${Q(r.df)} so với phân bổ`:`Xuất thiếu ${Q(-r.df)} so với phân bổ`});
  for(const x of o.bad)W.push({t:'sl',b:o.b,s:o.s,g:'',gn:x.c+' '+nmL(x.c).split('|')[0].slice(0,40),plan:0,act:x.q,df:x.q,sev:'err',sug:x.k==='sqd'?`Phiếu ghi số QĐ ${x.dc} (không phải QĐ Phase 3): không tính vào đã xuất`:x.k==='sma'?'Mã hàng không có trong phân bổ của trạm':x.k==='som'?'Phiếu trước ngày quyết định':'Trạm không có trong kế hoạch'});
  if(o.st==='dang'&&o.miss.length)W.push({t:'do',b:o.b,s:o.s,g:'',gn:o.miss.map(r=>p3Nm(r.n)).slice(0,4).join(', ')+(o.miss.length>4?'…':''),plan:o.n,act:o.n-o.miss.length,df:-o.miss.length,sev:'warn',sug:`Đã có ${o.n-o.miss.length}/${o.n} mã, còn thiếu ${o.miss.length} mã nên trạm chưa hoàn thành`})}

 {const A=new Map();for(const x of XL){const k=x.b+'|'+x.g;const o=A.get(k)||{b:x.b,g:x.g,q:0,n:0};o.q+=x.q;o.n++;A.set(k,o)}for(const o of A.values()){const g=G.find(z=>z.k===o.g);W.push({t:'ns',b:o.b,g:o.g,gn:g?g.n:'',plan:0,act:o.q,df:o.q,sev:'warn',sug:`${o.n} dòng phiếu xuất ra trạm Phase 3 (${Q(o.q)}) không ghi số QĐ, trong khi chi nhánh chưa có nguồn hàng Phase 3 (chưa nhận chuyển có ghi QĐ${g&&g.reuse?', thu hồi Phase 2 không đủ':''}): không tính, có thể là hàng việc khác`})}}
 /* tiến độ, tốc độ */
 const sts=[...ST3.values()],T={sites:sts.length,du:sts.filter(o=>o.st==='du').length,dang:sts.filter(o=>o.st==='dang').length,chua:sts.filter(o=>o.st==='chua').length,sai:sts.filter(o=>o.st==='sai').length};
 T.q=sts.reduce((a,o)=>a+o.q,0);T.a=sts.reduce((a,o)=>a+o.a,0);T.pct=T.q?T.a/T.q*100:0;
 const d0=P3D||today,el=Math.max(1,p3Days(d0,today)),rem=Math.max(0,p3Days(today,c.dl));T.el=el;T.rem=rem;T.speed=T.du/el;T.need=rem>0?(T.sites-T.du)/rem:null;T.eta=T.speed>0?new Date(Date.now()+(T.sites-T.du)/T.speed*864e5).toISOString().slice(0,10):'';
 const sum=(gk,f)=>BRS.reduce((a,b)=>a+f(S[gk][b]),0);
 const GT=G.concat(R).map(g=>({...g,need:sum(g.k,o=>o.need),iss:sum(g.k,o=>Math.min(o.iss,o.need)),issA:sum(g.k,o=>o.iss),rp:sum(g.k,o=>o.rp),ra:sum(g.k,o=>o.ra),pin:sum(g.k,o=>o.pin),recv:sum(g.k,o=>Math.min(o.recv,o.pin||o.recv)),pout:sum(g.k,o=>o.pout),out:sum(g.k,o=>o.out),stock:sum(g.k,o=>Math.max(0,o.stock)),kind:g.i3==null?'rec':g.reuse?'reuse':'new'}));
 const F={new:GT.filter(g=>g.kind==='new'),sup:GT.filter(g=>g.kind==='reuse'&&g.pin>0),ret:GT.filter(g=>g.pout>0)};
 if(T.need!=null&&T.speed<T.need)W.push({t:'td',b:'',g:'',gn:'Tiến độ chung',plan:Math.ceil(T.need*10)/10,act:Math.round(T.speed*10)/10,df:0,sev:'err',sug:`Đang hoàn thành ${nf1.format(T.speed)} trạm/ngày, cần ${nf1.format(T.need)} trạm/ngày để xong trước ${vnd(c.dl)}${T.eta?'; với tốc độ hiện tại sẽ xong khoảng '+vnd(T.eta):''}`});
 return{pk,c,p2,p3,P3D,TKD,TK,TFO,XL,G,R,GT,F,M,S,AL,XO,WI,TFL,W,ST3,T,R3,R2}}
const P3W={ns:['Xuất trạm khi chưa có nguồn Phase 3 (không tính)','warn'],tk:['Tồn kho CN không đủ cấp phần còn lại','err'],lt:['Tồn kho thực tế lệch tồn theo phiếu','warn'],nhan:['Kho CN chưa nhận đủ','err'],kho:['Chưa xuất ra trạm (hàng nằm kho)','warn'],am:['Xuất vượt nguồn','err'],tra:['Chưa trả / điều chuyển hàng dư','warn'],pa:['Điều chuyển sai phương án','err'],sl:['Xuất sai số lượng, sai mã so với phân bổ','err'],do:['Trạm dở dang, thiếu mã','warn'],td:['Tiến độ không kịp hạn','err']};
const P3ST={du:['Đủ theo phân bổ','ok'],dang:['Đang làm','warn'],chua:['Chưa làm','info'],sai:['Sai số lượng / sai mã','err']};
/* biểu đồ cột nhóm (SVG) */
function p3Chart(labels,series,h=230){const W=900,pl=46,pb=26,pt=10,iw=W-pl-10,ih=h-pb-pt;const mx=Math.max(1,...series.flatMap(s=>s.v));const nice=(()=>{const r=mx/4,p=Math.pow(10,Math.floor(Math.log10(r)));const m=r/p;return(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p*4})();
 const gw=iw/labels.length,bw=Math.min(28,(gw-10)/series.length);let s=`<svg class="p3c" viewBox="0 0 ${W} ${h}" role="img" aria-label="Biểu đồ cột theo chi nhánh">`;
 for(let i=0;i<=4;i++){const y=pt+ih-ih*i/4;s+=`<line x1="${pl}" x2="${W-10}" y1="${y}" y2="${y}" stroke="#E7E5E4"/><text x="${pl-6}" y="${y+4}" text-anchor="end" font-size="11" fill="#78716C">${nf0.format(nice*i/4)}</text>`}
 labels.forEach((lb,i)=>{const x0=pl+gw*i+(gw-bw*series.length)/2;series.forEach((se,j)=>{const v=se.v[i]||0,bh=ih*v/nice;s+=`<rect x="${x0+j*bw}" y="${pt+ih-bh}" width="${bw-3}" height="${Math.max(0,bh)}" rx="3" fill="${se.c}"><title>${esc(lb)} · ${esc(se.n)}: ${Q(v)}</title></rect>`});s+=`<text x="${pl+gw*i+gw/2}" y="${h-8}" text-anchor="middle" font-size="12" fill="#44403C">${esc(lb)}</text>`});
 return s+'</svg>'+`<div class="p3lg">${series.map(se=>`<span><i style="background:${se.c}"></i>${esc(se.n)}</span>`).join('')}</div>`}
const p3Pct=(a,b)=>b?Math.round(a/b*1000)/10:null;
const p3Pb=(a,b,c='var(--acc)')=>{const p=b?Math.min(100,a/b*100):0;return`<div class="pb"><i style="width:${p}%;background:${c}"></i></div>`};
async function vP3(){const el=$('#p-p3');ld('Đang tính Phase 3…');let R;try{R=await p3Calc()}catch(e){console.error(e);ld('');el.innerHTML=emptyState('Lỗi khi tính Phase 3',esc(e.message||String(e)),'');return}ld('');P3.R=R;
 if(!R.pk.p3){el.innerHTML=emptyState('Chưa có kế hoạch Phase 3','Vào tab Kế hoạch cấp mới, bấm <b>+ Thêm kế hoạch</b>, chọn lần lượt file kế hoạch Phase 2 (Annex …2nd…) và Phase 3 (Annex …Phase_3_3rd…). Kế hoạch cùng số quyết định thì ghi thêm tên giai đoạn (Phase 2, Phase 3).',S.admin?'<button class="btn p" type="button" data-go="tab:plan">Đến tab Kế hoạch cấp mới</button>':'');return}
 const{pk,c,T,F,GT,W}=R,f0=v=>nf0.format(v);const p3warn=!/phase[ _-]*3[ _-]*3rd|3rd[ _-]*time/i.test(pk.p3.p.name||'')?`<div class="al warn"><b class="t">Kiểm tra kế hoạch Phase 3:</b> đang chọn file <b>${esc((pk.p3.p.name||'').replace(/^[0-9a-f]{8}-/,''))}</b>. Nếu chưa đúng, chọn lại ở ô Kế hoạch Phase 3 (file Annex …Phase_3_3rd…).</div>`:'';const wn=k=>W.filter(w=>w.t===k).length;
 const opt=(sel)=>R.pk.L.map(x=>`<option value="${esc(x.k)}" ${sel&&sel.k===x.k?'selected':''}>${esc(x.k)} · QĐ ${x.p.from?vnd(x.p.from):'?'} · ${esc((x.p.name||'').replace(/^[0-9a-f]{8}-/,'').slice(0,40))}</option>`).join('');
 const dumIn=GT.reduce((a,g)=>a+BRS.reduce((s,b)=>s+R.S[g.k][b].al.filter(x=>x.d==='in'&&x.n==='DUMEZ').reduce((t,x)=>t+x.q,0),0),0);
 const dumSent=GT.reduce((a,g)=>a+BRS.reduce((s,b)=>s+((R.XO[g.k].DUMEZ||{})[b]||0),0),0),dumRecv=GT.reduce((a,g)=>a+BRS.reduce((s,b)=>s+((R.WI[g.k][b]||{}).DUMEZ||0),0),0);
 const reu=GT.filter(g=>g.kind==='reuse'),rp=reu.reduce((a,g)=>a+g.rp,0),ra=reu.reduce((a,g)=>a+Math.min(g.ra,g.rp),0);
 const tfInfo=(R.TKD?'':`<div class="al info"><b class="t">So sánh tồn kho:</b> nạp file Báo cáo tồn kho (Bao_cao_ton_kho_….xls) ở tab Nạp dữ liệu để biết chi nhánh đang còn bao nhiêu hàng so với phần còn phải cấp.</div>`)+(D.idx.tfv?'':`<div class="al warn"><b class="t">Chưa có phiếu chuyển kho:</b> nạp lại file tổng xuất và tổng nhập (từ ngày quyết định Phase 2) ở tab Nạp dữ liệu để tool đọc phiếu Dumez chuyển về chi nhánh, chi nhánh trả về Dumez/Madeline và điều chuyển giữa chi nhánh.</div>`);
 el.innerHTML=`${p3warn}${tfInfo}${S.admin?`<div class="al info"><b class="t">Cách tính:</b> phân bổ từng trạm lấy từ file kế hoạch Phase 3 (${esc(pk.p3.k)}), số phải thu hồi từ kế hoạch Phase 2${pk.p2?' ('+esc(pk.p2.k)+')':''}. Phiếu chuyển kho (Dumez cấp về chi nhánh, điều chuyển, trả hàng) chỉ được tính khi ghi chú có số QĐ Phase 3 (hoặc QĐ Phase 2 khi trả hàng thu hồi); phiếu chuyển kho cùng mã hàng nhưng không ghi số QĐ được liệt kê riêng ở tab Phiếu chuyển kho và không tính. Phiếu xuất trạm không ghi số QĐ chỉ được tính trong phạm vi nguồn Phase 3 chi nhánh đã có (thu hồi Phase 2 + hàng nhận chuyển ghi số QĐ); vượt nguồn thì không tính. Phiếu xuất ra trạm chỉ được tính khi: đúng mã trạm có trong danh sách Phase 3, đúng mã hàng được phân bổ cho trạm đó, ngày phiếu sau ngày quyết định, và ghi chú ghi đúng số QĐ Phase 3 hoặc để trống (dự đoán). Phiếu ghi số QĐ khác, ghi đúng QĐ nhưng trước ngày quyết định, sai trạm hoặc sai mã đều không tính và bị báo lỗi; số lượng vượt phân bổ chỉ tính đến mức phân bổ, phần vượt báo riêng. Nhóm hàng Phase 3 trùng mã với hàng thu hồi Phase 2 là <b>dùng lại</b>; còn lại là <b>Dumez cấp mới toàn bộ</b>. Phương án mặc định: chi nhánh thiếu thì lấy Dumez, dư thì trả Dumez; nạp sheet TH23 hoặc sửa phương án để ghi đè. <b>Tồn trong luồng</b> = đã thu hồi + đã nhận chuyển − đã xuất trạm − đã chuyển đi. Hạn ${vnd(c.dl)}, cảnh báo hàng nằm kho từ ${c.days} ngày.</div>`:''}
 <div class="card p3bar"><label>Kế hoạch Phase 2 (thu hồi)<select id="p3P2"><option value="">— không có —</option>${opt(pk.p2)}</select></label><label>Kế hoạch Phase 3<select id="p3P3">${opt(pk.p3)}</select></label>
  <label>Chi nhánh<select id="p3Br"><option value="">Tất cả</option>${BRS.map(b=>`<option ${P3.br===b?'selected':''}>${b}</option>`).join('')}</select></label>
  <label>Nhóm hàng<select id="p3G"><option value="">Tất cả</option>${GT.map(g=>`<option value="${esc(g.k)}" ${P3.g===g.k?'selected':''}>${esc(g.n)}</option>`).join('')}</select></label>
  <label class="g">Tìm<input type="search" id="p3Q" list="p3Dl" autocomplete="off" placeholder="mã trạm, mã hàng, chi nhánh, số phiếu" value="${esc(P3.q)}"><datalist id="p3Dl">${[...R.ST3.values()].map(o=>`<option value="${esc(o.s)}">${esc(o.b)}</option>`).join('')}${GT.map(g=>`<option value="${esc(String(g.codes[0]).trim())}">${esc(g.n)}</option>`).join('')}</datalist></label>
  <div style="flex-basis:100%;font-size:12.5px;color:var(--mut)">Phase 2: QĐ <b>${esc(pk.p2?(pk.p2.p.dcn||pk.p2.k.split(' · ')[0]):'–')}</b> ngày ${pk.p2&&pk.p2.p.from?vnd(pk.p2.p.from)+' → tính phiếu thu hồi từ <b>'+vnd(plNext(pk.p2.p.from))+'</b>':'?'} · Phase 3: QĐ <b>${esc(pk.p3.p.dcn||pk.p3.k.split(' · ')[0])}</b> ngày <b>${vnd(R.P3D)}</b> → cấp về chi nhánh từ <b>${vnd(R.P3D)}</b>, xuất ra trạm từ <b>${vnd(plNext(R.P3D))}</b>${S.admin?` <a href="#" data-p3rd="${esc(pk.p3.k)}">sửa Phase 3</a>${pk.p2?` · <a href="#" data-p3rd="${esc(pk.p2.k)}">sửa Phase 2</a>`:''}`:''}</div><span class="r"><button class="btn p" type="button" id="p3X">Tải Excel</button>${S.admin?'<button class="btn" type="button" id="p3Th">Nạp phương án (TH23)</button><button class="btn" type="button" id="p3Cf">Cài đặt</button>':''}</span></div>
 <div id="p3K"></div>
 <div class="p3t">${[['th','Tổng hợp'],['cn','Theo chi nhánh'],['lu','Luồng Dumez & điều chuyển'],['tr','Chi tiết trạm'],['cb','Cảnh báo & gợi ý',W.length],['ph','Phiếu chuyển kho',R.TFL.length]].map(([k,n,b])=>`<button type="button" data-p3s="${k}" class="${P3.sub===k?'on':''}">${n}${b!=null?`<span class="tag ${k==='cb'&&b?'err':'info'}">${f0(b)}</span>`:''}</button>`).join('')}</div>
 <div id="p3B"></div>`;
 $('#p3P2').onchange=async e=>{c.p2=e.target.value||'__none';await p3SaveCfg().catch(()=>0);vP3()};$('#p3P3').onchange=async e=>{c.p3=e.target.value;await p3SaveCfg().catch(()=>0);vP3()};
 $('#p3Br').onchange=e=>{P3.br=e.target.value;p3Body()};$('#p3G').onchange=e=>{P3.g=e.target.value;p3Body()};
 let tm;$('#p3Q').oninput=e=>{clearTimeout(tm);tm=setTimeout(()=>{P3.q=e.target.value;p3Body()},220)};$('#p3Q').onchange=e=>{P3.q=e.target.value;p3Body()};
 $$('[data-p3s]').forEach(b=>b.onclick=()=>{P3.sub=b.dataset.p3s;p3Tabs();p3Body()});
 $('#p3X').onclick=()=>p3Xls(R);$$('[data-p3rd]').forEach(a=>a.onclick=e=>{e.preventDefault();renameDC(a.dataset.p3rd)});if(S.admin){$('#p3Th').onclick=p3LoadTH;$('#p3Cf').onclick=p3Settings}
 p3Body()}
const p3Q=()=>lc(P3.q||'').trim();
const p3Ok=(...xs)=>{const q=p3Q();return!q||lc(xs.join(' ')).includes(q)};
function p3Body(){const R=P3.R,el=$('#p3B');if(!R||!el)return;p3Kpi();const f0=v=>nf0.format(v);const br=P3.br,gk=P3.g;
 const GT=R.GT.filter(g=>!gk||g.k===gk).map(g=>({...g,...p3Agg(g)}));
 const sub=P3.sub;
 if(sub==='th'){const BS=p3BS();const fc=(t,txt,a,b,col,k)=>`<div data-p3k="${k}"><h4>${t}</h4><p>${txt}</p>${p3Pb(a,b,col)}<p>${b?nf1.format(Math.min(100,a/b*100)):'0'}% · ${Q(a)} / ${Q(b)}</p></div>`;
  const nw=GT.filter(g=>g.kind==='new'),sp=GT.filter(g=>g.kind==='reuse'&&g.din>0),rt=GT.filter(g=>g.pout>0);
  const nwNeed=nw.reduce((a,g)=>a+g.need,0),nwRecv=nw.reduce((a,g)=>a+BS.reduce((s,b)=>s+Math.min(R.S[g.k][b].recv,R.S[g.k][b].need),0),0),nwIss=nw.reduce((a,g)=>a+g.iss,0);
  const spIn=sp.reduce((a,g)=>a+g.din,0),spRecv=sp.reduce((a,g)=>a+g.drv,0),rtP=rt.reduce((a,g)=>a+g.pout,0),rtA=rt.reduce((a,g)=>a+BS.reduce((s,b)=>s+Math.min(R.S[g.k][b].out,R.S[g.k][b].pout),0),0);
  const sel=R.GT.find(g=>g.k===gk)||R.GT.find(g=>g.kind==='reuse')||R.GT[0];const so=BRS.map(b=>R.S[sel.k][b]);
  const D=(k,g,v,b)=>p3D(k,g,b??br,v);
  el.innerHTML=`<div class="p3f">${fc('Dumez cấp mới toàn bộ',`${nw.length} mã: ${nw.map(g=>esc(g.n)).slice(0,6).join(', ')}${nw.length>6?'…':''}. CN đã nhận ${Q(nwRecv)}, đã xuất trạm ${Q(nwIss)}.`,nwRecv,nwNeed,'var(--bar)','new')}
   ${fc('Dumez cấp bổ sung',`${sp.length} nhóm dùng lại hàng Phase 2 nhưng còn thiếu, Dumez cấp thêm: ${sp.map(g=>esc(g.n)+' '+Q(g.din)).join(', ')||'không có'}.`,spRecv,spIn,'var(--acc)','sup')}
   ${fc('Thu về Dumez, Madeline và điều chuyển',`Hàng dư sau khi dùng cho Phase 3: ${rt.map(g=>esc(g.n)+' '+Q(g.pout)).join(', ')||'không có'}.`,rtA,rtP,'var(--ok)','ret')}</div>
  <div class="card"><h3>${esc(sel.n)} theo chi nhánh <small>${sel.kind==='reuse'?'dùng lại hàng thu hồi Phase 2':sel.kind==='new'?'Dumez cấp mới toàn bộ':'hàng thu hồi không dùng cho Phase 3'} · bấm cột để xem phiếu</small></h3>
   <div id="p3Ch">${p3Chart(BRS,sel.kind==='rec'?[{n:'Phải thu hồi',v:so.map(o=>o.rp),c:'#D6D3D1'},{n:'Đã thu hồi',v:so.map(o=>o.ra),c:'#57534E'},{n:'Đã trả kho',v:so.map(o=>o.out),c:'#0E7C5A'}]:[{n:'Phân bổ Phase 3',v:so.map(o=>o.need),c:'#D6D3D1'},{n:sel.kind==='reuse'?'Nguồn có (thu hồi + nhận)':'Chi nhánh đã nhận',v:so.map(o=>(sel.kind==='reuse'?o.ra:0)+o.recv),c:'#378ADD'},{n:'Đã xuất ra trạm',v:so.map(o=>o.iss),c:'#0E7C5A'}])}</div></div>
  <div class="card"><h3>Cân đối theo nhóm hàng <small>${br?esc(br)+' · ':''}bấm số để xem chi tiết, bấm dòng để xem theo chi nhánh</small></h3>${tbl('p3g',[{h:'Nhóm hàng',k:'n',l:1,f:g=>esc(g.n)+(g.n2&&g.n2!==g.n?`<br><small class="mu">thu hồi: ${esc(g.n2)}</small>`:'')},{h:'Mã',l:1,v:g=>g.codes.join(', '),f:g=>esc(g.codes.join(', '))},{h:'Loại',l:1,v:g=>g.kind,f:g=>g.kind==='reuse'?'<span class="tag acc">Dùng lại P2</span>':g.kind==='new'?'<span class="tag info">Dumez cấp mới</span>':'<span class="tag warn">Chỉ thu hồi</span>'},{h:'P3 cần',k:'need',f:g=>g.need?D('need',g.k,Q(g.need)):'–'},{h:'P2 phải thu',k:'rp',f:g=>g.rp?D('rp',g.k,Q(g.rp)):'–'},{h:'Đã thu hồi',k:'ra',f:g=>g.rp?D('ra',g.k,Q(g.ra)):'–'},{h:'Dumez phải cấp',k:'din',f:g=>g.din?D('dum',g.k,Q(g.din)):'–'},{h:'Dumez đã xuất (ghi QĐ)',k:'dsent',f:g=>g.din||g.dsent?D('dum',g.k,Q(g.dsent)):'–'},{h:'CN đã nhận',k:'recv',f:g=>g.recv?D('recv',g.k,Q(g.recv)):'–'},{h:'Đã xuất trạm (đúng KH)',k:'iss',f:g=>g.need?D('iss',g.k,Q(g.iss))+(g.issA>g.iss?` <small class="red">+${Q(g.issA-g.iss)} vượt</small>`:''):'–'},{h:'% cấp',v:g=>p3Pct(g.iss,g.need),f:g=>g.need?nf1.format(g.iss/g.need*100)+'%':'–'},{h:'Đã trả / phải trả',k:'pout',f:g=>g.pout||g.out?D('out',g.k,Q(g.out)+(g.pout?' / '+Q(g.pout):'')):'–'},{h:'Tồn trong luồng',k:'stock',f:g=>g.stock?Q(g.stock):'0'},...(R.TKD?[{h:'Tồn kho CN '+vnd(R.TKD.d).slice(0,5),k:'tk',f:g=>D('tk',g.k,Q(g.tk))},{h:'Tồn Dumez',k:'tkd',f:g=>p3D('tkd',g.k,'',Q(g.tkd))}]:[])],GT,{click:g=>{P3.g=g.k;P3.sub='cn';vP3()}})}</div>
  <div class="card"><h3>Chi tiết xuất ra trạm Phase 3 <small id="p3DiC"></small><span class="r"><button class="btn s" type="button" data-p3d="iss|${esc(gk)}|${esc(br)}">Mở rộng</button></span></h3><div id="p3Di"></div></div>
  ${R.R2?`<div class="card"><h3>Chi tiết thu hồi Phase 2 <small id="p3DrC"></small><span class="r"><button class="btn s" type="button" data-p3d="ra|${esc(gk)}|${esc(br)}">Mở rộng</button></span></h3><div id="p3Dr"></div></div>`:''}
  ${R.TFL.length?`<div class="card"><h3>Phiếu chuyển kho liên quan <small id="p3DtC"></small><span class="r"><button class="btn s" type="button" data-p3d="tf|${esc(gk)}|${esc(br)}">Mở rộng</button></span></h3><div id="p3Dt"></div></div>`:''}`;
  for(const[k,id]of[['iss','p3Di'],['ra','p3Dr'],['tf','p3Dt']]){const e=$('#'+id);if(!e)continue;const d=p3DetData(k,gk,br);delete TB['in'+k];e.innerHTML=tbl('in'+k,d.cols,d.rows,{sk:0,sd:-1,lim:50,h:420});const qd=d.rows.filter(x=>x.src==='qd').reduce((a,x)=>a+x.q,0);$('#'+id+'C').textContent=`${nf0.format(d.rows.length)} dòng · tổng SL ${Q(d.sum)}`+(k!=='tf'&&d.sum?` · ghi đúng số QĐ trên phiếu ${nf1.format(qd/d.sum*100)}%, còn lại dự đoán theo mã trạm + mã hàng`:'')}
  $$('#p3B [data-p3k]').forEach(d=>d.onclick=()=>{P3.sub='lu';P3.wk=d.dataset.p3k;p3Tabs();p3Body()});
  $$('#p3Ch rect').forEach((r,i)=>{r.style.cursor='pointer';r.onclick=()=>{const ns=sel.kind==='rec'?3:3,b=BRS[Math.floor(i/ns)],j=i%ns;p3Det(sel.kind==='rec'?['rp','ra','out'][j]:['need',sel.kind==='reuse'?'src':'recv','iss'][j],sel.k,b)}});return}
 if(sub==='cn'){if(!gk){const rows=BRS.map(b=>{const o={b};let q=0,a=0;for(const g of R.GT){const s=R.S[g.k][b];o[g.k]=s;q+=s.need;a+=Math.min(s.iss,s.need)}o.q=q;o.a=a;o.pct=q?a/q*100:0;o.w=R.W.filter(w=>w.b===b).length;return o}).filter(o=>(!br||o.b===br)&&p3Ok(o.b));
   el.innerHTML=`<div class="card"><h3>Tiến độ từng chi nhánh theo nhóm hàng <small>đã xuất trạm / phân bổ · bấm tên nhóm ở ô Nhóm hàng để xem phương án và tồn</small></h3>${tbl('p3cm',[{h:'CN',k:'b',l:1},{h:'% chung',k:'pct',f:o=>nf1.format(o.pct)+'%'},...R.GT.filter(g=>g.kind!=='rec').map(g=>({h:g.n.slice(0,22),v:o=>o[g.k].need?o[g.k].iss/o[g.k].need:-1,f:o=>{const s=o[g.k];if(!s.need)return'<span class="mu">–</span>';const p=s.iss/s.need;return p3D('iss',g.k,o.b,`<span class="${p>=1?'up':p>0?'wa':'dn'}">${Q(s.iss)}/${Q(s.need)}</span>`)}})),{h:'Cảnh báo',k:'w',f:o=>o.w?`<span class="tag err">${o.w}</span>`:'<span class="tag ok">0</span>'}],rows,{click:o=>{P3.br=o.b;P3.sub='cb';vP3()}})}</div>`;return}
  const g=R.GT.find(x=>x.k===gk);const rows=BRS.map(b=>R.S[gk][b]).filter(o=>(!br||o.b===br)&&p3Ok(o.b)&&(o.need||o.rp||o.pin||o.pout||o.recv||o.out||o.iss));
  const stt=o=>{const ws=R.W.filter(w=>w.b===o.b&&w.g===gk);if(!ws.length)return o.need&&o.iss>=o.need?'<span class="tag ok">Đủ</span>':'<span class="tag info">Đang làm</span>';return ws.map(w=>`<span class="tag ${w.sev==='err'||P3W[w.t][1]==='err'?'err':'warn'}">${esc(P3W[w.t][0].split(' (')[0])}</span>`).join(' ')};
  el.innerHTML=`<div class="card"><h3>${esc(g.n)} theo chi nhánh <small>${g.kind==='reuse'?'dùng lại hàng thu hồi Phase 2':g.kind==='new'?'Dumez cấp mới toàn bộ':'chỉ thu hồi'}</small></h3>${tbl('p3cg',[{h:'CN',k:'b',l:1},{h:'P2 phải thu / đã thu',v:o=>o.ra,f:o=>o.rp?p3D('rp',gk,o.b,Q(o.rp))+' / '+p3D('ra',gk,o.b,Q(o.ra)):'–'},{h:'P3 phân bổ',k:'need',f:o=>o.need?p3D('need',gk,o.b,Q(o.need)):'–'},{h:'Phương án',l:1,v:o=>o.al.length,f:o=>o.al.length?o.al.map(x=>(x.d==='in'?'nhận từ ':'chuyển ')+p3NN(x.n)+' '+Q(x.q)).join('<br>')+(R.AL[gk][o.b].src==='auto'?' <small class="mu">(mặc định)</small>':''):'<span class="mu">không</span>'},{h:'Kho khác đã xuất',k:'sent',f:o=>o.pin||o.sent?p3D('sent',gk,o.b,Q(o.sent)):'–'},{h:'CN đã nhận',k:'recv',f:o=>o.pin||o.recv?p3D('recv',gk,o.b,Q(o.recv))+(o.pin?' / '+Q(o.pin):''):'–'},{h:'Đã chuyển đi',k:'out',f:o=>o.pout||o.out?p3D('out',gk,o.b,Q(o.out))+(o.pout?' / '+Q(o.pout):''):'–'},{h:'Đã xuất trạm',k:'iss',f:o=>o.need?p3D('iss',gk,o.b,Q(o.iss)):'–'},{h:'Tồn trong luồng',k:'stock',f:o=>`<span class="${o.stock<0?'red':''}">${Q(o.stock)}</span>`},...(R.TKD?[{h:'Tồn kho thực tế',v:o=>o.tk||0,f:o=>p3D('tk',gk,o.b,Q(o.tk||0))},{h:'Thực tế − theo phiếu',v:o=>(o.tk||0)-o.stock,f:o=>{const d=(o.tk||0)-o.stock;return d?`<span class="${d<0?'red':'up'}">${d>0?'+':''}${Q(d)}</span>`:'0'}},{h:'Còn phải cấp',v:o=>Math.max(0,o.need-o.iss),f:o=>{const l=Math.max(0,o.need-o.iss);return l?`<span class="${(o.tk||0)<l?'red':''}">${Q(l)}</span>`:'0'}}]:[]),{h:'Trạng thái',l:1,v:o=>R.W.filter(w=>w.b===o.b&&w.g===gk).length,f:stt}],rows,{click:o=>p3BrMd(gk,o.b)})}</div>`;return}
 if(sub==='lu'){const wk=P3.wk;const L=[];for(const g of GT){if(wk==='new'&&g.kind!=='new')continue;if(wk==='sup'&&!(g.kind==='reuse'&&g.pin>0))continue;if(wk==='ret'&&!(g.pout>0))continue;
   for(const b of BRS){if(br&&b!==br)continue;const s=R.S[g.k][b];for(const x of s.al){const act=x.d==='in'?((R.WI[g.k][b]||{})[x.n]||0):((R.XO[g.k][b]||{})[x.n]||0),snd=x.d==='in'?(((R.XO[g.k][x.n]||{})[b])||0):act;
     L.push({g:g.k,gn:g.n,b,d:x.d,n:x.n,q:x.q,snd,act,left:Math.max(0,x.q-act),src:R.AL[g.k][b].src})}}}
  const rows=L.filter(o=>p3Ok(o.gn,o.b,o.n,p3NN(o.n)));const fl={new:'Dumez cấp mới toàn bộ',sup:'Dumez cấp bổ sung',ret:'Thu về và điều chuyển'};
  el.innerHTML=`<div class="card"><h3>Phương án luồng hàng ${wk?'· '+fl[wk]:''} <small>${rows.length} dòng · ${R.TFL.length?'đối chiếu phiếu chuyển kho':'chưa có phiếu chuyển kho'}</small><span class="r">${wk?'<button class="btn s" type="button" id="p3All">Xem tất cả luồng</button>':''}${S.admin&&gk?'<button class="btn s p" type="button" id="p3Ed">Sửa phương án nhóm này</button>':''}</span></h3>
   ${tbl('p3lu',[{h:'Nhóm hàng',k:'gn',l:1},{h:'CN',k:'b',l:1},{h:'Hướng',l:1,v:o=>o.d,f:o=>o.d==='in'?'<span class="tag acc">Nhận từ</span>':'<span class="tag info">Chuyển đến</span>'},{h:'Kho',l:1,v:o=>o.n,f:o=>esc(p3NN(o.n))},{h:'Theo phương án',k:'q',f:o=>Q(o.q)},{h:'Kho xuất đã chuyển',k:'snd',f:o=>p3D(o.d==='in'?'sent':'out',o.g,o.b,Q(o.snd))},{h:'Kho nhận đã nhập',k:'act',f:o=>p3D(o.d==='in'?'recv':'out',o.g,o.b,Q(o.act))},{h:'Còn lại',k:'left',f:o=>o.left?`<span class="red">${Q(o.left)}</span>`:'0'},{h:'Nguồn',l:1,v:o=>o.src,f:o=>o.src==='pa'?'TH23 / admin':'<span class="mu">mặc định</span>'}],rows,{click:o=>p3BrMd(o.g,o.b)})}</div>`;
  const a=$('#p3All');if(a)a.onclick=()=>{P3.wk='';p3Body()};const e2=$('#p3Ed');if(e2)e2.onclick=()=>p3EditAlloc(gk);return}
 if(sub==='tr'){const sts=[...R.ST3.values()].filter(o=>(!br||o.b===br)&&(!P3.st||o.st===P3.st)&&(!gk||o.rows.some(r=>'c'+String(r.codes[0]).trim()===gk))&&p3Ok(o.s,o.cab,o.b,o.rows.map(r=>r.codes.join(' ')+' '+r.n).join(' '),o.rows.flatMap(r=>r.L.map(x=>x.l[5])).join(' ')));
  const cnt=k=>[...R.ST3.values()].filter(o=>(!br||o.b===br)&&o.st===k).length;
  el.innerHTML=`<div class="plck" style="margin-bottom:12px">${Object.entries(P3ST).map(([k,v])=>`<button type="button" class="plb ${v[1]==='ok'?'g':v[1]==='err'?'r':v[1]==='warn'?'w':''} ${P3.st===k?'on':''}" data-p3t="${k}"><b>${f0(cnt(k))}</b><i>${v[0]}</i></button>`).join('')}${P3.st?'<button type="button" class="plb" data-p3t=""><b>✕</b><i>Bỏ lọc</i></button>':''}</div>
  <div class="card"><h3>Chi tiết trạm Phase 3 <small>${f0(sts.length)} trạm · bấm trạm để soi từng mã hàng và phiếu</small></h3>${tbl('p3tr',[{h:'Trạm',k:'s',l:1},{h:'Mã tủ (KH)',k:'cab',l:1},{h:'CN',k:'b',l:1},{h:'Mã đủ',v:o=>o.ok/o.n,f:o=>o.ok+'/'+o.n},{h:'SL phân bổ',k:'q',f:o=>Q(o.q)},{h:'SL đã xuất',k:'a',f:o=>Q(o.a)},{h:'%',v:o=>o.q?o.a/o.q:0,f:o=>o.q?nf1.format(o.a/o.q*100)+'%':'–'},{h:'Thiếu mã',l:1,v:o=>o.miss.length,f:o=>o.any&&o.miss.length?esc(o.miss.map(r=>p3Nm(r.n)).slice(0,3).join(', ')+(o.miss.length>3?'…':'')):'–'},{h:'Sai',k:'sai',f:o=>o.sai?`<span class="red">${o.sai}</span>`:'0'},{h:'Trạng thái',l:1,v:o=>o.st,f:o=>`<span class="tag ${P3ST[o.st][1]}">${P3ST[o.st][0]}</span>`}],sts,{click:o=>p3SiteMd(o.s),sk:0})}</div>`;
  $$('[data-p3t]').forEach(b=>b.onclick=()=>{P3.st=b.dataset.p3t;p3Body()});return}
 if(sub==='cb'){const ws=R.W.filter(w=>(!br||w.b===br||!w.b)&&(!gk||w.g===gk||!w.g)&&(!P3.wt||w.t===P3.wt)&&p3Ok(w.b,w.s||'',w.gn,w.sug));
  const cnt=k=>R.W.filter(w=>(!br||w.b===br||!w.b)&&w.t===k).length;
  const PR=['td','am','nhan','pa','kho','tra','sl','do'];const top=[];for(const t of PR){const xs=R.W.filter(w=>w.t===t&&(!br||w.b===br||!w.b)).sort((a,b)=>(a.sev==='err'?0:1)-(b.sev==='err'?0:1)||(b.days||0)-(a.days||0)||Math.abs(b.df)-Math.abs(a.df));top.push(...xs.slice(0,2));if(top.length>=8)break}
  el.innerHTML=`<div class="card"><h3>Gợi ý điều hành <small>việc cần làm trước</small></h3><div class="p3sg">${top.length?top.map(w=>`<div><span class="dt" style="background:${w.sev==='err'||P3W[w.t][1]==='err'?'var(--bad)':'var(--wa)'}"></span><div><b>${esc(P3W[w.t][0])}${w.b?' · '+esc(w.b):''}${w.gn?' · '+esc(w.gn):''}</b><p>${esc(w.sug)}</p></div></div>`).join(''):'<div class="mu">Không có cảnh báo về luồng hàng.</div>'}</div></div>
  <div class="plck" style="margin-bottom:12px">${Object.entries(P3W).map(([k,v])=>`<button type="button" class="plb ${v[1]==='err'?'r':'w'} ${P3.wt===k?'on':''}" data-p3w="${k}"><b>${f0(cnt(k))}</b><i>${v[0]}</i></button>`).join('')}${P3.wt?'<button type="button" class="plb" data-p3w=""><b>✕</b><i>Bỏ lọc</i></button>':''}</div>
  <div class="card"><h3>Danh sách cảnh báo <small>${f0(ws.length)} dòng · bấm dòng để soi</small></h3>${tbl('p3cb',[{h:'Loại',l:1,v:w=>w.t,f:w=>`<span class="tag ${w.sev==='err'||P3W[w.t][1]==='err'?'err':'warn'}">${esc(P3W[w.t][0].split(' (')[0])}</span>`},{h:'CN',k:'b',l:1},{h:'Trạm',l:1,v:w=>w.s||'',f:w=>esc(w.s||'–')},{h:'Nhóm / mã hàng',k:'gn',l:1,f:w=>esc(String(w.gn).slice(0,46))},{h:'Kế hoạch',k:'plan',f:w=>Q(w.plan)},{h:'Thực tế',k:'act',f:w=>Q(w.act)},{h:'Lệch',k:'df',f:w=>w.df?`<span class="red">${w.df>0?'+':''}${Q(w.df)}</span>`:'–'},{h:'Ngày nằm kho',v:w=>w.days??-1,f:w=>w.days!=null?w.days+' ngày':'–'},{h:'Gợi ý',l:1,v:w=>w.sug,f:w=>`<span class="mu" style="white-space:normal;display:inline-block;min-width:280px;max-width:460px">${esc(w.sug)}</span>`}],ws,{click:w=>w.t==='ns'?p3Det('xl',w.g,w.b):w.s?p3SiteMd(w.s):w.g?p3BrMd(w.g,w.b):0})}</div>`;
  $$('[data-p3w]').forEach(b=>b.onclick=()=>{P3.wt=b.dataset.p3w;p3Body()});return}
 if(sub==='ph'){const gn=k=>(R.GT.find(g=>g.k===k)||{}).n||k;const oth=R.TFO.filter(t=>(!gk||t.g===gk)&&(!br||t.fn===br||t.tn===br)&&p3Ok(t.doc,t.from,t.to,t.c,gn(t.g),t.fn,t.tn));const othH=oth.length?`<div class="card"><h3>Phiếu chuyển kho cùng mã hàng nhưng không ghi số QĐ Phase 3 <small>${nf0.format(oth.length)} dòng · tổng SL ${Q(oth.reduce((a,t)=>a+t.q,0))} · KHÔNG tính vào Phase 3</small></h3>${tbl('p3pho',[{h:'Ngày',k:'d',f:t=>vnd(t.d)},{h:'Số phiếu',k:'doc',l:1},{h:'Từ kho',l:1,v:t=>t.from,f:t=>`<b>${esc(p3NN(t.fn))}</b> <small class="mu">${esc(whShort(t.from))}</small>`},{h:'Đến kho',l:1,v:t=>t.to,f:t=>`<b>${esc(p3NN(t.tn))}</b> <small class="mu">${esc(whShort(t.to))}</small>`},{h:'Mã hàng',k:'c',l:1},{h:'Nhóm',l:1,v:t=>gn(t.g),f:t=>esc(gn(t.g).slice(0,30))},{h:'SL',k:'q',f:t=>Q(t.q)},{h:'Số QĐ trên phiếu',k:'dc',l:1,f:t=>esc(t.dc||'(trống)')}],oth,{sk:0,sd:1})}</div>`:'';const rows=R.TFL.filter(t=>(!gk||t.g===gk)&&(!br||t.fn===br||t.tn===br)&&p3Ok(t.doc,t.from,t.to,t.c,gn(t.g),t.fn,t.tn));
  el.innerHTML=(R.TFL.length?`<div class="card"><h3>Phiếu chuyển kho ghi số QĐ Phase 3 / Phase 2 <small>${f0(rows.length)} dòng · được tính</small></h3>${tbl('p3ph',[{h:'Ngày',k:'d',f:t=>vnd(t.d)},{h:'Số phiếu',k:'doc',l:1},{h:'Từ kho',l:1,v:t=>t.from,f:t=>`<b>${esc(p3NN(t.fn))}</b> <small class="mu">${esc(whShort(t.from))}</small>`},{h:'Đến kho',l:1,v:t=>t.to,f:t=>`<b>${esc(p3NN(t.tn))}</b> <small class="mu">${esc(whShort(t.to))}</small>`},{h:'Mã hàng',k:'c',l:1},{h:'Nhóm',l:1,v:t=>gn(t.g),f:t=>esc(gn(t.g).slice(0,30))},{h:'SL',k:'q',f:t=>Q(t.q)},{h:'Nguồn',l:1,v:t=>t.src,f:t=>t.src==='x'?'File tổng xuất':'File tổng nhập'}],rows,{sk:0,sd:1})}</div>`:`<div class="card"><h3>Phiếu chuyển kho ghi số QĐ Phase 3 / Phase 2</h3><div class="empty">Chưa có phiếu chuyển kho nào ghi số QĐ ${esc(String(R.p3.dcn||R.pk.p3.k).split(' · ')[0])} trong ghi chú, nên Dumez đã xuất / chi nhánh đã nhận cho Phase 3 đang là 0.</div></div>`)+othH;return}}
function p3BrMd(gk,b){const R=P3.R,g=R.GT.find(x=>x.k===gk);if(!g)return;const o=R.S[gk][b];const tf=R.TFL.filter(t=>t.g===gk&&(t.fn===b||t.tn===b));const ws=R.W.filter(w=>w.b===b&&w.g===gk);
 openMd(`<h3>${esc(b)} · ${esc(g.n)}</h3><div class="k" style="grid-template-columns:repeat(3,minmax(0,1fr))">${kpi('Phân bổ Phase 3',Q(o.need),'đã xuất trạm '+Q(o.iss))}${kpi('Nguồn',Q((g.kind!=='new'?o.ra:0)+o.recv),(o.rp?'thu hồi '+Q(o.ra)+'/'+Q(o.rp)+' · ':'')+'nhận '+Q(o.recv))}${kpi('Tồn trong luồng',Q(o.stock),'đã chuyển đi '+Q(o.out),o.stock<0?'w':'')}</div>
 <p style="margin:6px 0"><b>Phương án:</b> ${o.al.map(x=>(x.d==='in'?'nhận từ ':'chuyển ')+esc(p3NN(x.n))+' '+Q(x.q)).join('; ')||'không'}${R.AL[gk][b].src==='auto'?' <span class="mu">(mặc định)</span>':''}</p>
 ${ws.length?`<div class="al warn">${ws.map(w=>'<b>'+esc(P3W[w.t][0])+':</b> '+esc(w.sug)).join('<br>')}</div>`:''}
 <h4 style="margin:10px 0 6px">Phiếu chuyển kho</h4>${tf.length?`<div class="tw" style="max-height:34vh"><table><thead><tr><th class="l">Ngày</th><th class="l">Số phiếu</th><th class="l">Từ</th><th class="l">Đến</th><th class="l">Mã</th><th>SL</th><th class="l">File</th></tr></thead><tbody>${tf.map(t=>`<tr><td class="l">${vnd(t.d)}</td><td class="l">${esc(t.doc)}</td><td class="l">${esc(p3NN(t.fn))}</td><td class="l">${esc(p3NN(t.tn))}</td><td class="l">${esc(t.c)}</td><td>${Q(t.q)}</td><td class="l">${t.src==='x'?'xuất':'nhập'}</td></tr>`).join('')}</tbody></table></div>`:'<div class="mu">Chưa có phiếu</div>'}
 <div class="act">${S.admin?'<button class="btn" type="button" id="p3E1">Sửa phương án</button>':''}<button class="btn p" type="button" onclick="closeMd()">Đóng</button></div>`);const e=$('#p3E1');if(e)e.onclick=()=>{closeMd();p3EditAlloc(gk)}}
function p3SiteMd(s){const R=P3.R,o=R.ST3.get(s);if(!o){toast('Trạm '+s+' không có trong kế hoạch Phase 3');return}
 const L=o.rows.flatMap(r=>r.L.map(x=>({...x,code:r.codes[0]})));
 openMd(`<h3>Trạm ${esc(s)} <small>${esc(o.b)} · mã tủ ${esc(o.cab||'')} · <span class="tag ${P3ST[o.st][1]}">${P3ST[o.st][0]}</span></small></h3>
 <div class="tw" style="max-height:38vh"><table><thead><tr><th class="l">Mã hàng</th><th class="l">Tên</th><th>Phân bổ</th><th>Theo QĐ</th><th>Dự đoán</th><th>Đã xuất</th><th>Lệch</th><th class="l">Trạng thái</th></tr></thead><tbody>${o.rows.map(r=>`<tr><td class="l">${esc(r.codes.join(', '))}</td><td class="l">${esc(p3Nm(r.n).slice(0,40))}</td><td>${Q(r.q)}</td><td>${r.dq?Q(r.dq):'–'}</td><td>${r.pq?Q(r.pq):'–'}</td><td>${Q(r.a)}</td><td>${r.df?`<span class="red">${r.df>0?'+':''}${Q(r.df)}</span>`:'0'}</td><td class="l">${plBadge(r.k)}</td></tr>`).join('')}${o.bad.map(x=>`<tr><td class="l">${esc(x.c)}</td><td class="l">${esc(nmL(x.c).split('|')[0].slice(0,40))}</td><td>0</td><td>${Q(x.q)}</td><td>–</td><td>${Q(x.q)}</td><td><span class="red">+${Q(x.q)}</span></td><td class="l">${plBadge(x.k)}</td></tr>`).join('')}</tbody></table></div>
 ${o.rec.length?`<h4 style="margin:10px 0 6px">Thu hồi Phase 2 tại trạm</h4><div class="tw"><table><thead><tr><th class="l">Mã hàng</th><th class="l">Tên</th><th>Phải thu</th><th>Đã thu</th><th class="l">Trạng thái</th></tr></thead><tbody>${o.rec.map(r=>`<tr><td class="l">${esc(r.codes.join(', '))}</td><td class="l">${esc(p3Nm(r.n).slice(0,40))}</td><td>${Q(r.q)}</td><td>${Q(r.a)}</td><td class="l">${plBadge(r.k)}</td></tr>`).join('')}</tbody></table></div>`:''}
 <h4 style="margin:10px 0 6px">Phiếu xuất ra trạm</h4>${plLinesT(L,false)}
 <div class="act"><button class="btn" type="button" data-go="st:${esc(s)}" onclick="closeMd()">Mở trạm</button><button class="btn p" type="button" onclick="closeMd()">Đóng</button></div>`)}
/* phương án */
function p3ParseNote(t){const out=[];const re=/(điều chuyển|chuyển|trả(?:\s*kho)?|thu hồi về|thu về|lấy\s*(?:của|từ))\s*(?:kho\s*)?([A-Za-zÀ-ỹ0-9]+)\s*\(\s*(\d+(?:[.,]\d+)?)\s*\)/gi;let m;while((m=re.exec(String(t||''))))out.push({d:/^lấy/i.test(m[1])?'in':'out',n:p3NormNode(m[2]),q:num(m[3])});return out}
function p3LoadTH(){const fi=document.createElement('input');fi.type='file';fi.accept='.xlsx,.xlsm,.xls';fi.onchange=async()=>{const f=fi.files[0];if(!f)return;ld('Đang đọc phương án…');try{const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});const R=P3.R;const c=await p3Cfg();let n=0;const found=[];
  for(const sn of wb.SheetNames){const rs=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:''});for(let i=0;i<rs.length;i++){const r=rs[i];const j0=r.findIndex(v=>lc(v)==='stt');if(j0<0)continue;
    for(let j=j0+1;j<r.length;j++){const h=String(r[j]||'').trim();if(!h)continue;const hn=lc(h).replace(/[^a-z0-9]/g,'');let best=null,bs=0;for(const g of R.GT){const toks=lc(g.n).split(/[^a-z0-9]+/).filter(t=>t.length>1);const sc=toks.filter(t=>hn.includes(t)).length;if(sc>bs){bs=sc;best=g}}if(!best||bs<2)continue;
     for(let k=i+1;k<rs.length;k++){const bb=p3NormNode(rs[k][j0]);if(!BRS.includes(bb))break;const L=p3ParseNote(rs[k][j+1]);if(!L.length)continue;(c.alloc[best.k]=c.alloc[best.k]||{})[bb]=L;n++}found.push(best.n)}}}
  if(!n){toast('Không tìm thấy dòng phương án (cần dòng tiêu đề có chữ STT, cột ghi chú kiểu "điều chuyển CEN (23)", "lấy từ Dumez (80)")',8000);return}
  await p3SaveCfg();toast(`Đã nạp phương án ${n} dòng: ${[...new Set(found)].join(', ')}`,6000);vP3()}catch(e){console.error(e);toast('Lỗi: '+(e.message||e),6000)}finally{ld('')}};fi.click()}
function p3EditAlloc(gk){const R=P3.R,g=R.GT.find(x=>x.k===gk);const fmt=(b,d)=>R.AL[gk][b].L.filter(x=>x.d===d).map(x=>p3NN(x.n)+' '+x.q).join(', ');
 openMd(`<h3>Sửa phương án · ${esc(g.n)}</h3><div class="mu" style="margin-bottom:8px">Ghi dạng "Dumez 80, CEN 23". Để trống cả hai ô thì dùng phương án mặc định (thiếu lấy Dumez, dư trả Dumez).</div>
 <div class="tw" style="max-height:52vh"><table><thead><tr><th class="l">CN</th><th>P3 cần</th><th>P2 thu hồi KH</th><th>Chênh</th><th class="l">Nhận từ</th><th class="l">Chuyển đến</th></tr></thead><tbody>${BRS.map(b=>{const s=R.S[gk][b];const ov=(R.c.alloc[gk]||{})[b];return`<tr><td class="l">${b}</td><td>${Q(s.need)}</td><td>${Q(s.rp)}</td><td>${Q(s.rp-s.need)}</td><td class="l"><input type="text" data-ai="${b}" value="${esc(ov?fmt(b,'in'):'')}" placeholder="${esc(fmt(b,'in'))}" style="width:150px"></td><td class="l"><input type="text" data-ao="${b}" value="${esc(ov?fmt(b,'out'):'')}" placeholder="${esc(fmt(b,'out'))}" style="width:170px"></td></tr>`}).join('')}</tbody></table></div>
 <div class="act"><button class="btn" type="button" id="p3Ar">Về mặc định</button><button class="btn" type="button" onclick="closeMd()">Hủy</button><button class="btn p" type="button" id="p3As">Lưu</button></div>`);
 const ps=(v,d)=>String(v||'').split(/[,;\n]+/).map(t=>{const m=/^\s*(.+?)\s+(\d+(?:[.,]\d+)?)\s*$/.exec(t);return m?{d,n:p3NormNode(m[1]),q:num(m[2])}:null}).filter(Boolean);
 $('#p3Ar').onclick=async()=>{delete R.c.alloc[gk];await p3SaveCfg();closeMd();vP3()};
 $('#p3As').onclick=async()=>{const A={};for(const b of BRS){const L=ps($(`[data-ai="${b}"]`).value,'in').concat(ps($(`[data-ao="${b}"]`).value,'out'));if(L.length)A[b]=L}R.c.alloc[gk]=A;if(!Object.keys(A).length)delete R.c.alloc[gk];ld('Đang lưu…');try{await p3SaveCfg();closeMd();toast('Đã lưu phương án');vP3()}catch(e){toast('Lỗi: '+(e.message||e),6000)}finally{ld('')}}}
function p3Settings(){const c=P3.cfg;openMd(`<h3>Cài đặt Phase 3</h3><div class="fm"><label>Ngày quyết định Phase 3 (cấp về chi nhánh từ ngày này, xuất ra trạm từ ngày hôm sau)<input type="date" id="p3D3" value="${esc(c.d3)}"></label><label>Hạn hoàn thành Phase 3<input type="date" id="p3Dl" value="${esc(c.dl)}"></label><label>Cảnh báo hàng nằm kho chi nhánh từ (ngày)<input type="number" id="p3Dy" min="1" value="${c.days}"></label></div><div class="act"><button class="btn" type="button" onclick="closeMd()">Hủy</button><button class="btn p" type="button" id="p3Cs">Lưu</button></div>`);
 $('#p3Cs').onclick=async()=>{c.d3=$('#p3D3').value||c.d3;c.dl=$('#p3Dl').value||c.dl;c.days=Math.max(1,+$('#p3Dy').value||14);await p3SaveCfg();closeMd();vP3()}}
function p3XlsDumez(R,wb){/* hàng Dumez phải cấp mới + cấp bổ sung (không tính hàng thu hồi điều chuyển qua Dumez) */
 const QD=String(R.p3.dcn||R.pk.p3.k.split(' · ')[0]),ND=vnd(R.P3D),TK=R.TKD;const stk=(c,w)=>TK?TK.rows.filter(r=>r[2]===c&&(w==='NEW'?/natcom_new\b/i.test(r[1])||/stocks\s*dumez(?![_\w])/i.test(r[0]):/natcom_rotational1\b/i.test(r[1])&&P3ROT.has(c))).reduce((a,r)=>a+r[3],0):0;
 const items=[];for(const g of R.GT){if(g.i3==null)continue;let kind,per={};
  if(g.kind==='new'){kind='Cấp mới toàn bộ';for(const b of BRS)per[b]=R.S[g.k][b].need}
  else{const need=BRS.reduce((a,b)=>a+R.S[g.k][b].need,0),rp=BRS.reduce((a,b)=>a+R.S[g.k][b].rp,0);if(rp>=need)continue;kind='Cấp bổ sung';for(const b of BRS){const o=R.S[g.k][b];per[b]=Math.max(0,o.need-o.rp)}}
  const cs=[...new Set(g.codes.flatMap(x=>String(x).split(/[\s,;\/]+/)).map(x=>x.trim()).filter(Boolean))];const code=cs.slice().sort((x,y)=>(stk(y,'NEW')+stk(y,'ROT'))-(stk(x,'NEW')+stk(x,'ROT')))[0]||cs[0];
  const nm=(nmL(code)||'').split('|')[0].trim()||g.n,unit=((D.names[code]||[])[1]||'').split('|')[0];
  const note=kind==='Cấp bổ sung'?`P3 cần ${Q(BRS.reduce((a,b)=>a+R.S[g.k][b].need,0))}, trừ hàng thu hồi Phase 2 tại chi nhánh${cs.length>1?'. Mã tương đương: '+cs.filter(x=>x!==code).join(', '):''}${code==='288430'?'. BPQ7 hết hàng thì dùng BPQ0 thay thế':''}`:(cs.length>1?'Mã tương đương: '+cs.filter(x=>x!==code).join(', '):'');
  items.push({kind,code,nm,unit,per,note})}
 const det=[['Mã chi nhánh','Mã quyết định','Ngày QĐ','Tên hàng hoá','Mã hàng hoá','Số lượng','ĐVT','Loại cấp','Ghi chú']];for(const it of items)for(const b of BRS)if(it.per[b]>0)det.push([b,QD,ND,it.nm,it.code,it.per[b],it.unit,it.kind,it.note]);
 det.push(['TỔNG','','','','',det.slice(1).reduce((a,r)=>a+r[5],0),'','','']);
 addSheet(wb,'Cap tu Dumez',det,[12,26,11,60,12,11,8,16,60]);
 const th=[['Tên hàng hoá','Mã hàng hoá','ĐVT','Loại cấp',...BRS,'Tổng','Tồn kho NEW (NATCOM_NEW)','Tồn kho ROT1 (NATCOM_ROTATIONAL1) – chỉ BPQ7, PM5, VBPe3p','Tổng tồn Dumez '+(TK?vnd(TK.d):'(chưa nạp tồn kho)'),'Còn lại sau khi cấp']];
 for(const it of items){const tot=BRS.reduce((a,b)=>a+it.per[b],0),n=stk(it.code,'NEW'),r=stk(it.code,'ROT');th.push([it.nm,it.code,it.unit,it.kind,...BRS.map(b=>it.per[b]),tot,n,r,n+r,n+r-tot])}
 th.push([]);th.push([`Nguồn: phân bổ chi nhánh theo kế hoạch Phase 3 (QĐ ${QD}, ngày ${ND}); cấp bổ sung = nhu cầu Phase 3 trừ hàng thu hồi Phase 2 tại chi nhánh. Không tính nhóm hàng đủ bằng hàng thu hồi Phase 2 điều chuyển giữa chi nhánh / qua Dumez. Tồn kho Dumez: BPQ7, PM5, VBPe3p lấy kho NEW + ROT1, các mã khác chỉ kho NEW. Số âm ở cột cuối = Dumez không đủ hàng.`]);
 addSheet(wb,'Tong hop',th,[58,12,8,16,...BRS.map(()=>9),11,14,20,14,14])}
function p3Xls(R){const wb=XLSX.utils.book_new();const G=R.GT;p3XlsDumez(R,wb);
 addSheet(wb,'Tong hop nhom hang',[['Nhóm hàng','Mã','Loại','P3 cần','P2 phải thu','Đã thu hồi','Dumez phải cấp','CN đã nhận','Đã xuất trạm','% cấp','Phải trả/điều chuyển','Đã trả/điều chuyển','Tồn trong luồng']].concat(G.map(g=>[g.n,g.codes.join(', '),g.kind==='reuse'?'Dùng lại P2':g.kind==='new'?'Dumez cấp mới':'Chỉ thu hồi',g.need,g.rp,g.ra,g.pin,g.recv,g.issA,g.need?Math.round(g.iss/g.need*1000)/10:'',g.pout,g.out,g.stock])),[40,18,14,10,10,10,12,11,11,8,14,14,12]);
 const cn=[];for(const g of G)for(const b of BRS){const s=R.S[g.k][b];if(!(s.need||s.rp||s.pin||s.pout||s.recv||s.out||s.iss))continue;cn.push([b,g.n,s.rp,s.ra,s.need,s.al.map(x=>(x.d==='in'?'nhận từ ':'chuyển ')+p3NN(x.n)+' '+x.q).join('; '),s.sent,s.recv,s.pin,s.out,s.pout,s.iss,s.stock])}
 addSheet(wb,'Chi nhanh x nhom',[['CN','Nhóm hàng','P2 phải thu','Đã thu hồi','P3 phân bổ','Phương án','Kho khác đã xuất','CN đã nhận','Phải nhận','Đã chuyển đi','Phải chuyển','Đã xuất trạm','Tồn trong luồng']].concat(cn),[8,36,10,10,10,34,12,11,10,11,10,11,12]);
 addSheet(wb,'Canh bao',[['Loại','CN','Trạm','Nhóm / mã hàng','Kế hoạch','Thực tế','Lệch','Ngày nằm kho','Gợi ý']].concat(R.W.map(w=>[P3W[w.t][0],w.b,w.s||'',w.gn,w.plan,w.act,w.df,w.days??'',w.sug])),[26,8,10,36,10,10,9,11,70]);
 const sts=[...R.ST3.values()];addSheet(wb,'Tram',[['Trạm','Mã tủ','CN','Mã đủ','Số mã','SL phân bổ','SL đã xuất','Trạng thái','Thiếu mã']].concat(sts.map(o=>[o.s,o.cab,o.b,o.ok,o.n,o.q,o.a,P3ST[o.st][0],o.miss.map(r=>p3Nm(r.n)).join(', ')])),[10,12,8,8,8,11,11,18,60]);
 addSheet(wb,'Tram x ma hang',[['Trạm','CN','Mã hàng','Tên hàng','Phân bổ','Theo QĐ','Dự đoán','Đã xuất','Lệch','Trạng thái']].concat(sts.flatMap(o=>o.rows.map(r=>[o.s,o.b,r.codes.join(', '),p3Nm(r.n),r.q,r.dq,r.pq,r.a,r.df,PLST[r.k][0]]))),[10,8,16,44,9,9,9,9,8,16]);
 addSheet(wb,'Chi tiet phieu xuat tram',[['Ngày','Trạm','CN','Mã hàng','Tên hàng','Số lượng','Kho','Số QĐ','Căn cứ']].concat(sts.flatMap(o=>o.rows.flatMap(r=>r.L.map(x=>[vnd(x.l[0]),o.s,o.b,x.l[2],nmL(x.l[2]).split('|')[0].trim(),x.l[3],x.l[5],x.l[6],x.src==='qd'?'Theo QĐ':'Dự đoán'])))),[11,10,8,10,44,9,28,24,10]);
 if(R.TKD)addSheet(wb,'Ton kho '+vnd(R.TKD.d).replace(/\//g,'-'),[['Nhóm hàng','Mã',...BRS,'Dumez','Madeline']].concat(G.map(g=>[g.n,g.codes.join(', '),...BRS.map(b=>(R.TK[g.k]||{})[b]||0),(R.TK[g.k]||{}).DUMEZ||0,(R.TK[g.k]||{}).MADELINE||0])),[40,18,9,9,9,9,9,9,9,9,10,10]);
 if(R.TFL.length)addSheet(wb,'Phieu chuyen kho',[['Ngày','Số phiếu','Từ kho','Đến kho','Từ','Đến','Mã hàng','Tên hàng','Số lượng','File']].concat(R.TFL.map(t=>[vnd(t.d),t.doc,t.from,t.to,p3NN(t.fn),p3NN(t.tn),t.c,nmL(t.c).split('|')[0].trim(),t.q,t.src==='x'?'Tổng xuất':'Tổng nhập'])),[11,20,30,30,9,9,10,44,9,10]);
 {const sm=k=>G.reduce((a,g)=>a+(+g[k]||0),0),nd=sm('need'),is=sm('iss'),Gs=[...G].filter(g=>g.need).sort((a,b)=>b.need-a.need).slice(0,12),sh=n=>String(p3Nm?p3Nm(n):n).slice(0,34);
 const bn=BRS.map(b=>({b,need:G.reduce((a,g)=>a+((R.S[g.k]||{})[b]||{}).need||0,0),iss:G.reduce((a,g)=>a+(((R.S[g.k]||{})[b]||{}).iss||0),0),recv:G.reduce((a,g)=>a+(((R.S[g.k]||{})[b]||{}).recv||0),0)})).filter(o=>o.need||o.iss);
 const wc={};for(const w of R.W){const t=P3W[w.t][0];wc[t]=(wc[t]||0)+1}
 xWrite(wb,'Ke_hoach_Phase3_'+ymd(new Date())+'.xlsx',{title:'Báo cáo kế hoạch Phase 3',sub:'QĐ '+String(R.p3&&R.p3.dcn||''),
  kpis:[['Nhóm hàng',G.length],['Trạm',R.ST3.size],['P3 cần (SL)',nd],['Dumez phải cấp',sm('pin')],['CN đã nhận',sm('recv')],['Đã xuất trạm',is,nd?Math.round(is/nd*1000)/10+'%':''],['Cảnh báo',R.W.length]],
  charts:[{type:'col',title:'Phân bổ và đã xuất theo chi nhánh (SL)',catName:'Chi nhánh',cats:bn.map(o=>o.b),ser:[{name:'P3 cần',vals:bn.map(o=>o.need)},{name:'CN đã nhận',vals:bn.map(o=>o.recv),color:'FFC000'},{name:'Đã xuất trạm',vals:bn.map(o=>o.iss),color:'1F3864'}]},
   {type:'bar',title:'Nhóm hàng: cần và đã xuất (top 12)',catName:'Nhóm hàng',cats:Gs.map(g=>sh(g.n)),ser:[{name:'P3 cần',vals:Gs.map(g=>g.need)},{name:'Đã xuất trạm',vals:Gs.map(g=>g.iss),color:'1F3864'}]},
   ...(Object.keys(wc).length?[{type:'doughnut',title:'Cảnh báo theo loại',catName:'Loại',cats:Object.keys(wc),ser:[{name:'Số cảnh báo',vals:Object.values(wc)}]}]:[])]})}}


const p3BS=()=>P3.br?[P3.br]:BRS;
const p3Gk=r=>'c'+String(r.codes[0]).trim();
const p3Tabs=()=>$$('[data-p3s]').forEach(x=>x.classList.toggle('on',x.dataset.p3s===P3.sub));
const p3D=(kind,gk,b,v)=>`<a class="kkl" data-p3d="${kind}|${esc(gk||'')}|${esc(b||'')}" title="Bấm để xem chi tiết">${v}</a>`;
function p3Agg(g){const R=P3.R,BS=p3BS(),s=f=>BS.reduce((a,b)=>a+f(R.S[g.k][b],b),0);const dIn=o=>o.al.filter(x=>x.d==='in'&&x.n==='DUMEZ').reduce((t,x)=>t+x.q,0);
 return{need:s(o=>o.need),iss:s(o=>Math.min(o.iss,o.need)),issA:s(o=>o.iss),rp:s(o=>o.rp),ra:s(o=>o.ra),pin:s(o=>o.pin),recv:s(o=>o.recv),sent:s(o=>o.sent),pout:s(o=>o.pout),out:s(o=>o.out),stock:s(o=>Math.max(0,o.stock)),din:s(o=>dIn(o)),drv:s((o,b)=>Math.min(dIn(o),((R.WI[g.k][b]||{}).DUMEZ||0))),dsent:s((o,b)=>((R.XO[g.k].DUMEZ||{})[b]||0)),tk:s((o,b)=>(R.TK[g.k]||{})[b]||0),tkd:(R.TK[g.k]||{}).DUMEZ||0}}
function p3Sites(){const R=P3.R,gk=P3.g;return[...R.ST3.values()].filter(o=>(!P3.br||o.b===P3.br)&&(!gk||o.rows.some(r=>p3Gk(r)===gk))&&p3Ok(o.s,o.cab,o.b,o.rows.map(r=>r.codes.join(' ')+' '+r.n).join(' ')))}
function p3Kpi(){const R=P3.R,f0=v=>nf0.format(v),gk=P3.g;const sts=p3Sites();
 const rowsF=sts.flatMap(o=>o.rows.filter(r=>!gk||p3Gk(r)===gk));const q=rowsF.reduce((a,r)=>a+r.q,0),a=rowsF.reduce((s,r)=>s+Math.min(r.a,r.q),0);
 const du=sts.filter(o=>o.st==='du').length,dang=sts.filter(o=>o.st==='dang').length,sai=sts.filter(o=>o.st==='sai').length,chua=sts.filter(o=>o.st==='chua').length;
 const A=R.GT.filter(g=>!gk||g.k===gk).map(g=>[g,p3Agg(g)]);const reu=A.filter(([g])=>g.kind==='reuse');const rp=reu.reduce((s,[,x])=>s+x.rp,0),ra=reu.reduce((s,[,x])=>s+Math.min(x.ra,x.rp),0);
 const din=A.reduce((s,[,x])=>s+x.din,0),dsent=A.reduce((s,[,x])=>s+x.dsent,0),drv=A.reduce((s,[,x])=>s+x.drv,0);
 const T=R.T,sp=du/T.el,need=T.rem>0?(sts.length-du)/T.rem:null;
 const W=R.W.filter(w=>(!P3.br||w.b===P3.br||!w.b)&&(!gk||w.g===gk||!w.g));
 const ttl=[P3.br,gk?(R.GT.find(g=>g.k===gk)||{}).n:'',P3.q?'tìm “'+P3.q+'”':''].filter(Boolean).join(' · ');
 $('#p3K').innerHTML=`${ttl?`<div class="mu" style="margin:-4px 0 6px">Đang lọc: <b>${esc(ttl)}</b> <a href="#" id="p3Clr">bỏ lọc</a></div>`:''}<div class="k">${kpi('Trạm Phase 3 hoàn thành',f0(du)+' / '+f0(sts.length),f0(dang)+' đang làm · '+f0(sai)+' sai · '+f0(chua)+' chưa làm',du===sts.length&&sts.length?'g':'')}${kpi('Tỷ lệ cấp theo số lượng',(q?nf1.format(a/q*100):'0')+'%','đã xuất '+Q(a)+' / '+Q(q))}${kpi('Thu hồi Phase 2 dùng lại',rp?nf1.format(ra/rp*100)+'%':'–',Q(ra)+' / '+Q(rp))}${kpi('Dumez phải cấp',Q(din),'đã xuất '+Q(dsent)+' · CN nhận '+Q(drv))}${kpi('Tốc độ',nf1.format(sp)+' trạm/ngày',need!=null?'cần '+nf1.format(need)+' · còn '+T.rem+' ngày':'đã quá hạn',need!=null&&sp<need?'w':'g')}${kpi('Cảnh báo',f0(W.length),f0(W.filter(w=>w.sev==='err').length)+' nghiêm trọng',W.length?'w':'g')}</div>`;
 const act=[()=>{P3.sub='tr';P3.st='';p3Tabs();p3Body()},()=>p3Det('iss',gk,P3.br),()=>p3Det('ra',gk,P3.br),()=>p3Det('dum',gk,P3.br),()=>p3Det('day',gk,P3.br),()=>{P3.sub='cb';p3Tabs();p3Body()}];
 $$('#p3K .k>div').forEach((d,i)=>{d.style.cursor='pointer';d.title='Bấm để xem chi tiết';d.onclick=act[i]});
 const c=$('#p3Clr');if(c)c.onclick=e=>{e.preventDefault();P3.br='';P3.g='';P3.q='';$('#p3Br').value='';$('#p3G').value='';$('#p3Q').value='';p3Body()}}
function p3DetData(kind,gk,b){const R=P3.R;const c2gk=c=>{for(const g of R.GT)if(g.cs.has(c))return g.k;return''};const G=R.GT.filter(g=>!gk||g.k===gk);const okB=x=>!b||x===b;const gn=k=>(R.GT.find(g=>g.k===k)||{}).n||'';const nm=c=>nmL(c).split('|')[0].trim();let T='',cols=[],rows=[];
 const LC=[{h:'Ngày',k:'d',f:x=>vnd(x.d)},{h:'Mã trạm',k:'s',l:1},{h:'Mã tủ/trạm trong phiếu',k:'raw',l:1},{h:'CN',k:'b',l:1},{h:'Mã hàng',k:'c',l:1},{h:'Tên hàng',k:'n',l:1,f:x=>esc(String(x.n).slice(0,46))},{h:'SL',k:'q',f:x=>Q(x.q)},{h:'Kho',k:'wh',l:1,f:x=>esc(whShort(x.wh))},{h:'Số QĐ',k:'dc',l:1},{h:'Căn cứ',k:'src',l:1,f:x=>x.src==='qd'?'Theo QĐ':'Dự đoán'}];
 const SC=[{h:'Mã trạm',k:'s',l:1},{h:'CN',k:'b',l:1},{h:'Mã hàng',k:'c',l:1},{h:'Tên hàng',k:'n',l:1,f:x=>esc(String(x.n).slice(0,46))},{h:'Kế hoạch',k:'q',f:x=>Q(x.q)},{h:'Đã thực hiện',k:'a',f:x=>Q(x.a)},{h:'Lệch',k:'df',f:x=>x.df?`<span class="red">${x.df>0?'+':''}${Q(x.df)}</span>`:'0'},{h:'Trạng thái',k:'k',l:1,v:x=>PLST[x.k][0],f:x=>plBadge(x.k)}];
 const TC=[{h:'Ngày',k:'d',f:x=>vnd(x.d)},{h:'Số phiếu',k:'doc',l:1},{h:'Từ kho',l:1,v:x=>x.from,f:x=>`<b>${esc(p3NN(x.fn))}</b> <small class="mu">${esc(whShort(x.from))}</small>`},{h:'Đến kho',l:1,v:x=>x.to,f:x=>`<b>${esc(p3NN(x.tn))}</b> <small class="mu">${esc(whShort(x.to))}</small>`},{h:'Mã hàng',k:'c',l:1},{h:'Tên hàng',k:'n',l:1,f:x=>esc(String(x.n).slice(0,40))},{h:'Nhóm',k:'g',l:1,f:x=>esc(String(x.g).slice(0,28))},{h:'SL',k:'q',f:x=>Q(x.q)},{h:'File',k:'src',l:1,f:x=>x.src==='x'?'Tổng xuất':'Tổng nhập'}];
 if(kind==='iss'||kind==='need'||kind==='day'||kind==='src'){const is3=new Set(G.map(g=>g.i3));for(const r of R.R3.rows||[]){if(!is3.has(r.i)||!okB(r.b))continue;
   if(kind==='need'){if(p3Ok(r.s,r.b,r.codes.join(' '),r.n))rows.push({s:r.s,b:r.b,c:r.codes.join(', '),n:p3Nm(r.n),q:r.q,a:r.a,df:r.df,k:r.k})}else for(const x of r.L)if(p3Ok(r.s,r.b,x.l[1],x.l[2],nm(x.l[2]),x.l[5]))rows.push({d:x.l[0],s:r.s,b:r.b,raw:x.l[1],c:x.l[2],n:nm(x.l[2]),q:x.l[3],wh:x.l[5],dc:x.l[6],src:x.src})}
  if(kind==='need'){T='Phân bổ Phase 3 theo trạm';cols=SC}else if(kind==='day'){const m=new Map();for(const x of rows){const o=m.get(x.d)||{d:x.d,n:0,q:0,s:new Set()};o.n++;o.q+=x.q;o.s.add(x.s);m.set(x.d,o)}rows=[...m.values()].map(o=>({d:o.d,n:o.n,q:o.q,ns:o.s.size}));T='Xuất ra trạm Phase 3 theo ngày';cols=[{h:'Ngày',k:'d',f:x=>vnd(x.d)},{h:'Số dòng phiếu',k:'n'},{h:'Số trạm',k:'ns'},{h:'SL',k:'q',f:x=>Q(x.q)}]}
  else{T='Chi tiết phiếu xuất ra trạm Phase 3';cols=LC}}
 if(kind==='src'){const L2=p3DetData('ra',gk,b).rows,L3=p3DetData('recv',gk,b).rows;rows=L2.map(x=>({...x,ty:'Thu hồi Phase 2'})).concat(L3.map(x=>({d:x.d,s:'',raw:x.doc,b:p3NN(x.tn),c:x.c,n:x.n,q:x.q,wh:x.from,dc:'',src:'',ty:'Nhận chuyển từ '+p3NN(x.fn)})));T='Nguồn hàng: thu hồi Phase 2 và nhận chuyển';cols=[{h:'Loại',k:'ty',l:1},...LC.slice(0,9)]}
 else if(kind==='ra'||kind==='rp'){const is2=new Set(G.map(g=>g.i2).filter(x=>x!=null));for(const r of(R.R2&&R.R2.rows)||[]){if(!is2.has(r.i)||!okB(r.b))continue;
   if(kind==='rp'){if(p3Ok(r.s,r.b,r.codes.join(' '),r.n))rows.push({s:r.s,b:r.b,c:r.codes.join(', '),n:p3Nm(r.n),q:r.q,a:r.a,df:r.df,k:r.k})}else for(const x of r.L)if(p3Ok(r.s,r.b,x.l[1],x.l[2],nm(x.l[2]),x.l[5]))rows.push({d:x.l[0],s:r.s,b:r.b,raw:x.l[1],c:x.l[2],n:nm(x.l[2]),q:x.l[3],wh:x.l[5],dc:x.l[6],src:x.src})}
  T=kind==='rp'?'Kế hoạch thu hồi Phase 2 theo trạm':'Chi tiết phiếu thu hồi Phase 2';cols=kind==='rp'?SC:LC}
 else if(kind==='xl'){const gs=new Set(G.map(g=>g.k));rows=(R.XL||[]).filter(x=>gs.has(x.g)&&okB(x.b)&&p3Ok(x.s,x.raw,x.c,x.n,x.wh));T='Phiếu xuất trạm không ghi số QĐ, chi nhánh chưa có nguồn Phase 3 (không tính)';cols=[{h:'Ngày',k:'d',f:x=>vnd(x.d)},{h:'Mã trạm',k:'s',l:1},{h:'Mã tủ/trạm trong phiếu',k:'raw',l:1},{h:'CN',k:'b',l:1},{h:'Mã hàng',k:'c',l:1},{h:'Tên hàng',k:'n',l:1,f:x=>esc(String(x.n).slice(0,46))},{h:'SL không tính',k:'q',f:x=>Q(x.q)},{h:'Kho',k:'wh',l:1,f:x=>esc(whShort(x.wh))}]}
 else if(kind==='tk'||kind==='tkd'){const TKD=R.TKD;if(TKD){const cs=new Set(G.flatMap(g=>[...g.cs]));for(const r of TKD.rows){if(!cs.has(r[2]))continue;const n=p3TkNode(r[0],r[1],r[2]);if(!n)continue;if(kind==='tkd'?n!=='DUMEZ':(b?n!==b:!BRS.includes(n)))continue;if(!p3Ok(r[0],r[1],r[2],nm(r[2])))continue;rows.push({wh:r[0],whc:r[1],nd:n,c:r[2],n:nm(r[2]),q:r[3],bk:r[4],g:gn(c2gk(r[2]))})}}
  T=(kind==='tkd'?'Tồn kho Dumez':'Tồn kho chi nhánh')+(TKD?' ngày '+vnd(TKD.d):' (chưa nạp báo cáo tồn kho)');cols=[{h:'Kho',k:'wh',l:1,f:x=>`<b>${esc(p3NN(x.nd))}</b> <small class="mu">${esc(whShort(x.wh))}</small>`},{h:'Mã kho',k:'whc',l:1},{h:'Mã hàng',k:'c',l:1},{h:'Tên hàng',k:'n',l:1,f:x=>esc(String(x.n).slice(0,46))},{h:'Nhóm',k:'g',l:1,f:x=>esc(String(x.g).slice(0,28))},{h:'Tồn tốt',k:'q',f:x=>Q(x.q)},{h:'Hỏng',k:'bk',f:x=>x.bk?Q(x.bk):'–'}]}
 else if(['recv','sent','out','dum','tf'].includes(kind)){const gs=new Set(G.map(g=>g.k));for(const t of R.TFL){if(!gs.has(t.g))continue;let ok;
   if(kind==='recv')ok=t.src==='w'&&(b?t.tn===b:BRS.includes(t.tn));else if(kind==='sent')ok=t.src==='x'&&(b?t.tn===b:BRS.includes(t.tn));else if(kind==='out')ok=t.src==='x'&&(b?t.fn===b:BRS.includes(t.fn));else if(kind==='dum')ok=t.fn==='DUMEZ'&&(b?t.tn===b:BRS.includes(t.tn));else ok=!b||t.fn===b||t.tn===b;
   if(ok&&p3Ok(t.doc,t.c,t.fn,t.tn,t.from,t.to,nm(t.c)))rows.push({d:t.d,doc:t.doc,fn:t.fn,tn:t.tn,from:t.from,to:t.to,c:t.c,n:nm(t.c),q:t.q,src:t.src,g:gn(t.g)})}
  T={recv:'Phiếu nhập kho chi nhánh (nhận chuyển từ kho khác)',sent:'Phiếu kho khác xuất chuyển cho chi nhánh',out:'Phiếu chi nhánh chuyển đi (trả Dumez, Madeline, chi nhánh khác)',dum:'Phiếu Dumez chuyển về chi nhánh',tf:'Phiếu chuyển kho liên quan'}[kind];cols=TC}
 const sum=rows.reduce((a,x)=>a+(+x.q||0),0);return{T,cols,rows,sum}}
function p3Det(kind,gk,b){const d=p3DetData(kind,gk,b);const R=P3.R;const ttl=[b,gk?(R.GT.find(g=>g.k===gk)||{}).n:'Tất cả nhóm hàng',P3.q?'tìm “'+P3.q+'”':''].filter(Boolean).join(' · ');delete TB.p3det;
 openDr(`<h2>${esc(d.T)}</h2><p class="mu" style="margin:0 0 8px">${esc(ttl)} · ${nf0.format(d.rows.length)} dòng · tổng SL ${Q(d.sum)}</p>${kind==='day'&&d.rows.length?`<div class="card">${p3Chart(d.rows.slice().sort((a,b)=>a.d<b.d?-1:1).slice(-20).map(x=>vnd(x.d).slice(0,5)),[{n:'Số trạm có phiếu',v:d.rows.slice().sort((a,b)=>a.d<b.d?-1:1).slice(-20).map(x=>x.ns),c:'#378ADD'}],200)}</div>`:''}<div style="margin:0 0 8px"><button class="btn s p" type="button" id="p3DX">Tải Excel chi tiết</button></div>${tbl('p3det',d.cols,d.rows,{sk:0,sd:-1,lim:300,h:640})}`);
 $('#p3DX').onclick=()=>{const wb=XLSX.utils.book_new();const H=d.cols.map(c=>c.h);addSheet(wb,'Chi tiet',[H].concat(d.rows.map(x=>d.cols.map(c=>{let v=c.v?c.v(x):x[c.k];if(c.k==='d')v=vnd(v);if(c.k==='src')v=v==='qd'?'Theo QĐ':v==='du'?'Dự đoán':v==='x'?'Tổng xuất':v==='w'?'Tổng nhập':v;if(c.k==='k')v=PLST[v]?PLST[v][0]:v;return v}))));xWrite(wb,'Phase3_'+kind+'_'+ymd(new Date())+'.xlsx')}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-p3d]');if(!a)return;e.preventDefault();e.stopPropagation();const[k,g,b]=a.dataset.p3d.split('|');p3Det(k,g,b)},true);
/* ===== BÁO CÁO TỒN KHO (Inventory) ===== */
function parseTk(rs){const hi=hdrAt(rs,['warehouse code','product name','code']);if(hi<0)return{lvl:'err',L:[['err','Không tìm thấy dòng tiêu đề (Warehouse code, Product name, Code)']]};
 const H=rs[hi].map(lc),H1=(rs[hi+1]||[]).map(lc);const iw=H.findIndex(h=>/^ware.?v?house$/.test(h)),iwc=H.indexOf('warehouse code'),ic=H.indexOf('code'),ip=H.indexOf('product name');let ig=H1.indexOf('good'),ib=H1.indexOf('broken');if(ig<0)ig=H.indexOf('quantity');
 let d='';for(const r of rs.slice(0,hi))for(const c of r){const m=/(\d{1,2})[-\/.](\d{1,2})[-\/.](20\d{2})/.exec(String(c));if(m&&!d)d=m[3]+'-'+String(m[2]).padStart(2,'0')+'-'+String(m[1]).padStart(2,'0')}
 const out=[];const names={};for(const r of rs.slice(hi+(ib>=0?2:1))){const c=mc(r[ic]);if(!c)continue;const g=num(r[ig]),b=ib>=0?num(r[ib]):0;if(!g&&!b)continue;out.push([String(r[iw]??'').trim(),String(r[iwc]??'').trim(),c,g,b]);if(ip>=0&&!names[c])names[c]=[String(r[ip]||''),'']}
 if(!out.length)return{lvl:'err',L:[['err','Không có dòng tồn kho']]};const whs=new Set(out.map(x=>x[0]));
 return{lvl:'ok',data:{d,rows:out,u:Date.now()},names,L:[['ok',`Báo cáo tồn kho ngày ${d?vnd(d):'?'}: ${out.length.toLocaleString('vi-VN')} dòng · ${whs.size} kho`]]}}
async function tkLoad(){if(D.tk===undefined){try{D.tk=(await ST.get('tonkho'))||null}catch(e){D.tk=null}}return D.tk}
const p3TkNode=(w,c,code)=>/broken|damaged|kcs|thanh\s*l|chothanhly|warranty|bảo hành|tool|office|công cụ|sos|noc|ứng cứu/i.test(String(w))||/noc/i.test(String(c||''))?null:p3Node(w,c,code);/* bỏ kho NOC (kể cả kho ứng cứu thông tin *_NOC của chi nhánh) */
/* ===== NẠP DỮ LIỆU ===== */
const IMP={items:[],busy:false,master:null,
 add(files){for(const f of files)this.items.push({f,name:f.name,size:f.size,t:'',st:'wait',L:[],lvl:''});this.render();this.run()},
 async run(){if(this.busy)return;this.busy=true;try{
  this.master=JSON.parse(JSON.stringify(D.master||{ds:[],mau:[],fix:[]}));
  for(const it of this.items.filter(i=>i.st==='wait')){it.st='detect';this.render();try{const d=await detect(it.f);it.t=d.t;it.det=d;if(d.t==='?'){it.st='done';it.lvl='err';it.L=[['err',d.why]]}}catch(e){it.st='done';it.lvl='err';it.L=[['err','Không đọc được file: '+(e.message||e)]]}}
  const todo=this.items.filter(i=>i.st==='detect').sort((a,b)=>ORDER[a.t]-ORDER[b.t]);
  for(const it of todo){it.st='parse';this.render();await tick();
   try{const d=it.det;let r;
    if(it.t==='ds'){r=parseDS(d.rs);this.master.ds=r.data}
    else if(it.t==='mau'){const rs=d.rs||(await it.f.text()).split(/\r?\n/).filter(Boolean).map(csvSplit);r=parseMau(rs);this.master.mau=r.data}
    else if(it.t==='sup'){r=parseSup(d.wb,d.sn);const m=new Map((this.master.fix||[]).map(x=>[x[0],x]));for(const x of r.data||[])m.set(x[0],x);this.master.fix=[...m.values()]}
    else if(it.t==='norm')r=parseNorm(d.rs);
    else if(it.t==='ser'){it.saved=true;
     if(!S.admin)r={lvl:'err',L:[['err','Tra serial chỉ dành cho admin: đăng nhập admin rồi nạp lại file.']]};
     else{const sa=this.items.filter(x=>x.t==='asset'&&x.r&&x.r.ser).sort((p,q)=>p.r.ser.d<q.r.ser.d?1:-1)[0],src=sa&&sa.r.ser;const X=src?Object.assign(serBuild(src),{names:sa.r.names}):await serLoad();
      if(!X)r={lvl:'err',L:[['err','Chưa có danh sách serial trên hệ thống. Nạp file Tổng tài sản trạm kỳ mới nhất (cùng lúc với file serial, hoặc nạp và lưu trước) rồi nạp lại file serial.']]};
      else{const o=serSum(serLook(d.list,X),d.list,X,it.name);it.serOut=o;if(!src)SERX.out=o;
       r={lvl:o.found?'ok':'warn',L:[['ok',`Tra ${o.n.toLocaleString('vi-VN')} serial theo dữ liệu tài sản ngày ${vnd(o.d)}: tìm thấy ${o.found} (đang ở trạm ${o.site}, ở kho ${o.wh}, đã thanh lý ${o.liq})`]].concat(o.n-o.found?[['warn',`${o.n-o.found} serial không có trong file tài sản`]]:[]).concat(o.dup?[['info',`${o.dup} serial xuất hiện nhiều dòng`]]:[])}}}}
    else if(it.t==='mh'){it.saved=true;const m=tkGuess(d.wb,mhKnown(await loadSnap(S.B)));if(m&&m.sites){it.mh={...m,file:it.name};r={lvl:'ok',L:[['ok',`${m.sites.length} mã trạm. Bấm "Xem chi tiết" để xem hàng ở từng trạm.`]]}}else if(m&&m.list.length){it.mh={...m,file:it.name};r={lvl:'ok',L:[['ok',`${m.list.length} mã hàng. Bấm "Xem chi tiết" để xem trạm nào có, số lượng bao nhiêu.`]]}}else r={lvl:'err',L:[['err','Không tìm thấy mã hàng nào trong file. Kiểm tra lại cột mã hàng.']]}}
    else if(it.t==='onz'||it.t==='onj'){if(!S.admin)r={lvl:'err',L:[['err','Serial online chỉ dành cho admin: đăng nhập admin rồi nạp lại file.']]};else{r=parseOn(d.rs,it.t==='onz'?'zte':'jun');await onSave(r.data.kind,it.name,r.data.rows);it.saved=true;r.L.push(['ok','Đã lưu, xem ở tab Đối chiếu serial truyền dẫn.'])}}
    else if(it.t==='tk'){r=parseTk(d.rs);if(r.data){r.data.file=it.name.replace(/^[0-9a-f]{8}-/,'');try{await ST.set('tonkho',r.data);D.tk=r.data;it.saved=true;r.L.push(['ok','Đã lưu, dùng cho tab Kế hoạch Phase 3 (so sánh tồn kho chi nhánh).'])}catch(e){r.lvl='err';r.L.push(['err','Lỗi khi lưu: '+(e.message||e)])}}}
    else if(it.t==='kk')r=parseKK(d.wb);
    else if(it.t==='gk'){r=parseGK(d.rs);if(r.data){GKROWS=r.data.rows;buildR(this.master)}}
    else if(it.t==='asset')r=await parseAsset(it.f,(p,n)=>{it.prog=`Đang đọc ${nf0.format(p*100)}% · ${n.toLocaleString('vi-VN')} dòng`;this.render()});
    else if(it.t==='x'||it.t==='w')r=parseMov(it.t,d.rs);
    else if(it.t==='plan'){r=parsePlan(d.wb);if(r.data){r.data.name=it.name;it.sug=await planSugg(r.data)}}
    Object.assign(it,{r,lvl:r.lvl,L:r.L,st:'done',prog:''});if(['ds','mau','sup'].includes(it.t))buildR(this.master)}
   catch(e){console.error(e);Object.assign(it,{st:'done',lvl:'err',L:[['err','Lỗi khi đọc: '+(e.message||e)]]})}this.render()}
  /* đọc lại file nạp trước danh sách trạm để tính lại mã chưa gán */
 }finally{this.busy=false;this.render()}},
 render(){const el=$('#impList');if(!el)return;const its=this.items;
  el.innerHTML=its.map((it,i)=>`<div class="rp"><div><b>${esc(it.name)}</b><span class="mu">${(it.size/1048576).toFixed(1)} MB</span>${it.t?`<span class="tag info">${LBL[it.t]}</span>`:''}${it.st!=='done'?`<span class="tag info">${it.prog||(it.st==='wait'?'Chờ':it.st==='detect'?'Đang nhận dạng…':'Đang đọc…')}</span>`:`<span class="tag ${it.lvl}">${it.lvl==='ok'?'Đạt':it.lvl==='warn'?'Cảnh báo':'Lỗi'}</span>`}${it.saved&&it.t!=='ser'&&it.t!=='mh'?'<span class="tag ok">Đã lưu</span>':''}<button class="btn s" type="button" style="margin-left:auto" data-rm="${i}">Bỏ</button></div>
   ${it.L.length?`<ul>${it.L.map(([l,t])=>`<li class="${l}">${t}</li>`).join('')}</ul>`:''}${it.t==='plan'&&it.r&&it.r.data&&!it.saved?planForm(it,i):''}${it.serOut?`<div style="display:flex;gap:8px;margin-top:8px"><button class="btn p s" type="button" data-sx="${i}">Tải file kết quả (.xlsx)</button><button class="btn s" type="button" data-sv="${i}">Xem chi tiết</button></div>`:''}${it.mh?`<div style="margin-top:8px"><button class="btn p s" type="button" data-mv="${i}">Xem chi tiết</button></div>`:''}</div>`).join('');
  const can=its.some(i=>i.st==='done'&&i.lvl!=='err'&&!i.saved);$('#impSave').disabled=!can||this.busy;$('#impSave').textContent=S.admin?'Lưu vào dữ liệu':'Đăng nhập admin để lưu';
  $$('[data-rm]').forEach(b=>b.onclick=()=>{const x=its.splice(+b.dataset.rm,1)[0];if(x&&x.t==='gk'&&!x.saved){GKROWS=D.gk?D.gk.rows:null;buildR(IMP.master||D.master)}if(!its.length)buildR(D.master);this.render()});
  $$('[data-sx]').forEach(x=>x.onclick=()=>serXls(its[+x.dataset.sx].serOut));$$('[data-sv]').forEach(x=>x.onclick=()=>{SERX.out=its[+x.dataset.sv].serOut;SERX.md='sn';show('ser')});$$('[data-mv]').forEach(x=>x.onclick=()=>{{const m=its[+x.dataset.mv].mh;mhSet(m,m.file)}SERX.md='mh';show('ser')});
  $$('[data-pdc]').forEach(x=>x.oninput=()=>{its[+x.dataset.pdc].dc=x.value.trim()});$$('[data-pdt]').forEach(x=>x.onchange=()=>{its[+x.dataset.pdt].pdt=x.value});
  $$('[data-pdir]').forEach(x=>x.onchange=()=>{const[i,j]=x.dataset.pdir.split(':');its[+i].r.data.items[+j].dir=x.value});
  $$('[data-pex]').forEach(x=>x.onchange=()=>{const[i,j]=x.dataset.pex.split(':');its[+i].r.data.items[+j].ex=!x.checked});
  $$('[data-psg]').forEach(x=>x.onclick=()=>{const[i,v]=[+x.dataset.psg,x.dataset.v];its[i].dc=v;const inp=$(`[data-pdc="${i}"]`);inp.value=v;inp.dispatchEvent(new Event('input'))})}};
const planDate=n=>{const fm=/(20\d{2})(\d{2})(\d{2})/.exec(n||'');return fm&&+fm[2]>=1&&+fm[2]<=12&&+fm[3]>=1&&+fm[3]<=31?fm[1]+'-'+fm[2]+'-'+fm[3]:''};
function planForm(it,i){const d=it.r.data;return`<div style="padding:4px 12px 12px"><div class="fm" style="grid-template-columns:minmax(0,300px) minmax(0,220px) 1fr;align-items:end"><label>Số quyết định (DC) của kế hoạch – không bắt buộc<input type="text" data-pdc="${i}" value="${esc(it.dc||'')}" placeholder="ví dụ 2026_392823"></label><label>Ngày quyết định – chỉ tính phiếu từ ngày hôm sau<input type="date" data-pdt="${i}" value="${esc(it.pdt??planDate(it.name))}"></label><div class="mu">Gợi ý theo số trạm trùng: ${(it.sug||[]).map(s=>`<span class="chip" data-psg="${i}" data-v="${esc(s[0])}">${esc(s[0])} · ${s[1]} trạm</span>`).join(' ')||'không có'}</div></div>
 <div class="tw" style="margin-top:8px;max-height:300px"><table><thead><tr><th class="l">Tên hàng</th><th class="l">Mã</th><th>Tổng KH</th><th class="l">Loại</th><th class="l">Tính %</th></tr></thead><tbody>${d.items.map((x,j)=>`<tr><td class="l">${esc(x.n)}</td><td class="l">${esc(x.codes.join(', '))}</td><td>${nf0.format(d.rows.reduce((a,r)=>a+r[1][j],0))}</td><td class="l"><select data-pdir="${i}:${j}"><option value="x" ${x.dir==='x'?'selected':''}>Xuất</option><option value="w" ${x.dir==='w'?'selected':''}>Thu hồi</option></select></td><td class="l"><input type="checkbox" data-pex="${i}:${j}" ${x.ex?'':'checked'}></td></tr>`).join('')}</tbody></table></div></div>`}
async function planSugg(pd){const ps=new Set(pd.rows.map(([c])=>{const z=res(c);return z?z.s:c}));const m=new Map();
 const scan=l=>{if(!l[6]||l[6].startsWith('PO'))return;const z=res(l[1],l[7]);if(!z||!ps.has(z.s))return;let s=m.get(l[6]);if(!s){s=new Set();m.set(l[6],s)}s.add(z.s)};
 for(const t of['x','w'])for(const ym of D.idx.months[t]){const doc=await loadMov(t,ym);if(doc)doc.l.forEach(scan)}
 for(const it of IMP.items)if((it.t==='x'||it.t==='w')&&it.r&&it.r.data)it.r.data.lines.forEach(scan);
 return[...m].map(([k,s])=>[k,s.size]).sort((a,b)=>b[1]-a[1]).slice(0,5)}
async function impSave(){if(!S.admin){adminLogin(impSave);return}const its=IMP.items.filter(i=>i.st==='done'&&i.lvl!=='err'&&!i.saved);
 for(const it of its)if(it.t==='plan'){it.dc=normDC(it.dc)||('KH '+it.name.replace(/\.[^.]+$/,'').replace(/^[0-9a-f]{8}-/,'').slice(0,40))}
 ld('Đang lưu…');const log=[];let mchg=false;
 try{for(const it of its){const d=it.r.data;
   if(['ds','mau','sup'].includes(it.t))mchg=true;
   else if(it.t==='asset'){if(it.r.ser&&!D.idx.snaps.some(s=>s.d>d.d)){await ST.set('serial',it.r.ser);SERX.k=''}await ST.set('snap:'+d.d,d);D.snaps[d.d]=d;const o=D.idx.snaps.find(s=>s.d===d.d);if(o)Object.assign(o,{file:d.file,n:d.n});else D.idx.snaps.push({d:d.d,file:d.file,n:d.n,t:0,tt:0,br:{}});D.idx.snaps.sort((a,b)=>a.d<b.d?-1:1);Object.assign(D.names,Object.fromEntries(Object.entries(it.r.names).filter(([k])=>!D.names[k])))}
   else if(it.t==='x'||it.t==='w'){const[c0,c1]=d.cov;for(const ym of monthsBetween(c0,c1)){const k=it.t+':'+ym;let doc=await loadMov(it.t,ym)||{l:[],dept:{}};doc.l=doc.l.filter(l=>l[0]<c0||l[0]>c1).concat(d.lines.filter(l=>l[0].slice(0,7)===ym));if(d.tf){doc.tf=(doc.tf||[]).filter(l=>l[0]<c0||l[0]>c1).concat(d.tf.filter(l=>l[0].slice(0,7)===ym));D.idx.tfv=1}doc.dept=Object.assign(doc.dept||{},d.depts);D.mov[k]=doc;await ST.set('mov:'+k,doc);if(!D.idx.months[it.t].includes(ym))D.idx.months[it.t].push(ym)}
    D.idx.months[it.t].sort();const cv=D.idx.cov[it.t].filter(r=>!(r[0]>=c0&&r[1]<=c1));cv.push([c0,c1,it.name]);D.idx.cov[it.t]=cv.sort((a,b)=>a[0]<b[0]?-1:1);Object.assign(D.names,it.r.names)}
   else if(it.t==='plan'){const from=it.pdt??planDate(it.name);const p={dc:it.dc,from,name:it.name,sheet:d.sheet,items:d.items,rows:d.rows,upd:Date.now(),dv2:1};await ST.set('plan:'+it.dc,p);D.plans[it.dc]=p;if(!D.idx.plans.includes(it.dc))D.idx.plans.push(it.dc)}
   else if(it.t==='norm'){D.norm={rows:d,upd:Date.now()};await ST.set('norm',D.norm)}
   else if(it.t==='kk'){await ST.set('kk',d);KKX.K=d}
   else if(it.t==='gk'){D.gk={file:it.name,rows:d.rows,upd:Date.now()};GKROWS=d.rows;await ST.set('giaokhoan',D.gk);GKC.k=''}
   it.saved=true;log.push({u:Date.now(),f:it.name,t:LBL[it.t],l:it.lvl,m:it.L.filter(x=>x[0]!=='info').map(x=>x[1].replace(/<[^>]+>/g,'')).slice(0,3).join(' | ')})}
  if(mchg){D.master=IMP.master;D.master.upd=Date.now();await ST.set('master',D.master)}buildR(D.master);
  await ST.set('names',D.names);await rebuildDC();await rebuildTotals();D.idx.log=(D.idx.log||[]).concat(log).slice(-200);D.idx.upd=Date.now();await ST.set('idx',D.idx);
  pickPeriods();CMP.key='';await saveAlerts();toast('Đã lưu '+its.length+' file'+(ST.mode==='local'?' trên máy':' lên Google Sheet'))}
 catch(e){console.error(e);toast('Lỗi khi lưu: '+(e.message||e),6000)}finally{ld('');refreshSel();if(S.tab==='imp')await vImp();else IMP.render()}}
async function rebuildTotals(){for(const s of D.idx.snaps){const d=await loadSnap(s.d);if(!d)continue;let t=0,tt=0;const br={};for(const[raw,c,q,v]of d.a){const z=res(raw,d.g[raw]);if(!z)continue;if(z.b===TT){tt+=v;continue}t+=v;br[z.b]=(br[z.b]||0)+v}s.t=t;s.tt=tt;s.br=br}}
async function saveAlerts(){try{const sa=S.A,sb=S.B;if(!sb)return;const r=await prep();if(!r)return;const pl=[];for(const dc of D.idx.plans){const c=await planCalc(dc);if(!c)continue;const px=c.PX;pl.push({dc,px:px.total,none:px.none,n:px.n})}
 await ST.set('alerts',{upd:Date.now(),A:sa,B:sb,thr:S.cfg.thr,rate:S.cfg.rate,top:r.alerts.slice(0,10).map(o=>({s:o.s,b:o.b,dv:Math.round(usd(o.dv)),pv:Math.round(usd(o.pv)),cv:Math.round(usd(o.cv))})),plans:pl,emails:S.cfg.emails})}catch(e){console.warn(e)}}
async function vImp(){const el=$('#p-imp');
 const cov=t=>D.idx.cov[t].map(r=>`<span class="chip">${vnd(r[0])} → ${vnd(r[1])}</span>`).join(' ')||'<span class="mu">chưa có</span>';
 el.innerHTML=`<div class="card"><h3>Nạp file <small>thả nhiều file một lúc, tool tự nhận dạng và kiểm tra</small></h3>
 <div class="dz" id="dz"><b>Kéo thả file vào đây hoặc bấm để chọn</b>Tổng tài sản trạm (.csv) · Export Summary · Import Summary (thu hồi) · Danh sách trạm · Mau_Tram_Tu · Kế hoạch · Định mức · Giao khoán trạm · File bổ sung mã chưa gán<input type="file" id="fi" multiple hidden></div>
 <div id="impList"></div><div style="display:flex;gap:8px;margin-top:10px"><button class="btn p" type="button" id="impSave" disabled>Lưu vào dữ liệu</button><button class="btn" type="button" id="impClr">Xóa danh sách</button></div></div>
 <div class="g2"><div class="card"><h3>Dữ liệu đã có</h3>
  <p style="margin:4px 0"><b>Kỳ chốt tài sản:</b> ${D.idx.snaps.map(s=>`<span class="chip">${vnd(s.d)}${D.idx.locks.includes(s.d)?' · khóa':''}</span>`).join(' ')||'<span class="mu">chưa có</span>'}</p>
  <p style="margin:4px 0"><b>Phiếu xuất:</b> ${cov('x')}</p><p style="margin:4px 0"><b>Phiếu thu hồi:</b> ${cov('w')}</p>
  <p style="margin:4px 0"><b>Danh sách trạm:</b> ${D.master?`${(D.master.ds||[]).length} trạm chuẩn · ${(D.master.mau||[]).length} dòng Mau_Tram_Tu · ${(D.master.fix||[]).length} mã bổ sung`:'<span class="mu">chưa có</span>'}</p>
  <p style="margin:4px 0"><b>Kế hoạch:</b> ${D.idx.plans.map(p=>`<span class="chip" data-go="dc:${esc(p)}">${esc(p)}</span>`).join(' ')||'<span class="mu">chưa có</span>'} · <b>Định mức:</b> ${D.norm?D.norm.rows.length+' dòng':'<span class="mu">chưa có</span>'} · <b>Giao khoán:</b> ${D.gk?D.gk.rows.length+' trạm ('+esc(D.gk.file||'')+')':'<span class="mu">chưa có</span>'}</p>
  ${S.admin?`<div style="margin-top:10px"><h3 style="margin-bottom:6px">Khóa sổ kỳ chốt</h3>${D.idx.snaps.map(s=>`<label style="margin-right:12px"><input type="checkbox" data-lock="${s.d}" ${D.idx.locks.includes(s.d)?'checked':''}> ${vnd(s.d)}</label>`).join('')}</div>`:''}</div>
 <div class="card"><h3>Cài đặt ${S.admin?'':'<small>chỉ admin sửa được</small>'}</h3><div class="fm">
  <label>Tỷ giá (gốc / 1 USD)<input type="number" id="cRate" step="any" value="${S.cfg.rate}" ${S.admin?'':'disabled'}></label>
  <label>Ngưỡng cảnh báo trạm tăng (USD)<input type="number" id="cThr" step="any" value="${S.cfg.thr}" ${S.admin?'':'disabled'}></label>
  <label>Mã không tính % kế hoạch (chỉ báo đỏ), cách nhau dấu phẩy<input type="text" id="cEx" value="${esc((S.cfg.excl||[]).join(', '))}" ${S.admin?'':'disabled'}></label>
  <label>Mã tương đương (mỗi nhóm một dòng, các mã cách nhau dấu phẩy)<textarea id="cEq" rows="3" style="border:1px solid var(--line);border-radius:7px;padding:6px 9px;font:inherit" ${S.admin?'':'disabled'}>${esc((S.cfg.eq||[]).map(g=>g.join(', ')).join('\n'))}</textarea></label>
  <label>Email nhận cảnh báo hàng tuần (cách nhau dấu phẩy)<input type="text" id="cEm" value="${esc(S.cfg.emails||'')}" ${S.admin?'':'disabled'}></label>
 </div><div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn p" type="button" id="cSave">Lưu cài đặt</button><button class="btn" type="button" id="bkD">Tải toàn bộ dữ liệu (.json)</button><label class="btn" style="display:inline-flex;align-items:center">Mở file dữ liệu<input type="file" id="bkU" accept=".json" hidden></label></div></div></div><div class="gap"></div>
 <div class="card"><h3>Nhật ký nạp</h3>${tbl('log',[{h:'Thời gian',k:'u',l:1,f:x=>new Date(x.u).toLocaleString('vi-VN')},{h:'File',k:'f',l:1},{h:'Loại',k:'t',l:1},{h:'Kết quả',k:'l',l:1,f:x=>`<span class="tag ${x.l}">${x.l==='ok'?'Đạt':x.l==='warn'?'Cảnh báo':'Lỗi'}</span>`},{h:'Ghi chú',k:'m',l:1,cls:()=>'wrap'}],[...(D.idx.log||[])].reverse(),{lim:100,h:360})}</div><div class="gap"></div>
 <div class="card"><h3>Nhật ký sửa dữ liệu <small>ai sửa, sửa gì, lúc nào · máy chủ tự ghi</small></h3><div id="nkS"><div class="mu">Đang tải…</div></div></div>`;
 nkTai();
 const dz=$('#dz'),fi=$('#fi');dz.onclick=()=>fi.click();fi.onchange=()=>{IMP.add([...fi.files]);fi.value=''};
 dz.ondragover=e=>{e.preventDefault();dz.classList.add('on')};dz.ondragleave=()=>dz.classList.remove('on');dz.ondrop=e=>{e.preventDefault();dz.classList.remove('on');IMP.add([...e.dataTransfer.files])};
 $('#impSave').onclick=impSave;$('#impClr').onclick=()=>{IMP.items=[];buildR(D.master);IMP.render()};IMP.render();
 $$('[data-lock]').forEach(x=>x.onchange=async()=>{const d=x.dataset.lock;D.idx.locks=D.idx.locks.filter(v=>v!==d);if(x.checked)D.idx.locks.push(d);await ST.set('idx',D.idx);toast(x.checked?'Đã khóa sổ '+vnd(d):'Đã mở khóa '+vnd(d))});
 $('#cSave').onclick=async()=>{  if(S.admin){S.cfg.rate=num($('#cRate').value)||131;S.cfg.thr=num($('#cThr').value)||5000;S.cfg.excl=$('#cEx').value.split(/[,;\s]+/).map(mc).filter(Boolean);S.cfg.eq=$('#cEq').value.split('\n').map(l=>l.split(/[,;\s]+/).map(mc).filter(Boolean)).filter(g=>g.length>1);S.cfg.emails=$('#cEm').value.trim();buildEQ();await ST.set('cfg',S.cfg);CMP.key=''}
  await ST.refresh();toast('Đã lưu cài đặt');svUpd()};
 $('#bkD').onclick=async()=>{const o={};for(const k of await IDB.keys()){if(k==='kkc')continue;const v=await IDB.get(k);if(v)o[k]=v.v}dl(new Blob([JSON.stringify({app:'tts_natcom',ver:VER,at:Date.now(),data:o})],{type:'application/json'}),'TaiSanTram_du_lieu_'+ymd(new Date())+'.json')};
 $('#bkU').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(!S.admin){adminLogin(()=>{});return}try{const j=JSON.parse(await f.text());if(j.app!=='tts_natcom')throw Error('Không phải file dữ liệu của tool');for(const[k,v]of Object.entries(j.data))await IDB.set(k,{v,u:Date.now(),d:1});await ST.flush();await reloadAll();toast('Đã mở '+Object.keys(j.data).length+' mục dữ liệu')}catch(x){toast('Lỗi: '+x.message,5000)}}}
async function nkTai(){const b=$('#nkS');if(!b||!S.admin)return;try{const r=await ST.rpc({op:'log'});if(!$('#nkS'))return;if(!r.ok)throw Error(r.err||'');$('#nkS').innerHTML=r.rows.length?tbl('nks',[{h:'Thời gian',k:'t',l:1,f:x=>new Date(x.t).toLocaleString('vi-VN')},{h:'Tài khoản',k:'by',l:1},{h:'Thao tác',k:'op',l:1},{h:'Dữ liệu',k:'nd',l:1,cls:()=>'wrap'},{h:'Chi tiết',k:'ct',l:1,cls:()=>'wrap'}],r.rows,{lim:100,h:360}):'<div class="mu">Chưa có lần sửa nào</div>'}catch(e){b.innerHTML='<div class="mu">Chưa tải được nhật ký</div>'}}
const dl=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)};
/* ===== ADMIN ===== */
function adminLogin(){toast('Việc này cần tài khoản admin. Đăng nhập admin ở trang chủ AssetHome rồi mở lại tool.',5000)}
/* ===== XUẤT EXCEL ===== */
/* file Excel không dùng tiếng Việt: giao diện VI (hoặc đang tắt dịch) thì mượn từ điển tiếng Anh lúc tạo sheet */
let ENX=null;function xEn(f){if(TRX)return f();const l=S.lang,a=TRX,b=TRM,c=TRW;try{S.lang='en';if(ENX)[TRX,TRM,TRW]=ENX;else{buildTr();ENX=[TRX,TRM,TRW]}return f()}finally{S.lang=l;TRX=a;TRM=b;TRW=c}}
const aoaS=a=>xEn(()=>XLSX.utils.aoa_to_sheet(a.map(r=>r.map(c=>typeof c==='string'?trS(c):c))));
/* bảng tổng hợp từ bảng chi tiết: gom theo cột keys (chỉ số), đếm dòng, cộng cột sums */
function sumAoa(aoa,keys,sums,cnt='Số dòng'){const H=aoa[0],m=new Map();for(const r of aoa.slice(1)){const k=keys.map(i=>r[i]??'').join('\u0001');let o=m.get(k);if(!o){o={k:keys.map(i=>r[i]??''),n:0,s:sums.map(()=>0)};m.set(k,o)}o.n++;sums.forEach((i,j)=>{const v=typeof r[i]==='number'?r[i]:parseFloat(r[i]);if(isFinite(v))o.s[j]+=v})}
 const rows=[...m.values()].sort((a,b)=>String(a.k.join('|')).localeCompare(String(b.k.join('|')),'vi',{numeric:true})).map(o=>[...o.k,o.n,...o.s.map(v=>Math.round(v*1000)/1000)]);
 const tot=['TỔNG',...keys.slice(1).map(()=>''),rows.reduce((a,r)=>a+r[keys.length],0),...sums.map((_,j)=>Math.round(rows.reduce((a,r)=>a+r[keys.length+1+j],0)*1000)/1000)];
 return[[...keys.map(i=>H[i]),cnt,...sums.map(i=>H[i])],...rows,tot]}
const XSHN={"Tong hop theo tram": ["Summary by site", "Rezime pa sit"], "Ma hang va tram": ["Items and sites", "Atik ak sit"], "Tong hop ma hang": ["Item summary", "Rezime atik"], "Chi tiet theo tram": ["Details by site", "Detay pa sit"], "Bao cao kho": ["Warehouse report", "Rapò depo"], "Canh bao": ["Alerts", "Alèt"], "Cap tu Dumez": ["Supply from Dumez", "Livrezon Dumez"], "Chi nhanh": ["Branches", "Branch yo"], "Chi nhanh x nhom": ["Branch x group", "Branch x gwoup"], "Chi tiet": ["Details", "Detay"], "Chi tiet phieu xuat tram": ["Site issue vouchers", "Bon bay sit"], "Chi tiet tram": ["Site details", "Detay sit"], "Danh_sach_tram": ["Site list", "Lis sit"], "Lech": ["Differences", "Diferans"], "Ma chua gan": ["Unmapped codes", "Kòd san plas"], "Ma da du doan": ["Predicted codes", "Kòd prevwa"], "Ngoai giao khoan": ["Outside assignment", "Deyò asiyasyon"], "Nguoi giu TS khong giao": ["Holders not assigned", "Moun ki kenbe san asiyasyon"], "Nhan vien": ["Staff", "Anplwaye"], "Phieu": ["Vouchers", "Bon"], "Phieu chuyen kho": ["Transfer vouchers", "Bon transfè"], "Quyet dinh": ["Decisions", "Desizyon"], "Sai tram - sai ma": ["Wrong site - wrong code", "Move sit - move kòd"], "Tai san": ["Assets", "Byen"], "Tat ca tram": ["All sites", "Tout sit"], "Theo ngay": ["By day", "Pa jou"], "Thong tin": ["Information", "Enfòmasyon"], "Thong_bao": ["Notice", "Avi"], "Tom tat": ["Summary", "Rezime"], "Ton kho": ["Stock", "Stòk"], "Tong hop": ["Summary", "Rezime"], "Tong hop nguyen nhan": ["Causes summary", "Rezime kòz"], "Tong hop nhom hang": ["Item groups summary", "Rezime gwoup atik"], "Tong quan": ["Overview", "Apèsi"], "Tong_hop": ["Summary", "Rezime"], "Tram": ["Sites", "Sit"], "Tram x ma hang": ["Site x item", "Sit x atik"], "Tuyen cap bo ra": ["Cable routes excluded", "Wout kab retire"], "Vat tu tung tram": ["Materials per site", "Materyèl pa sit"], "BatKhaKhang": ["Force majeure", "Fòs majè"]};
const xShName=n=>{if(!TRX)return n;const i=S.lang==='en'?0:1;n=String(n);if(XSHN[n])return XSHN[n][i];const k=Object.keys(XSHN).sort((a,b)=>b.length-a.length).find(k=>n.startsWith(k+' '));return k?XSHN[k][i]+n.slice(k.length):trS(n)};
function addSheet(wb,name,aoa,w){return xEn(()=>addSheet0(wb,name,aoa,w))}
function addSheet0(wb,name,aoa,w){if(TRX){aoa=aoa.map(r=>r.map(c=>typeof c==='string'?trS(c):c));name=xShName(name)}const ws=XLSX.utils.aoa_to_sheet(aoa);
 if(!w){const n=Math.max(...aoa.map(r=>r.length),1);w=[];for(let j=0;j<n;j++){let m=6;for(const r of aoa.slice(0,300)){const v=r[j];if(v==null||v==='')continue;m=Math.max(m,Math.min(60,String(typeof v==='number'?nf2.format(v):v).length+2))}w.push(m)}}
 ws['!cols']=w.map(x=>({wch:x}));name=String(name).replace(/[\[\]:*?\/\\]/g,' ').slice(0,31);let nm=name,i=2;while(wb.SheetNames.includes(nm))nm=name.slice(0,28)+' '+i++;XLSX.utils.book_append_sheet(wb,ws,nm)}
/* Excel có khung, tiêu đề tô màu, lọc tự động */
const XB={style:'thin',color:{rgb:'A6B0C0'}},XBD={top:XB,bottom:XB,left:XB,right:XB};
function xStyle(ws){if(!ws['!ref'])return;const R=XLSX.utils.decode_range(ws['!ref']),cell=(r,c)=>ws[XLSX.utils.encode_cell({r,c})];const nc=R.e.c-R.s.c+1;
 const cnt=r=>{let n=0;for(let c=R.s.c;c<=R.e.c;c++){const x=cell(r,c);if(x&&x.v!==''&&x.v!=null)n++}return n};
 let h=R.s.r;for(let r=R.s.r;r<=Math.min(R.e.r,R.s.r+8);r++){if(cnt(r)>=Math.max(2,Math.ceil(nc*.6))){h=r;break}}
 for(let r=R.s.r;r<h;r++)for(let c=R.s.c;c<=R.e.c;c++){const x=cell(r,c);if(x)x.s={font:{name:'Arial',bold:true,sz:r===R.s.r?13:11,color:{rgb:XO.dk}}}}
 const isTot=r=>{const x=cell(r,R.s.c),y=cell(r,R.s.c+1);return[x,y].some(z=>z&&/^(tổng|cộng|toàn mạng|total|tout rezo|whole network)/i.test(String(z.v||'')))};
 for(let r=h;r<=R.e.r;r++){const hd=r===h,tt=!hd&&isTot(r),zb=!hd&&!tt&&(r-h)%2===0;
  for(let c=R.s.c;c<=R.e.c;c++){const ref=XLSX.utils.encode_cell({r,c});let x=ws[ref];if(!x){x=ws[ref]={t:'s',v:''}}
   const num=x.t==='n';if(num&&!x.z)x.z=Number.isInteger(x.v)?'#,##0':'#,##0.00';
   x.s=hd?{font:{name:'Arial',bold:true,color:{rgb:XO.dk},sz:10},fill:{patternType:'solid',fgColor:{rgb:XO.lt}},alignment:{horizontal:'center',vertical:'center',wrapText:true},border:XOBD}
    :{font:{name:'Arial',sz:10,bold:tt||undefined,color:tt?{rgb:XO.dk}:undefined},fill:tt?{patternType:'solid',fgColor:{rgb:XO.tt}}:zb?{patternType:'solid',fgColor:{rgb:XO.zb}}:undefined,alignment:{vertical:'center',horizontal:num?'right':'left'},border:XOBD}}}
 ws['!rows']=ws['!rows']||[];ws['!rows'][h]={hpt:30};
 if(R.e.r>h)ws['!autofilter']={ref:XLSX.utils.encode_range({s:{r:h,c:R.s.c},e:{r:R.e.r,c:R.e.c}})}}
let XSP=null;const xLib=()=>window.XLSXS?Promise.resolve(window.XLSXS):XSP||(XSP=new Promise(ok=>{const X0=window.XLSX,s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js';s.onload=()=>{window.XLSXS=window.XLSX;window.XLSX=X0;ok(window.XLSXS)};s.onerror=()=>{window.XLSX=X0;ok(X0)};document.head.appendChild(s)}));
/* ===== Biểu đồ Excel thật (chèn drawing + chart XML vào file xlsx) ===== */
const XC_OR=['F26F21','1F3864','70AD47','FFC000','5B9BD5','A5A5A5','C00000','7030A0','00B0F0','9E480E'];
const xcEsc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const xcCol=n=>{let s='';n++;while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=(n-m-1)/26|0}return s};
const xcRef=(sh,c,r1,r2)=>`'${String(sh).replace(/'/g,"''")}'!$${xcCol(c)}$${r1+1}:$${xcCol(c)}$${r2+1}`;
function xcChartXml(ch,sh){/* ch:{type:'col'|'bar'|'pie'|'line'|'stack'|'doughnut',title,cat:{c,r1,r2},ser:[{name,c,color}],cats,vals} */
 const pie=ch.type==='pie'||ch.type==='doughnut',line=ch.type==='line',stack=ch.type==='stack'||ch.type==='stackbar';
 const sp=c=>`<c:spPr><a:solidFill><a:srgbClr val="${c}"/></a:solidFill>${line?`<a:ln w="28575" cap="rnd"><a:solidFill><a:srgbClr val="${c}"/></a:solidFill><a:round/></a:ln>`:''}</c:spPr>`;
 const txt=(sz,b,c)=>`<c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="${sz}" b="${b?1:0}"><a:solidFill><a:srgbClr val="${c||'404040'}"/></a:solidFill><a:latin typeface="Arial"/></a:defRPr></a:pPr><a:endParaRPr lang="en-US"/></a:p></c:txPr>`;
 const cache=(vals,num)=>num?`<c:numCache><c:formatCode>General</c:formatCode><c:ptCount val="${vals.length}"/>${vals.map((v,i)=>`<c:pt idx="${i}"><c:v>${+v||0}</c:v></c:pt>`).join('')}</c:numCache>`:`<c:strCache><c:ptCount val="${vals.length}"/>${vals.map((v,i)=>`<c:pt idx="${i}"><c:v>${xcEsc(v)}</c:v></c:pt>`).join('')}</c:strCache>`;
 const ser=ch.ser.map((s,i)=>{const col=s.color||XC_OR[i%XC_OR.length];
  const dpt=pie?ch.cats.map((_,k)=>`<c:dPt><c:idx val="${k}"/><c:bubble3D val="0"/>${sp((s.pc&&s.pc[k])||XC_OR[k%XC_OR.length])}</c:dPt>`).join(''):'';
  const lbl=`<c:dLbls>${txt(800,0,pie||stack?'FFFFFF':'404040')}${pie?'<c:dLblPos val="bestFit"/>':''}<c:showLegendKey val="0"/><c:showVal val="${pie?0:ch.lbl===false?0:1}"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="${pie?1:0}"/><c:showBubbleSize val="0"/></c:dLbls>`;
  return`<c:ser><c:idx val="${i}"/><c:order val="${i}"/><c:tx><c:strRef><c:f>${xcRef(sh,s.c,ch.hr,ch.hr)}</c:f>${cache([s.name],0)}</c:strRef></c:tx>${pie?'':sp(col)}${pie||line?'':'<c:invertIfNegative val="0"/>'}${dpt}${lbl}${line?'<c:marker><c:symbol val="circle"/><c:size val="5"/></c:marker>':''}<c:cat><c:strRef><c:f>${xcRef(sh,ch.cat.c,ch.cat.r1,ch.cat.r2)}</c:f>${cache(ch.cats,0)}</c:strRef></c:cat><c:val><c:numRef><c:f>${xcRef(sh,s.c,ch.cat.r1,ch.cat.r2)}</c:f>${cache(s.vals,1)}</c:numRef></c:val>${line?'<c:smooth val="0"/>':''}</c:ser>`}).join('');
 const ax=`<c:axId val="5001"/><c:axId val="5002"/>`;
 let plot;if(pie)plot=ch.type==='doughnut'?`<c:doughnutChart><c:varyColors val="1"/>${ser}<c:firstSliceAng val="0"/><c:holeSize val="55"/></c:doughnutChart>`:`<c:pieChart><c:varyColors val="1"/>${ser}<c:firstSliceAng val="0"/></c:pieChart>`;
 else if(line)plot=`<c:lineChart><c:grouping val="standard"/><c:varyColors val="0"/>${ser}<c:marker val="1"/>${ax}</c:lineChart>`;
 else plot=`<c:barChart><c:barDir val="${ch.type==='bar'||ch.type==='stackbar'?'bar':'col'}"/><c:grouping val="${stack?'stacked':'clustered'}"/><c:varyColors val="0"/>${ser}<c:gapWidth val="55"/>${stack?'<c:overlap val="100"/>':''}${ax}</c:barChart>`;
 const hb=ch.type==='bar'||ch.type==='stackbar';
 const axes=pie?'':`<c:catAx><c:axId val="5001"/><c:scaling><c:orientation val="${hb?'maxMin':'minMax'}"/></c:scaling><c:delete val="0"/><c:axPos val="${hb?'l':'b'}"/><c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln w="9525"><a:solidFill><a:srgbClr val="BFBFBF"/></a:solidFill></a:ln></c:spPr>${txt(800,0)}<c:crossAx val="5002"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/><c:noMultiLvlLbl val="0"/></c:catAx><c:valAx><c:axId val="5002"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="${hb?'b':'l'}"/><c:majorGridlines><c:spPr><a:ln w="6350"><a:solidFill><a:srgbClr val="EDEDED"/></a:solidFill></a:ln></c:spPr></c:majorGridlines><c:numFmt formatCode="#,##0" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln><a:noFill/></a:ln></c:spPr>${txt(800,0)}<c:crossAx val="5001"/><c:crosses val="${hb?'max':'autoZero'}"/><c:crossBetween val="between"/></c:valAx>`;
 const leg=ch.ser.length>1||pie?`<c:legend><c:legendPos val="${pie?'r':'b'}"/><c:overlay val="0"/>${txt(800,0)}</c:legend>`:'';
 return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><c:roundedCorners val="0"/><c:chart><c:title><c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="1200" b="1"><a:solidFill><a:srgbClr val="C55A11"/></a:solidFill><a:latin typeface="Arial"/></a:defRPr></a:pPr><a:r><a:rPr lang="en-US" sz="1200" b="1"><a:solidFill><a:srgbClr val="C55A11"/></a:solidFill><a:latin typeface="Arial"/></a:rPr><a:t>${xcEsc(ch.title)}</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/><c:plotArea><c:layout/>${plot}${axes}</c:plotArea>${leg}<c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart><c:spPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:ln w="9525"><a:solidFill><a:srgbClr val="F4B183"/></a:solidFill></a:ln></c:spPr></c:chartSpace>`}
/* charts:[{sheetIdx, sheetName, list:[{...ch, at:{c1,r1,c2,r2}}]}] ; data: Uint8Array of xlsx -> Uint8Array */
function xcInject(X,data,charts){const CFB=X.CFB;const z=CFB.read(data,{type:'array'});
 const fe=p=>{const i=z.FullPaths.findIndex(x=>x===z.FullPaths[0]+p);return i>=0?z.FileIndex[i]:null};const get=p=>{const e=fe(p);return e?new TextDecoder().decode(e.content):null};
 const put=(p,s)=>{const b=new TextEncoder().encode(s);const e=fe(p);if(e){e.content=b;e.size=b.length}else CFB.utils.cfb_add(z,'/'+p,b)};
 let ct=get('[Content_Types].xml');let nC=0,nD=0;
 const wbx=get('xl/workbook.xml'),wrel=get('xl/_rels/workbook.xml.rels');
 for(const g of charts){if(!g.list.length)continue;
  /* tìm file sheet theo tên */
  const m=new RegExp(`<sheet [^>]*name="${xcEsc(g.sheetName).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}"[^>]*r:id="([^"]+)"`).exec(wbx)||new RegExp(`<sheet [^>]*r:id="([^"]+)"[^>]*name="${xcEsc(g.sheetName).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}"`).exec(wbx);if(!m)continue;
  const rm=new RegExp(`<Relationship [^>]*Id="${m[1]}"[^>]*Target="([^"]+)"`).exec(wrel)||new RegExp(`<Relationship [^>]*Target="([^"]+)"[^>]*Id="${m[1]}"`).exec(wrel);if(!rm)continue;
  const sp='xl/'+rm[1].replace(/^\/?xl\//,'').replace(/^\.\//,''),sf=sp.split('/').pop();
  const d=++nD;let anc='',drel='';
  g.list.forEach((ch,i)=>{const n=++nC;put(`xl/charts/chart${n}.xml`,xcChartXml(ch,g.sheetName));ct=ct.replace('</Types>',`<Override PartName="/xl/charts/chart${n}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/></Types>`);
   drel+=`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart" Target="../charts/chart${n}.xml"/>`;
   const a=ch.at;anc+=`<xdr:twoCellAnchor editAs="oneCell"><xdr:from><xdr:col>${a.c1}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${a.r1}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>${a.c2}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${a.r2}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="${i+2}" name="Chart ${i+1}"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" r:id="rId${i+1}"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor>`});
  put(`xl/drawings/drawing${d}.xml`,`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">${anc}</xdr:wsDr>`);
  put(`xl/drawings/_rels/drawing${d}.xml.rels`,`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${drel}</Relationships>`);
  ct=ct.replace('</Types>',`<Override PartName="/xl/drawings/drawing${d}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/></Types>`);
  const rp=sp.replace(sf,'_rels/'+sf+'.rels');let rr=get(rp)||`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>`;
  rr=rr.replace('</Relationships>',`<Relationship Id="rIdXc${d}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${d}.xml"/></Relationships>`);put(rp,rr);
  let sx=get(sp);if(!/xmlns:r=/.test(sx.slice(0,600)))sx=sx.replace('<worksheet ','<worksheet xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ');
  const tag=`<drawing r:id="rIdXc${d}"/>`,mm=/<(legacyDrawing|legacyDrawingHF|picture|oleObjects|controls|webPublishItems|tableParts|extLst)[ >\/]/.exec(sx);
  sx=mm?sx.slice(0,mm.index)+tag+sx.slice(mm.index):sx.replace('</worksheet>',tag+'</worksheet>');put(sp,sx)}
 put('[Content_Types].xml',ct);return CFB.write(z,{fileType:'zip',type:'array',compression:true})}

/* ===== Excel: màu cam, sheet Tổng quan có biểu đồ, theo ngôn ngữ đang chọn ===== */
const XO={or:'F26F21',dk:'C55A11',lt:'FDE9D9',zb:'FFF6F0',tt:'FBD5B5',bd:'F4B183',tx:'404040'};
const XOB={style:'thin',color:{rgb:XO.bd}},XOBD={top:XOB,bottom:XOB,left:XOB,right:XOB};
const xT=s=>typeof s==='string'?trS(s):s;
/* tự tìm bảng tổng hợp trong file để vẽ biểu đồ */
function xovAuto(wb){const out=[];const totRe=/^(tổng|cộng|toàn mạng|total|tout rezo|whole network|tòtal)/i,skipH=/^(stt|no|%|mã|ma |code|tỷ lệ|ty le|ngày|date|dat)/i;
 for(const n of wb.SheetNames){const ws=wb.Sheets[n];if(!ws['!ref'])continue;const A=XLSX.utils.sheet_to_json(ws,{header:1,defval:''});if(A.length<3)continue;
  let h=-1;for(let i=0;i<Math.min(8,A.length);i++){if(A[i].filter(v=>v!==''&&v!=null).length>=2){h=i;break}}if(h<0)continue;
  const H=A[h],D=A.slice(h+1).filter(r=>r.some(v=>v!==''&&v!=null)&&!totRe.test(String(r[0]||''))&&!totRe.test(String(r[1]||'')));if(D.length<2||D.length>60)continue;
  const cc=H.findIndex((_,j)=>D.filter(r=>typeof r[j]==='string'&&r[j].trim()).length>=D.length*.8);if(cc<0)continue;
  const nums=H.map((x,j)=>j).filter(j=>j!==cc&&H[j]!==''&&!skipH.test(String(H[j]).trim())&&D.filter(r=>typeof r[j]==='number').length>=D.length*.7&&D.some(r=>r[j]));if(!nums.length)continue;
  const mx=j=>Math.max(...D.map(r=>Math.abs(+r[j]||0)));const m0=mx(nums[0]);const ns=nums.filter(j=>{const m=mx(j);return m>0&&m>=m0/8&&m<=m0*8}).slice(0,3);
  const dt=D.filter(r=>/^\d{1,2}\/\d{1,2}\/\d{4}$|^\d{4}-\d{2}(-\d{2})?$/.test(String(r[cc]).trim())).length>=D.length*.8;
  out.push({sheet:n,h,cc,nums:ns.length?ns:[nums[0]],H,D,dt,score:(D.length<=12?0:1)+(dt?0:0)})}
 return out.sort((a,b)=>a.score-b.score).slice(0,3)}
/* ov: {title, sub, kpis:[[nhãn,giá trị,ghi chú]], charts:[{type,title,cats,ser:[{name,vals}]}]} */
function xovBuild(wb,ov,fname){ov=ov?{...ov}:{};
 const old=wb.SheetNames.find(n=>/^(tong quan|tổng quan|overview|apèsi)$/i.test(n.trim()));
 if(old){const A=XLSX.utils.sheet_to_json(wb.Sheets[old],{header:1,defval:''});if(!ov.title&&A[0]&&A[0][0])ov.title=String(A[0][0]);if(!ov.kpis){ov.kpis=[];for(const r of A.slice(1))for(let j=0;j+1<r.length;j+=2)if(typeof r[j]==='string'&&r[j]&&(typeof r[j+1]==='number'||(typeof r[j+1]==='string'&&r[j+1]&&r[j+1].length<40)))ov.kpis.push([r[j],r[j+1]])}
  delete wb.Sheets[old];wb.SheetNames.splice(wb.SheetNames.indexOf(old),1)}const L=[],sty={},merges=[];let r=0;const set=(rr,c,v,s)=>{(L[rr]=L[rr]||[])[c]=v;if(s)sty[rr+','+c]=s};
 const title=xT(ov.title||String(fname||'').replace(/\.xlsx$/,'').replace(/_/g,' '));
 set(0,0,title.toUpperCase(),{font:{bold:true,sz:16,color:{rgb:XO.dk}}});
 set(1,0,[xT('Ngày xuất')+': '+new Date().toLocaleString(S.lang==='vi'?'vi-VN':'en-GB'),xT(ov.sub||''),'NATCOM S.A. – '+xT('Phòng Quản lý tài sản')].filter(Boolean).join(' · '),{font:{italic:true,sz:9,color:{rgb:'7F7F7F'}}});
 r=3;const K=(ov.kpis||[]).filter(k=>k&&k[1]!==''&&k[1]!=null).slice(0,12);
 /* ô KPI: 4 ô mỗi hàng, mỗi ô 2 cột */
 for(let i=0;i<K.length;i++){const rr=r+Math.floor(i/4)*3,cc=1+(i%4)*3;const[l,v,nt]=K[i];
  set(rr,cc,xT(l),{font:{bold:true,sz:9,color:{rgb:'FFFFFF'}},fill:{patternType:'solid',fgColor:{rgb:XO.or}},alignment:{horizontal:'left',vertical:'center',wrapText:true},border:XOBD});set(rr,cc+1,'',{fill:{patternType:'solid',fgColor:{rgb:XO.or}},border:XOBD});merges.push([rr,cc,rr,cc+1]);
  set(rr+1,cc,v,{font:{bold:true,sz:16,color:{rgb:XO.dk}},fill:{patternType:'solid',fgColor:{rgb:XO.lt}},alignment:{horizontal:'center',vertical:'center'},border:XOBD,numFmt:typeof v==='number'&&!Number.isInteger(v)?'#,##0.00':'#,##0'});set(rr+1,cc+1,'',{fill:{patternType:'solid',fgColor:{rgb:XO.lt}},border:XOBD});merges.push([rr+1,cc,rr+1,cc+1]);
  if(nt){set(rr+2,cc,xT(nt),{font:{sz:8,italic:true,color:{rgb:'7F7F7F'}},alignment:{wrapText:true,vertical:'top'}});merges.push([rr+2,cc,rr+2,cc+1])}}
 r+=K.length?Math.ceil(K.length/4)*3+1:0;
 /* danh mục các sheet */
 const shs=wb.SheetNames.map(n=>{const ws=wb.Sheets[n],R0=ws['!ref']?XLSX.utils.decode_range(ws['!ref']):null;return[n,R0?R0.e.r:0]});
 let charts=ov.charts;if(!charts){charts=[];for(const a of xovAuto(wb)){let D=a.D,top=false;if(a.dt){const k=x=>{const m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(x).trim());return m?m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0'):String(x)};D=[...D].sort((x,y)=>k(x[a.cc]).localeCompare(k(y[a.cc]))).slice(-31)}else if(D.length>15){top=true;D=[...D].sort((x,y)=>(+y[a.nums[0]]||0)-(+x[a.nums[0]]||0)).slice(0,15)}
   charts.push({type:a.dt?'line':D.length>8?'bar':'col',lbl:a.dt?false:undefined,title:a.sheet+(top?' – top 15':''),catName:String(a.H[a.cc]),cats:D.map(x=>String(x[a.cc])),ser:a.nums.map(j=>({name:String(a.H[j]),vals:D.map(x=>+x[j]||0)}))})}}
 const CH=[];charts=charts.filter(c=>c&&c.cats&&c.cats.length&&c.ser.some(s=>s.vals.some(v=>v)));
 for(const c of charts){const n=c.cats.length,hgt=Math.max(16,c.type==='bar'||c.type==='stackbar'?Math.min(30,n+6):16);
  set(r,0,xT(c.title),{font:{bold:true,sz:11,color:{rgb:XO.dk}}});const hr=r+1;
  set(hr,0,xT(c.catName||'Mục'),{font:{bold:true,color:{rgb:'FFFFFF'},sz:9},fill:{patternType:'solid',fgColor:{rgb:XO.or}},border:XOBD,alignment:{horizontal:'center'}});
  c.ser.forEach((s,j)=>set(hr,1+j,xT(s.name),{font:{bold:true,color:{rgb:'FFFFFF'},sz:9},fill:{patternType:'solid',fgColor:{rgb:XO.or}},border:XOBD,alignment:{horizontal:'center',wrapText:true}}));
  c.cats.forEach((ct,i)=>{const zb=i%2?{patternType:'solid',fgColor:{rgb:XO.zb}}:undefined;set(hr+1+i,0,xT(ct),{font:{sz:9},fill:zb,border:XOBD});c.ser.forEach((s,j)=>set(hr+1+i,1+j,s.vals[i],{font:{sz:9},fill:zb,border:XOBD,numFmt:Number.isInteger(s.vals[i])?'#,##0':'#,##0.0'}))});
  const nc=Math.max(4,c.ser.length+1);CH.push({type:c.type,title:xT(c.title),hr,cat:{c:0,r1:hr+1,r2:hr+n},cats:c.cats.map(xT),ser:c.ser.map((s,j)=>({name:xT(s.name),c:1+j,vals:s.vals,color:s.color,pc:s.pc})),lbl:c.lbl,at:{c1:nc+1,r1:r,c2:nc+11,r2:r+hgt}});
  r+=Math.max(hgt,n+3)+2}
 set(r,0,xT('Các sheet trong file'),{font:{bold:true,sz:11,color:{rgb:XO.dk}}});r++;
 set(r,0,xT('Sheet'),{font:{bold:true,color:{rgb:'FFFFFF'},sz:9},fill:{patternType:'solid',fgColor:{rgb:XO.or}},border:XOBD});set(r,1,xT('Số dòng'),{font:{bold:true,color:{rgb:'FFFFFF'},sz:9},fill:{patternType:'solid',fgColor:{rgb:XO.or}},border:XOBD});r++;
 for(const[n,k]of shs){set(r,0,n,{font:{sz:9,color:{rgb:'0563C1'},underline:true},border:XOBD});sty[r+',0'].link="#'"+n.replace(/'/g,"''")+"'!A1";set(r,1,k,{font:{sz:9},border:XOBD,numFmt:'#,##0'});r++}
 for(let i=0;i<L.length;i++)L[i]=L[i]||[];
 const ws=XLSX.utils.aoa_to_sheet(L);for(const k in sty){const[rr,cc]=k.split(',').map(Number),ref=XLSX.utils.encode_cell({r:rr,c:cc});let x=ws[ref];if(!x)x=ws[ref]={t:'s',v:''};const st=sty[k];if(st.numFmt){x.z=st.numFmt}if(st.link){x.l={Target:st.link}}const{numFmt,link,...s2}=st;x.s=s2}
 ws['!merges']=merges.map(([a,b,c,d])=>({s:{r:a,c:b},e:{r:c,c:d}}));
 const w0=Math.min(46,Math.max(16,...charts.flatMap(c=>c.cats.map(x=>String(xT(x)).length+2)),...shs.map(x=>x[0].length+2)));ws['!cols']=[{wch:w0},...Array.from({length:14},()=>({wch:12}))];
 ws['!rows']=[{hpt:26}];for(let i=0;i<K.length;i++){const rr=3+Math.floor(i/4)*3;ws['!rows'][rr]={hpt:28};ws['!rows'][rr+1]={hpt:30}}
 ws['!ov']=1;const nm=String(xT('Tổng quan')).slice(0,31);wb.SheetNames.unshift(nm);wb.Sheets[nm]=ws;return{sheetName:nm,list:CH}}

/* ov: false = không tạo Tổng quan; object = tổng quan tự viết; bỏ trống = tự tìm bảng để vẽ */
async function xWrite(wb,name,ov){let G=null;if(TRX){name=String(name)}
 try{if(ov!==false)G=xEn(()=>xovBuild(wb,ov,name))}catch(e){console.error(e);G=null}
 try{for(const n of wb.SheetNames)if(!wb.Sheets[n]['!ov'])xStyle(wb.Sheets[n])}catch(e){console.error(e)}
 const L=await xLib();if(!G||!G.list.length||!L.CFB){L.writeFile(wb,name);return}
 try{const d=L.write(wb,{type:'array',bookType:'xlsx'});const out=xcInject(L,new Uint8Array(d),[G]);const bl=new Blob([out],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}catch(e){console.error(e);L.writeFile(wb,name)}}
const xv=v=>Math.round(v/rt()*100)/100;
async function xlsAll(){ld('Đang tạo file Excel…');try{const wb=XLSX.utils.book_new(),r=await prep(),u=uName();
 if(r){const rows=r.rows.filter(o=>inBr(o.b));const ex=rows.filter(exTT);const s=k=>ex.reduce((a,o)=>a+o[k],0);
  addSheet(wb,'Tong quan',[['BÁO CÁO TĂNG GIẢM TÀI SẢN TRẠM – NATCOM'],['Kỳ trước',vnd(r.A),'Kỳ này',vnd(r.B)],['Chi nhánh',S.br||'Tất cả','Đơn vị',u,'Tỷ giá',S.cfg.rate],[],['Chỉ tiêu','Giá trị'],['Tài sản tại trạm kỳ trước',xv(s('pv'))],['Tài sản tại trạm kỳ này',xv(s('cv'))],['Tăng giảm',xv(s('cv')-s('pv'))],['Xuất ra trạm trong kỳ',xv(s('ev'))],['Thu hồi trong kỳ',xv(s('wv'))],['Chênh lệch chưa giải thích',xv(s('cv')-s('pv')-s('ev')+s('wv'))],['Đối soát phiếu',r.full?'Đủ phiếu':'Chưa đủ phiếu (xuất '+Math.round(r.cx.p*100)+'%, thu hồi '+Math.round(r.cw.p*100)+'%)'],['Trạm mới',ex.filter(o=>o.st==='Trạm mới').length],['Trạm hết tài sản',ex.filter(o=>o.st==='Hết tài sản').length]],[34,18,12,12,8,8]);
  addSheet(wb,'Canh bao',[['Trạm tăng ≥ '+S.cfg.thr+' USD'],['Trạm','Chi nhánh','Kỳ trước','Kỳ này','Tăng ('+u+')','%']].concat(r.alerts.filter(o=>inBr(o.b)).map(o=>[o.s,o.b,xv(o.pv),xv(o.cv),xv(o.dv),pct(o.cv,o.pv)==null?'':Math.round(pct(o.cv,o.pv)*10)/10])),[16,10,14,14,14,8]);
  addSheet(wb,'Chi nhanh',[['Chi nhánh','Số trạm','Kỳ trước','Kỳ này','Tăng giảm','%','Xuất','Thu hồi','Chênh lệch','Trạm mới','Hết TS','Lệch phiếu']].concat(r.br.filter(b=>inBr(b.b)).sort((a,b)=>brOrder(a.b)-brOrder(b.b)).map(b=>[b.b,b.n,xv(b.pv),xv(b.cv),xv(b.cv-b.pv),pct(b.cv,b.pv)==null?'':Math.round(pct(b.cv,b.pv)*10)/10,xv(b.ev),xv(b.wv),xv(b.cv-b.pv-b.ev+b.wv),b.nw,b.gone,r.full?b.lech:''])),[12,9,14,14,14,8,14,14,14,9,9,10]);
  addSheet(wb,'Tram',[['Trạm','Chi nhánh','Kỳ trước','Kỳ này','Tăng giảm','%','Xuất','Thu hồi','Chênh lệch phiếu','Trạng thái','Mã trong file']].concat(rows.sort((a,b)=>b.dv-a.dv).map(o=>[o.s,o.b,xv(o.pv),xv(o.cv),xv(o.dv),pct(o.cv,o.pv)==null?'':Math.round(pct(o.cv,o.pv)*10)/10,xv(o.ev),xv(o.wv),o.gv==null?'':xv(o.gv),o.st,[...o.raws].join(' ')])),[18,10,14,14,14,8,14,14,14,12,30])}
 if(D.idx.cov.x.length){const mn=WHF.a||D.idx.cov.x[0][0],mx=WHF.b||D.idx.cov.x.slice(-1)[0][1];const g=whAgg(await movIn('x',addDay(mn,-1),mx),'m');addSheet(wb,'Bao cao kho',[['Kho xuất ra trạm '+vnd(mn)+' → '+vnd(mx)],['Kho','Chi nhánh','Số trạm',...g.ps,'Tổng']].concat(g.ws.map(w=>[w.w,w.b==='CTY'?'Kho công ty':w.b,w.n.size,...g.ps.map(p=>xv(w.p[p]||0)),xv(w.v)])),[44,12,9])}
 if(D.idx.cov.x.length||D.idx.cov.w.length){const last=[...D.idx.cov.x,...D.idx.cov.w].map(c=>c[1]).sort().slice(-1)[0];const a=DYF.a||last.slice(0,8)+'01',b=DYF.b||last;const X=await movIn('x',addDay(a,-1),b),W=await movIn('w',addDay(a,-1),b);const m=new Map();for(const l of X){const z=res(l[1],l[7])||{b:'?'};if(!inBr(z.b))continue;const o=m.get(l[0])||[0,0];o[0]+=l[4];m.set(l[0],o)}for(const l of W){const z=res(l[1],l[7])||{b:'?'};if(!inBr(z.b))continue;const o=m.get(l[0])||[0,0];o[1]+=l[4];m.set(l[0],o)}
  addSheet(wb,'Theo ngay',[['Ngày','Xuất ra trạm','Thu hồi','Ròng']].concat([...m].sort().map(([d,[x,w]])=>[vnd(d),xv(x),xv(w),xv(x-w)])),[12,16,16,16])}
 const sb=await loadSnap(S.B);if(sb){const M=empAgg(sb,true);addSheet(wb,'Nhan vien',[['Nhân viên','Số trạm','Giá trị']].concat([...M.values()].sort((a,b)=>b.v-a.v).map(o=>[o.g,o.s.size,xv(o.v)])),[34,10,16])}
 addSheet(wb,'Quyet dinh',[['Số quyết định','Phòng','Xuất ra trạm','Số trạm xuất','Thu hồi','Số trạm thu','Từ ngày','Đến ngày','Có kế hoạch']].concat(Object.entries(D.idx.dcs).sort((a,b)=>b[1].xv-a[1].xv).map(([k,m])=>[k,m.dept,xv(m.xv),m.xn,xv(m.wv),m.wn,vnd(m.d0),vnd(m.d1),D.idx.plans.includes(k)?'Có':''])),[16,16,14,10,14,10,11,11,10]);
 const un=await unassigned();addSheet(wb,'Ma chua gan',[['Mã trong file','Trạm đoán','CN gợi ý','Giá trị','Xuất hiện ở']].concat(un.map(x=>[x.raw,x.s,x.b,xv(x.v),[...x.src].join(', ')])),[22,16,10,14,40]);
 xWrite(wb,'TaiSanTram_'+(S.B||'')+'_'+u+'.xlsx')}catch(e){console.error(e);toast('Lỗi xuất Excel: '+e.message,5000)}finally{ld('')}}
function xlsStation(o,its,mv,MG,r){const wb=XLSX.utils.book_new(),u=uName(),nm=c=>(D.names[c]||['',''])[0],un=c=>(D.names[c]||['',''])[1];
 addSheet(wb,'Thong tin',[['TÀI SẢN TRẠM '+o.s],['Chi nhánh',o.b],['Người quản lý',MG.map(([g,v])=>g+' ('+Math.round(v/rt())+' '+u+')').join('; ')],['Kỳ trước',vnd(r.A)],['Kỳ này',vnd(r.B)],['Giá trị kỳ trước ('+u+')',xv(o.pv)],['Giá trị kỳ này ('+u+')',xv(o.cv)],['Tăng giảm ('+u+')',xv(o.dv)],['Mã trong file',[...o.raws].join(' ')]],[26,60]);
 addSheet(wb,'Tai san',[['Mã hàng','Tên hàng','Đơn vị','SL trước','SL nay','Tăng giảm SL','Giá trị kỳ trước ('+u+')','Giá trị nay ('+u+')','SL xuất','SL thu hồi']].concat(its.map(x=>[x.c,nm(x.c),un(x.c),x.pq,x.cq,x.cq-x.pq,xv(x.pv),xv(x.cv),x.eq,x.wq])),[10,46,8,10,10,12,16,16,10,10]);
 if(mv.length)addSheet(wb,'Phieu',[['Ngày','Loại','Mã hàng','Tên hàng','SL','Giá trị ('+u+')','Kho','DC']].concat(mv.map(([t,l])=>[vnd(l[0]),t,l[2],nm(l[2]),l[3],xv(l[4]),l[5],l[6]])),[11,9,10,40,8,12,40,16]);
 xWrite(wb,'Tram_'+o.s.replace(/[^\w\-]+/g,'_')+'_'+(r.B||'')+'.xlsx')}
function xlsEmp(g,o,rows,st){const wb=XLSX.utils.book_new(),u=uName(),nm=c=>(D.names[c]||['',''])[0];
 addSheet(wb,'Tram',[['NHÂN VIÊN '+g+' – kỳ '+vnd(S.B)],['Trạm','CN','Số mã hàng','Số lượng thiết bị, vật tư','Giá trị nhân viên giữ ('+u+')','Tổng tài sản trạm ('+u+')','Kỳ trước ('+u+')','Tăng giảm ('+u+')']].concat(rows.sort((a,b)=>b.v-a.v).map(x=>[x.s,x.b,x.n,x.q,xv(x.v),xv(x.tv),xv(x.pv),xv(x.v-x.pv)])),[14,8,10,14,16,16,14,14]);
 const det=[['Trạm','CN','Mã hàng','Tên hàng','Số lượng','Giá trị ('+u+')']];for(const x of rows){const s=st.get(x.s);if(!s)continue;for(const it of s.it.values())if(it.cq>0)det.push([x.s,x.b,it.c,nm(it.c),it.cq,xv(it.cv)])}
 addSheet(wb,'Vat tu tung tram',det,[14,8,10,46,10,14]);xWrite(wb,'NhanVien_'+g.replace(/[^\w\-]+/g,'_')+'_'+(S.B||'')+'.xlsx')}
function xlsDC(dc,plan,X,W,PC){const wb=XLSX.utils.book_new(),u=uName();
 for(const[t,L]of[['x',X],['w',W]]){if(!L.length)continue;const vb=t==='x'?'Xuất':'Thu hồi';const R=L.map(l=>{const z=res(l[1],l[7])||{s:l[1],b:l[7]||'?'};return{l,s:z.s,b:z.b}}).sort((a,b)=>a.s<b.s?-1:a.s>b.s?1:a.l[0]<b.l[0]?-1:a.l[2]<b.l[2]?-1:1);
  const pv=new Map();for(const r of R){const k=r.s+'|'+r.l[2];const o=pv.get(k)||{s:r.s,b:r.b,raw:new Set(),c:r.l[2],q:0,v:0,d:new Set()};o.raw.add(r.l[1]);o.q+=r.l[3];o.v+=r.l[4];o.d.add(vnd(r.l[0]));pv.set(k,o)}
  {const A=[['Mã hàng','Tên hàng','ĐVT','Số lượng','Giá trị ('+u+')','Mã trạm']].concat(R.map(r=>[r.l[2],nmL(r.l[2]).split('|')[0].trim(),(D.names[r.l[2]]||[])[1]||'',r.l[3],xv(r.l[4]),r.s]));const g=new Map();for(const r of R){const k=r.l[2];const o=g.get(k)||new Set();o.add(r.s);g.set(k,o)}
   const S2=sumAoa(A,[0,1,2],[3,4],'Số dòng phiếu');S2[0].push('Số trạm');S2.slice(1,-1).forEach(r=>r.push(g.get(r[0]).size));S2[S2.length-1].push(new Set(R.map(r=>r.s)).size);addSheet(wb,vb+' - tong hop ma hang',S2,[10,50,9,12,12,14,10]);
   const B2=sumAoa([['Chi nhánh','Mã trạm']].concat(R.map(r=>[r.b,r.s])),[0],[],'Số dòng phiếu');B2[0].push('Số trạm');B2.slice(1,-1).forEach(r=>r.push(new Set(R.filter(x=>x.b===r[0]).map(x=>x.s)).size));B2[B2.length-1].push(new Set(R.map(r=>r.s)).size);addSheet(wb,vb+' - tong hop chi nhanh',B2,[12,14,10])}
  addSheet(wb,vb+' - tram x ma hang',[['Mã trạm','Mã tủ/trạm trong phiếu','Chi nhánh','Mã hàng','Tên hàng','ĐVT','Tổng số lượng','Ngày '+vb.toLowerCase(),'Giá trị ('+u+')']].concat([...pv.values()].map(o=>[o.s,[...o.raw].join(', '),o.b,o.c,nmL(o.c).split('|')[0].trim(),(D.names[o.c]||[])[1]||'',Math.round(o.q*1000)/1000,[...o.d].join(', '),xv(o.v)])),[11,18,9,10,50,9,12,24,14]);
  addSheet(wb,vb+' - chi tiet phieu',[['Ngày','Mã trạm','Mã tủ/trạm trong phiếu','Chi nhánh','Mã hàng','Tên hàng','ĐVT','Số lượng','Kho','Số quyết định','Giá trị ('+u+')']].concat(R.map(r=>[vnd(r.l[0]),r.s,r.l[1],r.b,r.l[2],nmL(r.l[2]).split('|')[0].trim(),(D.names[r.l[2]]||[])[1]||'',r.l[3],r.l[5],r.l[6],xv(r.l[4])])),[11,11,18,9,10,50,9,10,28,24,14])}
 for(const[t,L]of[['x',X],['w',W]]){const vb=t==='x'?'Xuất':'Thu hồi';if(plan&&PC&&plan.items.some(i=>i.dir===t)){const p=t==='x'?PC.PX:PC.PW;
   addSheet(wb,vb+' - tong hop',[['Quyết định',dc,'% '+vb.toLowerCase(),p.total==null?'':Math.round(p.total*10)/10],[],['Mặt hàng','Mã','Kế hoạch','Tính vào %','Thực tế','Thừa','%','Ghi chú']].concat(p.items.map(it=>[it.n,it.codes.join(', '),it.pq,it.cap,it.act,it.over,it.pct==null?'':Math.round(it.pct*10)/10,it.ex?'Không tính %':''])).concat([[],['Chi nhánh','Số trạm','%']]).concat(p.brs.map(b=>[b.b,b.n,b.pct==null?'':Math.round(b.pct*10)/10])),[40,22,10,10,10,8,8,14]);
   addSheet(wb,vb+' - tram',[['Trạm','Mã tủ','CN','%','Trạng thái',...p.items.flatMap(it=>[(it.n||it.codes[0])+' KH',(it.n||it.codes[0])+' TT'])]].concat(p.sites.map(s=>[s.s,s.cab,s.b,s.pct==null?'':Math.round(s.pct*10)/10,s.st,...p.items.flatMap(it=>[s.q[it.i],s.a[it.i]])])));
   if(p.outside.length)addSheet(wb,vb+' - ngoai KH',[['Trạm','CN','Giá trị ('+u+')']].concat(p.outside.map(o=>[o.s,o.b,xv(o.v)])))}
  }
 if(!wb.SheetNames.length){toast('Quyết định này chưa có dữ liệu');return}xWrite(wb,'QuyetDinh_'+dc.replace(/[\/\\]/g,'-')+'.xlsx')}
/* ===== KHUNG ===== */
const TABS=[['Tổng quan',[['dash','Tổng quan','So sánh tài sản trạm giữa hai kỳ chốt',vDash],['trend','Xu hướng','Tài sản tại trạm qua các kỳ',vTrend],['ser','Tìm kiếm tài sản','Tìm theo serial hoặc mã hàng để biết đang ở trạm nào, số lượng bao nhiêu (chỉ admin)',vSer]]],
 ['Phân tích',[['br','Chi nhánh','Tăng giảm theo chi nhánh',vBr],['st','Trạm','Tăng giảm, đối soát từng trạm',vSt],['wh','Báo cáo kho','Kho nào xuất ra trạm bao nhiêu',vWh],['day','Theo ngày','Xuất và thu hồi từng ngày',vDay],['emp','Nhân viên','Nhân viên giữ nhiều trạm, nhiều tiền',vEmp]]],
 ['Kiểm soát',[['dc','Quyết định (DC)','Tiến độ xuất, thu hồi theo quyết định',vDc],['plan','Kế hoạch cấp mới','Đối chiếu mã trạm, mã hàng, số lượng xuất với kế hoạch',vPlanX],['plw','Kế hoạch thu hồi','Đối chiếu mã trạm, mã hàng, số lượng thu hồi (remove, recall) với kế hoạch',vPlanW],['p3','Kế hoạch Phase 3','Điều hành Phase 3: thu hồi Phase 2 dùng lại, Dumez cấp mới, cấp bổ sung, thu về, điều chuyển',vP3],['norm','Thừa tài sản','So với định mức vật tư',vNorm],['gk','Giao khoán','Người đứng tên tài sản so với giao khoán',vGk],['kk','Kiểm kê trạm','Phân tích kết quả kiểm kê trạm từ tool kiểm kê',vKk],['kkbc','Báo cáo kiểm kê','Báo cáo tổng và thông báo từng chi nhánh về kết quả kiểm kê trạm (chỉ admin)',vKkBc],['bc','Báo cáo điều hành','Phân tích nguyên nhân, tờ trình Tổng Giám đốc, file gửi chi nhánh (chỉ admin)',vBc],['on','Đối chiếu serial truyền dẫn','Serial thiết bị truyền dẫn online (ZTE, Juniper) so với serial kiểm kê tại các trạm đã kiểm kê xong (chỉ admin)',vOn],['un','Mã chưa gán','Mã trạm chưa có trong danh sách trạm',vUn]]],
 ['Dữ liệu',[['imp','Nạp dữ liệu','Nạp file, kiểm tra, cài đặt',vImp]]]];
const TMAP=new Map(TABS.flatMap(([,l])=>l.map(t=>[t[0],t])));
const ADMT=new Set(['bc','ser','kkbc','on','imp']);
function menu(){$('#menu').innerHTML=TABS.map(([g,l])=>[g,l.filter(t=>!ADMT.has(t[0])||S.admin)]).filter(([g,l])=>l.length).map(([g,l])=>`<h6>${g}</h6>`+l.map(([k,n])=>`<a href="#${k}" data-tab="${k}" class="${S.tab===k?'on':''}">${n}${k==='plan'&&D.idx.plans.length?`<span class="bd">${D.idx.plans.length}</span>`:''}</a>`).join('')).join('');
 $$('#menu a').forEach(a=>a.onclick=e=>{e.preventDefault();show(a.dataset.tab)})}
async function show(k){if(LOCKED)return;if(!TMAP.has(k)||(ADMT.has(k)&&!S.admin))k='dash';S.tab=k;document.body.dataset.tab=k;try{history.replaceState(null,'','#'+k)}catch(e){}const t=TMAP.get(k);
 $$('.pg').forEach(p=>p.classList.toggle('on',p.id==='p-'+k));$$('#menu a').forEach(a=>a.classList.toggle('on',a.dataset.tab===k));
 $('#pt').innerHTML=esc(t[1])+`<small>${esc(t[2])}${S.B?` · ${S.A?vnd(S.A)+' → ':''}${vnd(S.B)}`:''} · ${uName()}${S.unit==='USD'?' (tỷ giá '+nf2.format(S.cfg.rate)+')':''}</small>`;
 $('#gfl').classList.toggle('hide',k==='imp');
 try{await t[3]()}catch(e){console.error(e);$('#p-'+k).innerHTML=`<div class="al err"><b class="t">Lỗi hiển thị</b>${esc(e.message||e)}</div>`}finally{ld('');if(LOCKED)$('#p-'+k).innerHTML=''}}
function pickPeriods(){const ss=D.idx.snaps.map(s=>s.d);if(!ss.includes(S.B))S.B=ss[ss.length-1]||'';if(S.A&&!ss.includes(S.A))S.A='';if(!S.A||S.A>=S.B){const i=ss.indexOf(S.B);S.A=i>0?ss[i-1]:''}}
/* ngày số liệu: đỏ khi quá 35 ngày (kỳ chốt theo tháng) */
function freshUpd(){const e=$('#fresh');const l=D.idx.snaps.length?D.idx.snaps[D.idx.snaps.length-1].d:'';if(!l){e.textContent='';return}const n=Math.floor((Date.now()-new Date(l+'T00:00'))/864e5);e.className='fresh'+(n>35?' old':'');e.textContent=trS('Số liệu')+' '+vnd(l)}
function refreshSel(){freshUpd();const ss=[...D.idx.snaps].reverse();$('#fB').innerHTML=ss.map(s=>`<option value="${s.d}" ${s.d===S.B?'selected':''}>${vnd(s.d)}</option>`).join('')||'<option value="">chưa có</option>';
 $('#fA').innerHTML='<option value="">(không so sánh)</option>'+ss.filter(s=>s.d<S.B).map(s=>`<option value="${s.d}" ${s.d===S.A?'selected':''}>${vnd(s.d)}</option>`).join('');
 $('#fBr').innerHTML='<option value="">Tất cả chi nhánh</option>'+BRS.map(b=>`<option ${b===S.br?'selected':''}>${b}</option>`).join('');
 $$('#unit button').forEach(b=>b.classList.toggle('on',b.dataset.u===S.unit));menu()}
async function reloadAll(){KKX.bkk=null;KKX.base=null;if(LOCKED)return;D.snaps={};D.mov={};D.plans={};KHM=null;CMP.key='';const[c,ix,ms,gk,nm,no,gm]=await Promise.all(['cfg','idx','master','giaokhoan','names','norm','gkmap'].map(k=>ST.get(k)));if(c)S.cfg={...CFG0,...c};buildEQ();D.idx=Object.assign(IDX0(),ix||{});D.master=ms;D.gk=gk;GKROWS=D.gk?D.gk.rows:null;buildR(D.master);D.names=nm||{};D.norm=no;D.gkmap=gm||{};GKC.k='';pickPeriods();
 if(S.B)await Promise.all([loadSnap(S.A),loadSnap(S.B)].concat(S.A?['x','w'].flatMap(t=>D.idx.months[t].filter(m=>m>=S.A.slice(0,7)&&m<=S.B.slice(0,7)).map(m=>loadMov(t,m))):[]));refreshSel();svUpd();await show(S.tab)}
/* tìm kiếm chung */
function gSearch(q){q=noAcc(q.trim());if(q.length<2)return[];const o=[];
 for(const s of R.site.keys()){if(s.includes(q))o.push({k:'st:'+s,h:`<span><b>${esc(s)}</b></span><small>Trạm · ${esc(R.site.get(s))}</small>`});if(o.length>=8)break}
 for(const k of Object.keys(D.idx.dcs)){if(k.toUpperCase().includes(q)||(D.idx.dcs[k].dept||'').toUpperCase().includes(q))o.push({k:'dc:'+k,h:`<span><b>${esc(k)}</b> ${esc(D.idx.dcs[k].dept||'')}</span><small>Quyết định · ${C(D.idx.dcs[k].xv)}</small>`});if(o.length>=14)break}
 const sb=D.snaps[S.B];if(sb){const E=new Map();for(const[g,raw]of sb.m||[]){if(!g||!noAcc(g).includes(q))continue;const e=E.get(g)||new Set();e.add(raw);E.set(g,e)}for(const[g,e]of[...E].slice(0,10))o.push({k:'emp:'+g,h:`<span>${esc(g)}</span><small>Nhân viên · ${e.size} mã trạm/tủ</small>`})}
 return o}
function setZoom(z){z=Math.max(.7,Math.min(1.6,Math.round(z*10)/10));S.zoom=z;document.body.style.zoom=z;try{localStorage.setItem('tts_zoom',z)}catch(e){}}
async function init(){try{pvInit()}catch(e){}try{setZoom(+localStorage.getItem('tts_zoom')||1)}catch(e){}$$('#zoom button').forEach(b=>b.onclick=()=>{setZoom((S.zoom||1)+(+b.dataset.z)*.1);toast('Cỡ chữ '+Math.round(S.zoom*100)+'%',1200)});buildTr();document.documentElement.lang=S.lang;if(TRX){trDom(document.body);TRMO.observe(document.body,{childList:true,subtree:true})}
 $$('#lang button').forEach(b=>{b.classList.toggle('on',b.dataset.l===S.lang);b.onclick=()=>{try{localStorage.setItem('tts_lang',b.dataset.l)}catch(e){}location.reload()}});
 $('#lgc').textContent=S.lang.toUpperCase();document.addEventListener('click',e=>{const c=$('#cfgm');if(c.open&&!c.contains(e.target))c.open=false});
 buildEQ();$('#admBtn').onclick=()=>{location.href='/assethome/'};
 const ps=phienDL();if(!ps){await khoaTool();return}
 /* số liệu lưu trên máy là của người khác thì xóa */
 {const o=lsG('tts_owner'),u=String((ps.user&&ps.user.username)||'').toLowerCase();if(o&&o!==u)await xoaMay();else if(!o)for(const k of await IDB.keys()){const l=await IDB.get(k);if(!(l&&l.d))await IDB.del(k)}try{sessionStorage.removeItem('tts_pw')}catch(e){}lsS('tts_api',null)}
 const cu=Date.now()-(+lsG('tts_ok')||0)>7*864e5;await ST.init();
 if(cu){ld('Đang kiểm tra tài khoản…');await ST.ready;if(LOCKED)return;if(!ST.online){ld('');$('#p-dash').classList.add('on');$('#p-dash').innerHTML=emptyState('Chưa kiểm tra được tài khoản','Cần có mạng để kiểm tra quyền vào tool. Kiểm tra mạng rồi tải lại trang.','');svUpd();return}}
 $('#sync').onclick=async()=>{ld('Đang đồng bộ…');await ST.refresh();await reloadAll();toast(ST.mode==='local'?'Bản offline: chưa có link Google Sheet (vào Nạp dữ liệu → Cài đặt)':ST.online?'Đã đồng bộ':'Không kết nối được Google Sheet',3500)};
 $('#fA').onchange=e=>{S.A=e.target.value;show(S.tab)};$('#fB').onchange=e=>{S.B=e.target.value;if(S.A>=S.B)S.A='';pickPeriods();refreshSel();show(S.tab)};$('#fBr').onchange=e=>{S.br=e.target.value;show(S.tab)};
 $$('#unit button').forEach(b=>b.onclick=()=>{S.unit=b.dataset.u;try{localStorage.setItem('tts_unit',S.unit)}catch(e){}refreshSel();show(S.tab)});
 $('#xls').onclick=xlsAll;loadSnap(S.B);bindSugg($('#gq'),$('#gsug'),gSearch,k=>{$('#gq').value='';GO(k)});
 addEventListener('online',()=>ST.refresh());let rz;addEventListener('resize',()=>{clearTimeout(rz)});
 S.tab=(location.hash||'#dash').slice(1);const muon=S.tab;menu();
 $('#p-dash').innerHTML='<div class="k">'+'<div class="sk"></div>'.repeat(6)+'</div><div class="g2"><div class="sk" style="height:250px"></div><div class="sk" style="height:250px"></div></div>';if(S.tab==='dash')$('#p-dash').classList.add('on');
 ld('Đang tải dữ liệu…');await reloadAll();
 /* sau khi đã hiện số: nếu Google Sheet có bản mới thì cập nhật */
 ST.ready&&ST.ready.then(async()=>{if(LOCKED)return;if(S.admin&&ADMT.has(muon)&&S.tab==='dash')S.tab=muon;menu();svUpd();if(await ST.stale()){if(S.tab==='imp'&&IMP.items.length){toast('Có dữ liệu mới, bấm Đồng bộ ngay để cập nhật',5000);return}await reloadAll();toast('Đã cập nhật số liệu mới')}else if(!D.idx.snaps.length&&ST.online)await reloadAll();else if(S.admin)await show(S.tab)})}
init();
