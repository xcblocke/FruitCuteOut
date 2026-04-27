System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, _crd, win, languages;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "45b76p0KrFDf5kR4AmZWDHr", "zh", undefined);

      win = window;

      _export("languages", languages = {
        "choose": {
          "tips": '请划动水果进行游戏哈'
        }
      });

      if (!win.languages) {
        win.languages = {};
      }

      win.languages.zh = languages;

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=50c8b98ccf4ffd4532c136d8253c7c01c994c0a6.js.map