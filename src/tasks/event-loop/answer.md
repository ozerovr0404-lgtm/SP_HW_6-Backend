1
12
6
4
5
2
3
7
11
10
9
8

Сначала синхронный код:
console.log("1: sync start");
console.log("12: sync end");

Затем nextTick - приоритет больше, чем у промисов и являются микротаской
process.nextTick(() => console.log("6: nextTick"));

Далее промисы с then
Promise.resolve()
  .then(() => console.log("4: promise.then 1"))
  .then(() => console.log("5: promise.then 2"));

Таймеры (макротаски)
setTimeout(() => console.log("2: setTimeout 0"), 0);
setImmediate(() => console.log("3: setImmediate"));

После - fs.readFile - 7
Внутри него сначала nextTick
  process.nextTick(() => console.log("11: inner nextTick"));
затем промис
  Promise.resolve().then(() => console.log("10: inner promise"));
И таймеры внутри fs
  setImmediate(() => console.log("9: inner setImmediate"));
  setTimeout(() => console.log("8: inner setTimeout 0"), 0);