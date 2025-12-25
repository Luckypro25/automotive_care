// Calculate.js - logic for recommendations
const Calculate = (function(){
  // load intervals
  let intervals = {
    oli: 4000,
    busi: 10000,
    kampas_rem: 15000,
    cvt_clean: 3000,
    filter_udara: 10000,
    oli_gear: 8000,
    v_belt: 20000
  };

  // try load data/interval.json asynchronously (fetch)
  fetch('data/interval.json').then(r=>r.json()).then(j=>{
    intervals = Object.assign(intervals, j);
  }).catch(()=>{/* ignore */});

  function recommendByKm(lastKm, currentKm) {
    const diff = Number(currentKm) - Number(lastKm || 0);
    const r = [];
    if (diff >= intervals.oli) r.push('Ganti Oli Mesin');
    else if (intervals.oli - diff <= 500) r.push('Hampir waktunya ganti oli');

    if (diff >= intervals.cvt_clean) r.push('Servis CVT (bersihkan rumah roller, cek roller)');
    if (diff >= intervals.busi) r.push('Ganti Busi');
    if (diff >= intervals.kampas_rem) r.push('Cek / Ganti Kampas Rem');
    if (diff >= intervals.filter_udara) r.push('Ganti / Bersihkan Filter Udara');

    return r;
  }

  function recommendByTime(daysSinceLast) {
    const r = [];
    // if more than 120 days (~4 bulan)
    if (daysSinceLast >= 120) r.push('Ganti Oli (berdasarkan waktu)');
    if (daysSinceLast >= 365) r.push('Periksa Aki dan Komponen Elektrikal (1 tahun+)');
    if (daysSinceLast >= 365*2) r.push('Pertimbangkan penggantian Aki (2 tahun+)');
    return r;
  }

  return {
    recommendByKm,
    recommendByTime
  };
})();
