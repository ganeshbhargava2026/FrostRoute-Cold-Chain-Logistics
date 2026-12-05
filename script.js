// ---------- Mobile menu ----------
var menuBtn = document.getElementById('menuBtn');
var nav = document.getElementById('nav');
menuBtn.addEventListener('click', function () {
  var open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', function () { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); });

// ---------- Dashboard chart (drawn as SVG, no libraries needed) ----------
var months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
var delivered = [160, 175, 182, 190, 178, 195];
var delayed = [12, 9, 8, 6, 7, 8];
function drawChart() {
  var W = 640, H = 280, left = 40, bottom = 30, top = 10, max = 200;
  var plotH = H - bottom - top, groupW = (W - left) / months.length, bw = groupW / 4;
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (var g = 0; g <= 4; g++) {
    var v = g * 50, y = top + plotH - (v / max) * plotH;
    s += '<line x1="' + left + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="#cfe3ea"/>';
    s += '<text x="' + (left - 6) + '" y="' + (y + 4) + '" font-size="12" text-anchor="end" fill="#456">' + v + '</text>';
  }
  months.forEach(function (m, i) {
    var x = left + i * groupW + bw / 2;
    var h1 = (delivered[i] / max) * plotH, h2 = (delayed[i] / max) * plotH;
    s += '<rect x="' + x + '" y="' + (top + plotH - h1) + '" width="' + bw + '" height="' + h1 + '" fill="#1aa7c9"><title>' + m + ' delivered: ' + delivered[i] + '</title></rect>';
    s += '<rect x="' + (x + bw + 4) + '" y="' + (top + plotH - h2) + '" width="' + bw + '" height="' + h2 + '" fill="#e8a33d"><title>' + m + ' delayed: ' + delayed[i] + '</title></rect>';
    s += '<text x="' + (x + bw) + '" y="' + (H - 8) + '" font-size="13" text-anchor="middle" fill="#0c2b3a">' + m + '</text>';
  });
  document.getElementById('chart').innerHTML = s + '</svg>';
}
drawChart();

// ---------- Business feature: Track order ----------
var orders = {
  TRK1021: { customer: 'Apex Pharmacy, Surat', item: 'Insulin vials (240 units)', status: 'Delivered', step: 4, loc: 'Delivered at Apex Pharmacy', eta: 'Delivered today, 10:40 AM', temp: '4.1°C (safe)', partner: 'Ramesh Patel, Reefer GJ-05-FR-2101', contact: '+91 90000 11001' },
  TRK1022: { customer: 'GreenLeaf Dairy, Vadodara', item: 'Packaged milk (600 crates)', status: 'In transit', step: 3, loc: 'Near Bharuch toll plaza', eta: 'Today, 4:30 PM', temp: '5.2°C (safe)', partner: 'Imran Shaikh, Reefer GJ-01-FR-2204', contact: '+91 90000 11002' },
  TRK1023: { customer: 'ScoopJoy Ice Creams, Mumbai', item: 'Ice cream tubs (90 boxes)', status: 'Delayed', step: 3, loc: 'Highway congestion near Vapi', eta: 'Today, 8:15 PM (2 hrs late)', temp: '-17.2°C (watch)', partner: 'Sunil Yadav, Reefer MH-04-FR-3310', contact: '+91 90000 11003' },
  TRK1024: { customer: 'CityCare Hospital, Ahmedabad', item: 'Blood bags (40 units)', status: 'Picked up', step: 2, loc: 'Left FrostRoute Cold Hub', eta: 'Today, 2:00 PM', temp: '3.8°C (safe)', partner: 'Kiran Desai, Van GJ-01-FR-0907', contact: '+91 90000 11004' },
  TRK1025: { customer: 'FreshCatch Exports, Surat', item: 'Frozen prawns (1.2 tonnes)', status: 'In transit', step: 3, loc: 'Near Navsari, on NH48', eta: 'Today, 6:45 PM', temp: '-19.4°C (safe)', partner: 'Vikas Solanki, Reefer GJ-05-FR-2517', contact: '+91 90000 11005' },
  TRK1030: { customer: 'MedLife Distributors, Pune', item: 'Vaccine cartons (150 boxes)', status: 'Delivered', step: 4, loc: 'Delivered at MedLife warehouse', eta: 'Delivered yesterday, 5:10 PM', temp: '6.0°C (safe)', partner: 'Anil Kamble, Reefer MH-12-FR-4030', contact: '+91 90000 11030' }
};
var badge = { 'Delivered': 'b-delivered', 'In transit': 'b-transit', 'Delayed': 'b-delayed', 'Picked up': 'b-pickup' };
function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

document.getElementById('trackForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var id = document.getElementById('orderId').value.trim().toUpperCase();
  var box = document.getElementById('result');
  var o = orders[id];
  if (!o) {
    box.innerHTML = '<div class="card err"><b>No order found for "' + esc(id) + '".</b><p>Check the ID on your booking message. Valid examples: TRK1021, TRK1022, TRK1023, TRK1024, TRK1025, TRK1030.</p></div>';
    return;
  }
  var bars = '';
  for (var i = 1; i <= 4; i++) bars += '<i class="' + (i <= o.step ? 'on' : '') + '"></i>';
  box.innerHTML = '<div class="card"><h3>' + esc(id) + ' <span class="badge ' + badge[o.status] + '">' + esc(o.status) + '</span></h3>' +
    '<div class="steps" title="Booked, Picked up, In transit, Delivered">' + bars + '</div>' +
    '<div class="details">' +
    '<div><span>Customer</span>' + esc(o.customer) + '</div>' +
    '<div><span>Goods</span>' + esc(o.item) + '</div>' +
    '<div><span>Current location</span>' + esc(o.loc) + '</div>' +
    '<div><span>Expected delivery</span>' + esc(o.eta) + '</div>' +
    '<div><span>Cargo temperature</span>' + esc(o.temp) + '</div>' +
    '<div><span>Delivery partner</span>' + esc(o.partner) + '</div>' +
    '<div><span>Driver contact</span><a href="tel:' + o.contact.replace(/\s/g, '') + '">' + esc(o.contact) + '</a></div>' +
    '</div></div>';
});
