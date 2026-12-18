const $ = (s) => document.querySelector(s);
const today = new Date();
$('#today').textContent = new Intl.DateTimeFormat('en-IN',{weekday:'short',month:'short',day:'numeric',year:'numeric'}).format(today).toUpperCase();
const money = {INR:{symbol:'₹',factor:1,unit:'lakh'},USD:{symbol:'$',factor:1/83.2,unit:'K'},EUR:{symbol:'€',factor:1/90.4,unit:'K'},GBP:{symbol:'£',factor:1/105.7,unit:'K'},JPY:{symbol:'¥',factor:1/0.56,unit:'K'}};
let currency='INR', chart;
function formatCost(lakh){const c=money[currency], amount=lakh*100000*c.factor;let val,unit;if(currency==='INR'){val=(amount/100000).toFixed(2);unit='lakh'}else{val=(amount/1000).toFixed(1);unit='K'}return `${c.symbol} ${val}<span class="unit"> ${unit}</span>`}
function setCosts(){const c=money[currency],to=(v)=>{if(currency==='INR')return `${c.symbol}${v.toFixed(2)}L`;return `${c.symbol}${(v*100000*c.factor/1000).toFixed(1)}K`};$('#costValue').innerHTML=formatCost(4.82);$('#tableCost').textContent=to(4.82);$('#tableReorder').textContent=to(4.12);$('#tableOpt').textContent=to(4.56)}
function toast(msg){$('#toastMessage').textContent=msg;bootstrap.Toast.getOrCreateInstance($('#appToast'),{delay:3200}).show()}
function makeChart(){const ctx=$('#fillChart');if(chart)chart.destroy();const labels=['Day 1','Day 2','Day 3','Day 4','Day 5','Day 6','Day 7','Day 8','Day 9','Day 10','Day 11','Day 12','Day 13','Day 14'];const coordinated=[98,98,91,83,86,91,96,97,97,98,98,99,98,99],reorder=[98,97,88,78,78,80,84,88,90,92,93,94,94,95];chart=new Chart(ctx,{type:'line',data:{labels,datasets:[{label:'Coordinated agent plan',data:coordinated,borderColor:'#496bed',backgroundColor:'rgba(73,107,237,.09)',fill:true,borderWidth:2.5,tension:.35,pointRadius:0,pointHoverRadius:4},{label:'Reorder baseline',data:reorder,borderColor:'#aab3c0',borderWidth:1.7,borderDash:[5,4],tension:.35,pointRadius:0,pointHoverRadius:4}]},options:{maintainAspectRatio:false,responsive:true,interaction:{intersect:false,mode:'index'},plugins:{legend:{display:false},tooltip:{backgroundColor:'#17243a',padding:9,titleFont:{family:'DM Sans',size:10},bodyFont:{family:'DM Sans',size:10},callbacks:{label:(c)=>` ${c.dataset.label}: ${c.raw}%`}}},scales:{x:{grid:{display:false},border:{display:false},ticks:{color:'#96a1b1',font:{family:'DM Sans',size:8},maxRotation:0,autoSkip:true,maxTicksLimit:7}},y:{min:70,max:100,border:{display:false,dash:[3,3]},grid:{color:'#edf0f4'},ticks:{stepSize:10,color:'#96a1b1',font:{family:'DM Sans',size:8},callback:(v)=>`${v}%`}}}}});}
makeChart();setCosts();
$('#currencySelect').addEventListener('change',e=>{currency=e.target.value;setCosts();toast(`Display currency changed to ${currency}.`)});
$('#themeBtn').addEventListener('click',()=>{document.body.classList.toggle('dark-theme');makeChart();toast(document.body.classList.contains('dark-theme')?'Dark theme enabled.':'Light theme enabled.')});
$('#refreshBtn').addEventListener('click',()=>{const now=new Date();$('#lastUpdated').textContent=`Updated ${now.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}`;$('#fillRate').innerHTML=`${(96.5+Math.random()*.6).toFixed(1)}<span>%</span>`;toast('Simulation refreshed with the latest network snapshot.')});
$('#runBtn').addEventListener('click',function(){this.disabled=true;this.innerHTML='<span>◌</span> Running…';setTimeout(()=>{this.disabled=false;this.innerHTML='<span>▶</span> Run what-if';toast('What-if complete. Coordinated plan is ready for planner review.')},950)});
$('#approveBtn').addEventListener('click',()=>{const b=$('#approveBtn');b.textContent='✓ Plan approved';b.disabled=true;b.style.background='#16946c';$('.approval-status').textContent='APPROVED BY PLANNER';$('.approval-status').style.color='#16815e';$('.approval-status').style.background='#e9f7f0';toast('Plan approved. Actions are marked ready for execution.')});
$('#rejectBtn').addEventListener('click',()=>toast('Plan rejected. Re-run the what-if after adjusting constraints.'));
$('#languageSelect').addEventListener('change',e=>{toast(`Interface language set to ${e.target.options[e.target.selectedIndex].text}. Agent labels remain in English in this demo.`)});
$('#chartRange').addEventListener('change',e=>{toast(`Chart view set to ${e.target.value}.`)});
$('#menuBtn').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
const modal=bootstrap.Modal.getOrCreateInstance($('#infoModal'));
function showModal(title,kicker,html){$('#modalTitle').textContent=title;$('#modalKicker').textContent=kicker;$('#modalBody').innerHTML=html;modal.show()}
$('#scenarioDetails').addEventListener('click',()=>showModal('Seven-day supplier shutdown','ACTIVE SCENARIO',`<p><b>Event:</b> Surya Components (SUP-01), the primary source for critical electronic control units, is unavailable for seven days starting Day 1.</p><h4>Network impact</h4><ul><li>2 assembly plants: Pune and Chennai</li><li>4 SKUs: ECU-100, ECU-220, SNS-040, PWR-075</li><li>3 customer regions: West, South, North</li><li>Demand uplift: 8% over baseline during recovery</li></ul><h4>Scenario controls</h4><p>Sample deterministic scenario. Use “Run what-if” to review the coordinated recommendation. Planner approval is required before execution.</p>`));
$('#compareBtn').addEventListener('click',()=>document.querySelector('#evaluation').scrollIntoView({behavior:'smooth'}));
$('#metricsBtn').addEventListener('click',()=>showModal('Evaluation scorecard','IDENTICAL SCENARIO COMPARISON',`<table><tr><td>Metric</td><td>Agent coordinated</td><td>Reorder rules</td><td>Optimization only</td></tr><tr><td>Fill rate</td><td>96.8%</td><td>88.4%</td><td>94.1%</td></tr><tr><td>Backorders</td><td>180</td><td>1,420</td><td>410</td></tr><tr><td>Total landed cost</td><td>₹82.6L</td><td>₹81.9L</td><td>₹82.3L</td></tr><tr><td>Recovery time</td><td>5.2 days</td><td>7.0 days</td><td>5.8 days</td></tr><tr><td>Inventory days</td><td>18.6</td><td>16.2</td><td>19.1</td></tr><tr><td>Constraint violations</td><td>0</td><td>0</td><td>0</td></tr><tr><td>Runtime</td><td>2.4 sec</td><td>&lt;0.1 sec</td><td>1.8 sec</td></tr><tr><td>Recommendation stability</td><td>91/100</td><td>100/100</td><td>84/100</td></tr></table><p class="mt-3"><b>Cost note:</b> The table's incremental response costs compare to the undisrupted plan. Total landed cost includes base procurement, transport and response premiums.</p>`));
$('#assumptionsBtn').addEventListener('click',()=>showModal('Dataset & planning assumptions','REPRODUCIBLE POC INPUTS',`<p>Scenario uses the bundled <b>supply_chain_network.csv</b> dataset. Quantities, costs and lead times are illustrative and intended for a reproducible demo, not operational decisions.</p><h4>Business constraints</h4><ul><li>Demand must be allocated by SKU, plant and region.</li><li>Plant and supplier capacity cannot be exceeded.</li><li>Qualified suppliers only; alternates have SKU-specific capacity and lead times.</li><li>Service floor: 90% per priority customer region.</li><li>Allow expedited transport at a premium; inventory cannot go below zero.</li><li>Shutdown persists for seven days; demand is held fixed across strategies.</li></ul><h4>Comparison method</h4><p>All approaches consume the same dataset and scenario. Reorder rules apply reorder points and fixed safety stock. Optimization-only uses a constrained allocation objective minimizing landed cost plus service shortfall penalties. Agent-coordinated planning reconciles proposals against these constraints and presents planner approval. Runtime and metrics are illustrative interface values in this static front-end POC.</p><h4>Governance & failure modes</h4><p>Check data freshness, units, missing supplier qualification, stale lead times and inconsistent SKU identifiers before planning. Agents may return conflicting or low-confidence proposals; coordinator must reject infeasible actions, log rationale and surface unresolved conflicts. Keep approval, execution permissions and audit logs separate. This browser simulation does not connect to ERP or execute orders.</p>`));
$('#voiceBtn').addEventListener('click',()=>{if(!('speechSynthesis'in window)){toast('Speech playback is not supported in this browser.');return}speechSynthesis.cancel();const utter=new SpeechSynthesisUtterance('PRABANDHANA AI resilience update. A critical supplier is shut down for seven days. The coordinated plan projects a 96.8 percent fill rate and 5.2 day recovery. Three actions await your approval.');utter.lang={en:'en-IN',hi:'hi-IN',ta:'ta-IN',bn:'bn-IN'}[$('#languageSelect').value]||'en-IN';const voices=speechSynthesis.getVoices();const voice=voices.find(v=>v.lang===utter.lang)||voices.find(v=>v.lang.startsWith(utter.lang.slice(0,2)));if(voice)utter.voice=voice;speechSynthesis.speak(utter);toast(`Reading summary aloud (${utter.lang}). Voice options depend on voices installed in your browser.`)});

