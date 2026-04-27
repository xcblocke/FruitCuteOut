System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, director, assetManager, game, constant, _dec, _class, _crd, ccclass, property, login;

  function _reportPossibleCrUseOfconstant(extras) {
    _reporterNs.report("constant", "./framework/constant", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      director = _cc.director;
      assetManager = _cc.assetManager;
      game = _cc.game;
    }, function (_unresolved_2) {
      constant = _unresolved_2.constant;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "74fean0Wn1I8JsuDrqOYuhh", "login", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'director', 'assetManager', 'game', 'instantiate']);

      ({
        ccclass,
        property
      } = _decorator);
      /**
       * Predefined variables
       * Name = login 挂载到login场景下的canvas节点, 展示开屏界面
       * DateTime = Wed Dec 22 2021 10:33:07 GMT+0800 (中国标准时间)
       * Author = yveda
       * FileBasename = login.ts
       * FileBasenameNoExtension = login
       * URL = db://assets/script/login.ts
       * ManualUrl = https://docs.cocos.com/creator/3.4/manual/zh/
       *
       */

      _export("login", login = (_dec = ccclass('login'), _dec(_class = class login extends Component {
        start() {
          console.log("login");
          game.addPersistRootNode(this.node);
          (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LOGIN_TIME = Date.now();
          var bundleRoot = ["resources", "main"];
          var arr = []; //微信优化开屏加载性能
          //@ts-ignore

          if (window.wx) {
            bundleRoot.forEach(item => {
              var p = new Promise((resolve, reject) => {
                assetManager.loadBundle(item, function (err, bundle) {
                  if (err) {
                    return reject(err);
                  }

                  resolve(bundle);
                });
              });
              arr.push(p);
            });
            Promise.all(arr).then(() => {
              director.loadScene("main", () => {}, () => {});
            });
          } else {
            director.loadScene("main", () => {}, () => {});
          }
        } // update (deltaTime: number) {
        //     // [4]
        // }


      }) || _class));
      /**
       * [1] Class member could be defined like this.
       * [2] Use `property` decorator if your want the member to be serializable.
       * [3] Your initialization goes here.
       * [4] Your update function goes here.
       *
       * Learn more about scripting: https://docs.cocos.com/creator/3.4/manual/zh/scripting/
       * Learn more about CCClass: https://docs.cocos.com/creator/3.4/manual/zh/scripting/ccclass.html
       * Learn more about life-cycle callbacks: https://docs.cocos.com/creator/3.4/manual/zh/scripting/life-cycle-callbacks.html
       */


      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=2edc56358f27635d3d40b2723484cb7e3d951001.js.map