/* SAHITYA age — one reusable calculation used by every page.
   Counts completed years from the date of birth and repaints all [data-age]
   elements on load, so the displayed age rolls over on each birthday without
   any manual edit. NOTE: this date lives in client-side JavaScript and can be
   read by anyone who views the page source; it is not secret. */
(function (g) {
  var BIRTH_YEAR = 2010, BIRTH_MONTH = 11, BIRTH_DATE = 13; // month is 0-based: 11 = December

  function age(now) {
    var d = now || new Date();
    var years = d.getFullYear() - BIRTH_YEAR;
    var beforeBirthday = d.getMonth() < BIRTH_MONTH ||
      (d.getMonth() === BIRTH_MONTH && d.getDate() < BIRTH_DATE);
    if (beforeBirthday) years--;
    return years < 0 ? 0 : years;
  }

  g.SAHITYA_AGE = age;

  function paint() {
    if (!g.document || !g.document.querySelectorAll) return;
    var value = String(age());
    var nodes = g.document.querySelectorAll('[data-age]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = value;
  }

  g.SAHITYA_AGE_PAINT = paint;
  paint();
  if (g.addEventListener) g.addEventListener('load', paint);
})(typeof window !== 'undefined' ? window : globalThis);
