// 小马和驿道。所有图形均在本地绘制，不依赖图片服务。
window.Trail = (function () {
  const horses = [
    ['小栗子', '#ee9551', '#8f3e30', '#e23d33'],
    ['小雪花', '#fffcf0', '#7893bb', '#e75689'],
    ['小墨豆', '#656082', '#312d50', '#11b299']
  ];
  function pony(index) {
    const [,coat,mane,saddle] = horses[index];
    return `<svg aria-hidden="true" viewBox="0 0 160 140" fill="${coat}" stroke="#432d39" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="80" cy="130" rx="64" ry="7" fill="#385836" opacity=".24" stroke="none"/>
      <path fill="${mane}" d="M44 79Q21 57 7 88L15 85Q11 102 3 100Q19 117 32 98L39 88Z"/>
      <path d="M45 99L43 124Q53 130 59 121L62 103M85 101L92 124Q102 128 107 121L101 95"/>
      <path d="M87 40Q103 37 108 69L91 100Q76 120 41 108C16 96 33 65 60 70L73 70Z"/>
      <path fill="${mane}" d="M96 33Q71 23 62 53L70 51L57 66Q80 73 91 55Z"/>
      <path d="M40 99L28 115Q27 123 39 126L56 108M76 108L68 124Q72 132 85 128L94 107"/>
      <path d="M31 114L41 122M71 122L84 125" stroke-width="8"/>
      <path fill="${saddle}" d="M47 69L77 69L76 92L60 99L46 89Z"/><path d="M60 76L67 83L60 90L53 83Z" fill="#ffdb60" stroke="none"/>
      <path fill="${saddle}" d="M86 63Q98 57 105 79L79 89L76 81L49 60L51 52L75 66Q61 42 36 42Q59 38 86 63Z"/>
      <path d="M92 32Q78 19 86 6Q100 8 105 24L116 25Q120 10 130 9Q137 22 130 35Q142 44 140 59C166 84 132 99 106 89C70 85 69 52 92 32Z"/>
      <path fill="#ffdec0" stroke="none" d="M112 66Q146 51 148 75Q146 95 111 88Q95 78 112 66"/>
      <path fill="${mane}" d="M83 45Q86 19 115 22Q136 22 141 41Q128 41 120 35L124 46Q106 45 102 36Q99 47 83 49Z"/>
      <ellipse cx="101" cy="60" rx="5" ry="7" fill="#302339"/><circle cx="103" cy="57" r="2" stroke="none" fill="white"/>
      <ellipse cx="133" cy="54" rx="3" ry="5" fill="#302339"/><ellipse cx="94" cy="73" rx="8" ry="4" stroke="none" fill="#ff8276"/>
      <path d="M124 72l1 -1M140 69l1 -1M122 80Q128 87 134 79" fill="none"/>
      <circle cx="85" cy="89" r="7" fill="#ffd043"/><path d="M85 94v-3"/>
    </svg>`;
  }
  function landscape() {
    return `<svg class="land" viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#77d8ec"/><stop offset=".65" stop-color="#ffffd8"/></linearGradient>
        <g id="peach"><path fill="none" stroke="#85442f" stroke-width="6" d="M0 0Q-7 -24 8 -39M0 -16L-17 -35"/><path fill="#f9819a" d="M-15 -22C-51 -19 -36 -56 -20 -53C-20 -72 17 -75 19 -54C45 -56 43 -21 19 -24Q6 -15 -15 -22"/><g fill="#ffb4bb"><circle cy="-53" r="16"/><circle cx="-17" cy="-44" r="14"/><circle cx="18" cy="-43" r="13"/></g><path stroke="#fff4df" stroke-width="5" stroke-linecap="round" d="M-16 -48h1M3 -57h1M12 -39h1M-2 -32h1"/></g>
        <g id="roof"><path fill="#c94428" d="M-23 0H23V17H-23Z"/><path stroke="#ffbd48" stroke-width="4" d="M-16 0V17M0 0V17M16 0V17"/><path fill="#225663" stroke="#18445a" stroke-width="2" d="M-36 -3Q-21 0 -11 -13H11Q20 -1 36 -3L30 3H-30Z"/></g>
      </defs>
      <rect width="400" height="160" fill="url(#sky)"/><circle cx="261" cy="37" r="23" fill="#ffe389"/>
      <path fill="#fffdfa" d="M65 41Q66 30 82 31C88 11 116 19 116 30Q134 27 140 41ZM198 57Q199 48 211 48Q219 26 239 46Q255 44 256 57Z"/>
      <path fill="#79bfab" d="M0 99Q37 41 66 70Q94 85 119 51Q133 32 146 55L178 81Q202 56 227 78Q251 90 276 60T320 60L400 30V124H0Z"/>
      <path fill="#409a81" d="M0 56Q63 52 122 105Q157 44 225 94Q279 53 313 89L400 61V129H0Z"/>
      <path fill="#9bd857" d="M0 82Q90 96 210 94T400 84V160H0Z"/>
      <path fill="#ffda89" d="M0 123Q100 99 206 119T369 93L386 96Q343 160 211 144T0 159Z"/>
      <g transform="translate(344 49)"><path stroke="#73383a" stroke-width="3" d="M0 0V-41"/><path fill="#e7402a" d="M0 -40Q-16 -45 -33 -37L-24 -34L-30 -27Q-12 -33 0 -28Z"/><use href="#roof" transform="scale(.72)"/><use href="#roof" y="19"/><path fill="#ac7562" d="M-46 33H46L51 58H-51Z"/><path fill="#572b31" d="M-12 58V49A12 12 0 0 1 12 49V58"/><path stroke="#f2c27f" stroke-width="6" stroke-dasharray="10 5" d="M-46 32H46"/></g>
      <use href="#peach" transform="translate(77 97) scale(.56)"/><use href="#peach" transform="translate(19 114) scale(1.4)"/><use href="#peach" transform="translate(397 120) scale(.9)"/>
      <path stroke="#fff4c4" stroke-width="5" stroke-dasharray="2 33 1 12" stroke-linecap="round" fill="none" d="M5 105L142 99M195 106L291 99M330 154L405 123"/>
    </svg>`;
  }
  function scene(index, step, total) {
    if (step === undefined) return `<div class="meadow">${landscape()}<div class="herd">${horses.map(([name], i) => `<button data-horse="${i}">${pony(i)}<b>${name}</b></button>`).join('')}</div></div>`;
    return `<div class="meadow ride">${landscape()}<div class="rider" style="left:${step / total * 74}%">${pony(index)}</div></div>`;
  }
  return { scene, name: i => horses[i][0] };
})();
