/* Layar Penutup (halaman paling akhir, setelah sertifikat): ucapan terima kasih + identitas kedua kreator. */
(function () {
  'use strict';
  var KS = window.KS, S = window.KS_STR, T = S.penutup, h = KS.h, A = KS_ASSETS.img;

  KS.scene('penutup', function (root, P) {
    P = P || {};
    root.classList.add('penutup');
    root.appendChild(h('img', { class: 'bg', src: A.bgJudul, alt: '' }));
    root.appendChild(h('div', { class: 'ribbon' }, T.judul));
    root.appendChild(h('div', { class: 'psub' }, S.judul + ': ' + S.tagline));
    var cards = h('div', { class: 'pcards' });
    S.dev.orang.forEach(function (p, i) {
      var info = h('div', { class: 'pinfo' }, h('div', { class: 'pnama' }, p.nama), h('div', { class: 'pinst' }, p.instansi));
      if (p.ig) info.appendChild(h('div', { class: 'igrow' }, h('img', { class: 'igicon', src: A.ikonIG, alt: p.igLabel, width: 30, height: 30 }), h('span', null, p.ig)));
      cards.appendChild(h('div', { class: 'pcard', style: 'animation-delay:' + (0.15 + i * 0.2) + 's' },
        h('img', { class: 'pfoto', src: p.foto, alt: 'Foto ' + p.nama, width: 150, height: 150 }), info));
    });
    root.appendChild(h('div', { class: 'panel pmain' }, h('div', { class: 'poleh' }, T.oleh), cards, h('div', { class: 'ptahun' }, T.tahun)));
    var bu = KS.buWati(); bu.classList.add('pbuw'); bu.set('sorak');
    root.appendChild(h('div', { class: 'pbu' }, bu, h('div', { class: 'rbubble' }, T.pesan)));
    var btns = h('div', { class: 'pbtns' },
      KS.btn(T.level, 'g', function () { KS.go('select', { mode: P.mode }); }),
      KS.btn(T.awal, 'k', function () { KS.go('title'); }));
    root.appendChild(btns);
    KS.corner(root);
    KS.audio.play('hasil');
    KS.wait(0.35, function () { KS.audio.sfx('star', 2); });
    KS.wait(0.1, function () { var b = btns.querySelector('.btn'); if (b && !KS.modalOpen) try { b.focus({ preventScroll: true }); } catch (e) {} });
    return {};
  });
})();
