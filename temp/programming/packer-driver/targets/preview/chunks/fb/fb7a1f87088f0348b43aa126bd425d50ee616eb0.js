System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, _crd, win, languages;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "0eed7sGB5VKPq8aqRJYmWA3", "en", undefined);

      win = window;

      _export("languages", languages = {
        "choose": {
          "tips": 'Wave your palm to play'
        }
      });

      if (!win.languages) {
        win.languages = {};
      }

      win.languages.en = languages;

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=fb7a1f87088f0348b43aa126bd425d50ee616eb0.js.map