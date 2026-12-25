/* Uydurma mağaza: ünvanın sonu #numune olanda göstərilir, serverə qoşulmur */
{
  const svg = (bg, s) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 200 200"><rect width="200" height="200" fill="${bg}"/><ellipse cx="100" cy="172" rx="62" ry="8" fill="#0002"/>${s}</svg>`);
  const koynek = c => svg('#f4f1ec', `<path d="M70 38 40 56 26 92l22 10 8-16v82h88V86l8 16 22-10-14-36-30-18c-8 14-52 14-60 0z" fill="${c}"/><path d="M70 38c8 16 52 16 60 0l-7-4c-6 10-40 10-46 0z" fill="#0003"/><path d="M118 64h16v18h-16z" fill="#0001"/>`);
  const P = {
    kofe: svg('#efe4d8', `<path d="M66 44h68l8 124H58z" fill="#5b3422"/><path d="M66 44h68l1 14H65z" fill="#3e2114"/><path d="M61 92h78l3 44H58z" fill="#f3d9a4"/><ellipse cx="100" cy="114" rx="13" ry="17" fill="#5b3422"/><path d="M100 98q-9 16 0 32" stroke="#f3d9a4" stroke-width="3" fill="none"/>`),
    yag: svg('#eef1dc', `<path d="M88 26h24v26c0 10 20 14 20 34v82H68V86c0-20 20-24 20-34z" fill="#8a9a24"/><path d="M86 18h28v16H86z" fill="#2f3a12"/><path d="M68 100h64v44H68z" fill="#fff"/><path d="M84 122q16-20 32 0-16 18-32 0z" fill="#8a9a24"/>`),
    drel: svg('#dfe8ee', `<path d="M34 60h100l12 10v26l-12 10H96l8 56H66l-8-56H34z" fill="#1c6b8f"/><path d="M146 74h14v18h-14z" fill="#333"/><path d="M160 80h24v6h-24z" fill="#8b949b"/><path d="M60 150h50v18H56z" fill="#20292f"/><path d="M46 72h52v12H46z" fill="#fff5"/>`),
    sement: svg('#e9e7e2', `<path d="M46 44q54-12 108 0l6 122q-60 10-120 0z" fill="#b9b3a6"/><path d="M44 82q56-8 112 0l3 46q-59 8-118 0z" fill="#d9542b"/><text x="100" y="113" font-family="sans-serif" font-weight="800" font-size="24" text-anchor="middle" fill="#fff">M 400</text>`),
    boya: svg('#e7edf5', `<path d="M48 66h104v98q-52 14-104 0z" fill="#f7f7f7"/><ellipse cx="100" cy="66" rx="52" ry="13" fill="#2e66c9"/><path d="M48 92h104v44q-52 14-104 0z" fill="#2e66c9"/><path d="M50 60C52 14 148 14 150 60" stroke="#8b949b" stroke-width="4" fill="none"/>`),
    qulaq: svg('#e6e3ee', `<path d="M48 112V92c0-70 104-70 104 0v20" stroke="#26232f" stroke-width="12" fill="none"/><rect x="34" y="98" width="30" height="62" rx="14" fill="#6a4fc4"/><rect x="136" y="98" width="30" height="62" rx="14" fill="#6a4fc4"/>`),
    filtr: svg('#ece9e4', `<path d="M58 48h84v112q-42 14-84 0z" fill="#e8b21a"/><ellipse cx="100" cy="48" rx="42" ry="12" fill="#2a2d31"/><ellipse cx="100" cy="48" rx="16" ry="5" fill="#777"/><path d="M58 88h84v36q-42 12-84 0z" fill="#26292d"/>`),
    kruzka: svg('#e2efee', `<path d="M136 80c42-4 42 58-4 58" stroke="#1f7f7a" stroke-width="12" fill="none"/><path d="M52 62h88v84q0 22-22 22H74q-22 0-22-22z" fill="#1f9d96"/><ellipse cx="96" cy="62" rx="44" ry="11" fill="#e9fffd"/>`),
  };
  window.NUMUNE = { name: 'Nümunə Mağaza', phone: '', color: '#0F766E', kind: 'price', stock: true, demo: 1, items: [
    { i: 'n1', n: 'Pambıq köynək, S', b: 'Selvi', k: 'KY-101', c: 'Geyim', s: 'S', r: 'Göy', v: 'g1', p: 24.9, m: koynek('#2c5aa0'), t: 'Yüz faiz pambıq, yayda sərin saxlayır. 30 dərəcədə yumaq olar.' },
    { i: 'n2', n: 'Pambıq köynək, M', b: 'Selvi', k: 'KY-102', c: 'Geyim', s: 'M', r: 'Göy', v: 'g1', p: 24.9, m: koynek('#2c5aa0'), t: 'Yüz faiz pambıq, yayda sərin saxlayır. 30 dərəcədə yumaq olar.' },
    { i: 'n3', n: 'Pambıq köynək, L', b: 'Selvi', k: 'KY-103', c: 'Geyim', s: 'L', r: 'Qırmızı', v: 'g1', p: 26.5, m: koynek('#b23a3a'), t: 'Yüz faiz pambıq, yayda sərin saxlayır. 30 dərəcədə yumaq olar.' },
    { i: 'n4', n: 'Dənə qəhvə, 500 q', b: 'Səhər', k: 'QH-500', c: 'Ərzaq', p: 18.4, m: P.kofe, t: 'Orta qovrulmuş, tünd dadlı.' }, { i: 'n5', n: 'Zeytun yağı, 1 l', b: 'Bağça', k: 'ZY-1000', c: 'Ərzaq', p: 15.9, m: P.yag, t: 'Soyuq sıxım.' },
    { i: 'n6', n: 'Akkumulyatorlu drel, 18 V', b: 'Usta', k: 'DR-18', c: 'Alətlər', p: 129, m: P.drel, t: 'İki batareya və çanta ilə.\nSürət: 0-1500 dövr/dəq' }, { i: 'n7', n: 'Sement M400, 50 kq', b: 'Qala', k: 'SM-400', c: 'Tikinti', p: 8.9, m: P.sement },
    { i: 'n8', n: 'Fasad boyası, 15 l', b: 'Rəngin', k: 'FB-15', c: 'Tikinti', p: 74, m: P.boya, t: 'Bir vedrə təxminən 90 kvadratmetrə bir qat çatır.' }, { i: 'n9', n: 'Simsiz qulaqlıq', b: 'Səda', k: 'SQ-20', c: 'Elektronika', p: 89, z: 1, m: P.qulaq },
    { i: 'n10', n: 'Yağ filtri', b: 'Motorin', k: 'YF-712', o: 'OX-153', c: 'Avto ehtiyat', p: 9.8, m: P.filtr }, { i: 'n11', n: 'Keramika fincan, 350 ml', b: 'Saxsı', k: 'KF-350', c: 'Ev əşyaları', p: 7.5, m: P.kruzka }, { i: 'n12', n: 'Hədiyyə qutusu, sifarişlə', b: 'Saxsı', k: 'HQ-01', c: 'Ev əşyaları' },
  ] };
}