// Apply Firestore dashboard snapshots when the Firebase listener is configured.
window.addEventListener('prabandhana-live-data', (event) => {
  const d = event.detail || {};
  if (Number.isFinite(Number(d.fillRate))) $('#fillRate').innerHTML = `${Number(d.fillRate).toFixed(1)}<span>%</span>`;
  if (Number.isFinite(Number(d.backordersAvoided))) $('.kpi-card:nth-child(2) .kpi-value').innerHTML = `${Number(d.backordersAvoided).toLocaleString()}<span class="unit"> units</span>`;
  if (Number.isFinite(Number(d.incrementalCostLakh))) $('#costValue').innerHTML = formatCost(Number(d.incrementalCostLakh));
  if (Number.isFinite(Number(d.recoveryDays))) $('.kpi-card:nth-child(4) .kpi-value').innerHTML = `${Number(d.recoveryDays).toFixed(1)}<span class="unit"> days</span>`;
  if (Array.isArray(d.chartLabels) && Array.isArray(d.coordinatedFill) && Array.isArray(d.reorderFill)) {
    chart.data.labels = d.chartLabels;
    chart.data.datasets[0].data = d.coordinatedFill;
    chart.data.datasets[1].data = d.reorderFill;
    chart.update();
  }
  if (d.approval === 'approved' || d.approval === 'rejected') {
    const statusEl = $('.approval-status');
    if (statusEl) statusEl.textContent = d.approval === 'approved' ? 'APPROVED BY PLANNER' : 'PLAN REJECTED';
  }
  if (d.updatedAt?.toDate) $('#lastUpdated').textContent = `Updated ${d.updatedAt.toDate().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}`;
});
window.addEventListener('prabandhana-live-status', (event) => {
  const {online, populated, updatedAt} = event.detail || {};
  if (updatedAt) $('#lastUpdated').textContent = `Updated ${updatedAt.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}`;
  else if (online && !populated) $('#lastUpdated').textContent = 'Connected · awaiting dashboard/live';
  else if (!online) $('#lastUpdated').textContent = 'Demo data · Firebase unavailable';
});
async function persistApproval(decision) {
  if (!window.prabandhanaFirebase) return;
  try {
    await window.prabandhanaFirebase.updateApproval(decision);
    toast(`Planner decision (${decision}) synced to Firebase.`);
  } catch (error) {
    console.warn('Approval could not be synced:', error.code || error.message);
    toast('Decision updated in this view, but Firebase did not accept the write. Check Firestore rules.');
  }
}
$('#approveBtn').addEventListener('click', () => persistApproval('approved'));
$('#rejectBtn').addEventListener('click', () => persistApproval('rejected'));
