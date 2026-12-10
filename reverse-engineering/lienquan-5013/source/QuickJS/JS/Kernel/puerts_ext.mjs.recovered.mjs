puerts.$extension(CSharp.System.DateTime, global.CSharp.PuertsExt.DateTimeExtension);
CSharp.System.DateTime.prototype.valueOf = function () {
  return this.getTime();
};
(function () {
  return this.getTime();
});
class Ref extends Array {
  get value() {
    return this[0];
  }
}
puerts.$ref = function (v) {
  const r = new Ref();
  r[0] = v;
  return r;
};
(function (v) {
  const r = new Ref();
  r[0] = v;
  return r;
});

