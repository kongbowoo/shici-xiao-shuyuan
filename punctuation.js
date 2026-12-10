// Entries are one-based clause numbers. Regular verse usually ends each couplet with a full stop.
const punctuation = {
  goose: {exclaim:[1]}, spring: {question:[4]},
  jiangnan: {period:[3,7]}, chile: {period:[2,4,7]},
  'jiangnan-memory': {period:[2],question:[5]}, 'village-family': {question:[4]},
  'fishing-song': {period:[2,5]}, 'mother-thread': {question:[6]},
  'cowherd-star': {question:[8]}, 'long-song': {question:[8]},
  bao: {question:[3]}, huanxisha: {period:[3,6],question:[4]},
  'spring-return': {period:[2,4,6,8],question:[1,5]},
  sea: {period:[2,4,6,8,12,14],semicolon:[10]},
  beigu: {question:[7]}, 'rain-night': {period:[2,4]},
  'autumn-thought': {period:[3,5]}, taishan: {question:[1]},
  'yellow-crane-junior': {question:[7]}, 'dinner-hedge': {question:[3]},
  guanju: {period:[4,8,12,16,20]}, jianjia: {period:[4,8,12,16,20,24]},
  charcoal: {period:[2,4,6,8,12,14,16,19,21],question:[5,13]},
  'hard-road': {period:[2,4,6,8,14],exclaim:[9,10],question:[12]},
  'moon-festival': {period:[2,7,12,17,19],question:[1,4,9,14]},
  'border-autumn': {period:[2,5,7,10]},
  'michigan-hunt': {period:[5,8,11,16],question:[13]},
  'battle-dream': {period:[2,5,7,9],exclaim:[10]},
  tongguan: {period:[3,5,7],semicolon:[9],exclaim:[11]},
  'quiet-girl': {period:[2,4,6,8,10,12]},
  'no-robes': {period:[2,5,7,10,12,15],question:[1,6,11]},
  'lotus-across': {question:[3]}, 'short-song': {question:[2,7,18,28]},
  'bao-road': {question:[4,7]}, 'spring-river-moon': {question:[4,11,12,19,20]},
  'wine-invitation': {period:[2,4,6,8,10,14,16,18,20,22,24,28],exclaim:[13]},
  'shu-minister': {question:[1]},
  'yu-beauty': {question:[1,2,7]},
  haichao: {period:[3,6,9,12,15,18,21,23]},
  jinling: {period:[3,5,8,11,15,17,19,22]},
  'dream-wife': {period:[3,5,8,11,13,16]},
  'red-cliff': {period:[3,6,9,11,14,17,20,22]},
  'magpie-bridge': {period:[3,5,8],question:[10]},
  'lotus-wind': {period:[2,4,7,11,14],question:[9,12]},
  'slow-song': {period:[3,5,8,11,14,16,19],question:[21]},
  'beigu-senior': {period:[2,4,7,10,13,16,19],question:[22]},
  lantern: {period:[3,4,7,9,13]},
  'yangzhou-slow': {period:[3,5,8,11,13,16,19],question:[21]},
  'farewell-pavilion': {period:[4,6],question:[5]},
  trumpet: {period:[3,5,7],question:[8],exclaim:[11]},
  'full-moon': {question:[4]}, 'return-home': {question:[4]},
  'flowers-river': {question:[4]}, bee: {question:[4]}, 'reading-pond': {question:[3]},
  'yellow-river-pass': {question:[3]},
  guazhou: {question:[4]}
};

function verseMark(poem, index) {
  const marks = punctuation[poem.id];
  const number = index+1;
  if (marks?.question?.includes(number)) return '？';
  if (marks?.exclaim?.includes(number)) return '！';
  if (marks?.semicolon?.includes(number)) return '；';
  if (marks?.period) return marks.period.includes(number) ? '。' : '，';
  return number%2===0 || number===poem.lines.length ? '。' : '，';
}
