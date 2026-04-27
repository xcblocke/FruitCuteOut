System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7", "__unresolved_8", "__unresolved_9"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, PhysicsSystem, game, sys, find, director, Util, wxAdapter, AudioManager, constant, LocalConfig, UIManager, i18n, StorageManager, FightManager, _dec, _dec2, _class, _class2, _descriptor, _crd, ccclass, property, Main;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfUtil(extras) {
    _reporterNs.report("Util", "./framework/util", _context.meta, extras);
  }

  function _reportPossibleCrUseOfwxAdapter(extras) {
    _reporterNs.report("wxAdapter", "./framework/wxAdapter", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAudioManager(extras) {
    _reporterNs.report("AudioManager", "./framework/audioManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfconstant(extras) {
    _reporterNs.report("constant", "./framework/constant", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLocalConfig(extras) {
    _reporterNs.report("LocalConfig", "./framework/localConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUIManager(extras) {
    _reporterNs.report("UIManager", "./framework/uiManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStorageManager(extras) {
    _reporterNs.report("StorageManager", "./framework/storageManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfFightManager(extras) {
    _reporterNs.report("FightManager", "./fight/fightManager", _context.meta, extras);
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
      Node = _cc.Node;
      PhysicsSystem = _cc.PhysicsSystem;
      game = _cc.game;
      sys = _cc.sys;
      find = _cc.find;
      director = _cc.director;
    }, function (_unresolved_2) {
      Util = _unresolved_2.Util;
    }, function (_unresolved_3) {
      wxAdapter = _unresolved_3.wxAdapter;
    }, function (_unresolved_4) {
      AudioManager = _unresolved_4.AudioManager;
    }, function (_unresolved_5) {
      constant = _unresolved_5.constant;
    }, function (_unresolved_6) {
      LocalConfig = _unresolved_6.LocalConfig;
    }, function (_unresolved_7) {
      UIManager = _unresolved_7.UIManager;
    }, function (_unresolved_8) {
      i18n = _unresolved_8;
    }, function (_unresolved_9) {
      StorageManager = _unresolved_9.StorageManager;
    }, function (_unresolved_10) {
      FightManager = _unresolved_10.FightManager;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "7e3c4eFIf5GSJUWiqOQRzRd", "main", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'PhysicsSystem', 'game', 'sys', 'find', 'director']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("Main", Main = (_dec = ccclass('Main'), _dec2 = property(Node), _dec(_class = (_class2 = class Main extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "audioNode", _descriptor, this);

          this._minLoadDuration = 4;
        }

        //加载开屏最小持续时间
        onLoad() {
          i18n.init('zh');
        }

        start() {
          var frameRate = (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.getGlobalData("frameRate");

          if (typeof frameRate !== "number") {
            frameRate = (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).GAME_FRAME; //@ts-ignore

            if (window.wx && (_crd && Util === void 0 ? (_reportPossibleCrUseOfUtil({
              error: Error()
            }), Util) : Util).checkIsLowPhone()) {
              frameRate = 30;
            }

            (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
              error: Error()
            }), StorageManager) : StorageManager).instance.setGlobalData("frameRate", frameRate);
          }

          console.log("###frameRate", frameRate);
          game.frameRate = frameRate;
          PhysicsSystem.instance.fixedTimeStep = 1 / frameRate; //@ts-ignore

          if (window.cocosAnalytics) {
            //@ts-ignore
            window.cocosAnalytics.init({
              appID: "699861599",
              // 游戏ID
              version: '1.0.0',
              // 游戏/应用版本号
              storeID: sys.platform.toString(),
              // 分发渠道
              engine: "cocos" // 游戏引擎

            });
          }

          (_crd && LocalConfig === void 0 ? (_reportPossibleCrUseOfLocalConfig({
            error: Error()
          }), LocalConfig) : LocalConfig).instance.loadConfig(() => {
            (_crd && wxAdapter === void 0 ? (_reportPossibleCrUseOfwxAdapter({
              error: Error()
            }), wxAdapter) : wxAdapter).shareGame((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).GAME_NAME_CH, "");

            this._loadFinish();
          });
          director.addPersistRootNode(this.audioNode);
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.init(this.audioNode);
        }

        _loadFinish() {
          this.scheduleOnce(() => {
            (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
              error: Error()
            }), UIManager) : UIManager).instance.showDialog("choose/choose", [], () => {
              var _find;

              (_crd && FightManager === void 0 ? (_reportPossibleCrUseOfFightManager({
                error: Error()
              }), FightManager) : FightManager).isGameInit = true;
              (_find = find("CanvasLogin")) == null || _find.destroy();
              console.log("###开屏界面展示时长", Date.now() - (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).LOGIN_TIME);
            });
          }, this._minLoadDuration);
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "audioNode", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=f86daf7ed9939a19368a0447637a30488ec11146.js.map