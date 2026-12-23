// 変数numに1以上の正の数を代入
let num = Math.floor(Math.random() * 100) + 1;

// 変数numを出力する
console.log(num);

// 変数の値が3と5の倍数の場合「3と5の倍数です」と出力
if (num % 3 === 0 && num % 5 === 0) {
  console.log('3と5の倍数です');
}
// 変数の値が3の倍数の場合「3の倍数です」と出力
else if (num % 3 === 0) {
  console.log('3の倍数です');
}
// 変数の値が5の倍数の場合「5の倍数です」と出力
else if (num % 5 === 0) {
  console.log('5の倍数です');
} else {
  console.log(num);
}
