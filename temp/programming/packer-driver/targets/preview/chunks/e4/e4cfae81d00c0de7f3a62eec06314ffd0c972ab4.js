System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7", "__unresolved_8"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Fruit, _decorator, Component, Vec3, CameraComponent, math, director, AnimationComponent, ParticleSystemComponent, AnimationClip, find, screen, ClientEvent, constant, LocalConfig, PoolManager, resourceUtil, UIManager, Util, _dec, _dec2, _class, _class2, _descriptor, _class3, _crd, ccclass, property, FightManager;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfFruit(extras) {
    _reporterNs.report("Fruit", "./fruit", _context.meta, extras);
  }

  function _reportPossibleCrUseOfClientEvent(extras) {
    _reporterNs.report("ClientEvent", "../framework/clientEvent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfconstant(extras) {
    _reporterNs.report("constant", "../framework/constant", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLocalConfig(extras) {
    _reporterNs.report("LocalConfig", "../framework/localConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPoolManager(extras) {
    _reporterNs.report("PoolManager", "../framework/poolManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfresourceUtil(extras) {
    _reporterNs.report("resourceUtil", "../framework/resourceUtil", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUIManager(extras) {
    _reporterNs.report("UIManager", "../framework/uiManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUtil(extras) {
    _reporterNs.report("Util", "../framework/util", _context.meta, extras);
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
      Vec3 = _cc.Vec3;
      CameraComponent = _cc.CameraComponent;
      math = _cc.math;
      director = _cc.director;
      AnimationComponent = _cc.AnimationComponent;
      ParticleSystemComponent = _cc.ParticleSystemComponent;
      AnimationClip = _cc.AnimationClip;
      find = _cc.find;
      screen = _cc.screen;
    }, function (_unresolved_2) {
      Fruit = _unresolved_2.Fruit;
    }, function (_unresolved_3) {
      ClientEvent = _unresolved_3.ClientEvent;
    }, function (_unresolved_4) {
      constant = _unresolved_4.constant;
    }, function (_unresolved_5) {
      LocalConfig = _unresolved_5.LocalConfig;
    }, function (_unresolved_6) {
      PoolManager = _unresolved_6.PoolManager;
    }, function (_unresolved_7) {
      resourceUtil = _unresolved_7.resourceUtil;
    }, function (_unresolved_8) {
      UIManager = _unresolved_8.UIManager;
    }, function (_unresolved_9) {
      Util = _unresolved_9.Util;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "a324abLZD1K75gGUXdHlsNX", "fightManager", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Vec3', 'AnimationState', 'Prefab', 'CameraComponent', 'view', 'math', 'director', 'AnimationComponent', 'ParticleSystemComponent', 'AnimationClip', 'find', 'screen']);

      ({
        ccclass,
        property
      } = _decorator); //战斗管理脚本

      _export("FightManager", FightManager = (_dec = ccclass('FightManager'), _dec2 = property(CameraComponent), _dec(_class = (_class2 = (_class3 = class FightManager extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "cameraCom", _descriptor, this);

          //相机组件
          this.isGameEnd = false;
          //游戏是否结束
          this.isGameStart = false;
          //游戏是否开始
          this.isGamePause = false;
          //游戏是否结束
          this.gameSpeed = 1;
          //游戏速度
          this.fruitZ = {};
          //包含当前创建的物品（水果、炸弹）
          this.difficulty = 0;
          //游戏是否初始化
          this._updateInterval = 0;
          //水果间隔多久展示
          this._queue = [];
          //子片段数组（fragment.csv中的某行）
          this._currentFragmentInfo = null;
          //当前子片段信息
          this._gameType = (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_MODE.ENDLESS;
          //游戏类型
          this._lastGameSpeed = 0;
          //记录游戏暂停时的游戏速度
          this._updateTimer = 0;
          //累计时间
          this._screenPos = new Vec3();
        }

        //屏幕坐标
        start() {// Your initialization goes here.
        }

        onEnable() {
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_START, this._gameStart, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_END, this._onGameEnd, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_PAUSE, this._onGamePause, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_RESUME, this._onGameResume, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_STOP, this._onGameStop, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_DURIAN_ENTER, this._onDurianEnter, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_SPEED_CHANGE, this._onGameSpeedChange, this);
        }

        onDisable() {
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_START, this._gameStart, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_END, this._onGameEnd, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_PAUSE, this._onGamePause, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_RESUME, this._onGameResume, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_STOP, this._onGameStop, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_DURIAN_ENTER, this._onDurianEnter, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_SPEED_CHANGE, this._onGameSpeedChange, this);
        }
        /**
         * 游戏开始
         * @param gameType 
         */


        _gameStart(gameType) {
          this._gameType = gameType;
          this.gameSpeed = 1;
          this.isGamePause = false;
          this.isGameStart = true;
          this.isGameEnd = false;
          (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
            error: Error()
          }), UIManager) : UIManager).instance.showDialog('fightUI/fightUI', [this, this._gameType]);
          this.difficulty = 1;

          this._getFragment();
        }
        /**
         * 获取片段
         * @returns 
         */


        _getFragment() {
          this._updateTimer = 0;
          this._updateInterval = 0; //根据难度获取对应片段

          var dictFragment = (_crd && LocalConfig === void 0 ? (_reportPossibleCrUseOfLocalConfig({
            error: Error()
          }), LocalConfig) : LocalConfig).instance.getAllFragmentByDifficulty(this.difficulty);
          var arr = Object.keys(dictFragment); //如果获取不到则降低难度

          if (!arr.length) {
            this.difficulty--;

            this._getFragment();

            return;
          }

          var random = (_crd && Util === void 0 ? (_reportPossibleCrUseOfUtil({
            error: Error()
          }), Util) : Util).getRandomInt(0, arr.length - 1);
          this._queue = dictFragment[arr[random]]; //从小到大

          this._queue.sort((a, b) => {
            return parseInt(a.ID) - parseInt(b.ID);
          });

          this._getFragmentItem();
        }
        /**
         * 获取子片段
         */


        _getFragmentItem() {
          this._currentFragmentInfo = this._queue[0];
          this._updateInterval = this._currentFragmentInfo.time;
        }
        /**
         * 从屏幕下方往上丢出一个物品（水果、道具、炸弹等）
         * @returns 
         */


        _throwFragmentItem() {
          if (!this._queue.length) {
            this._getFragment();

            return;
          }

          this._createItem(this._currentFragmentInfo); //更新片段


          this._queue.shift();

          if (this._queue.length) this._getFragmentItem();
        }
        /**
         * 监听游戏结束
         */


        _onGameEnd() {
          this.isGameStart = false;
          this.isGamePause = false;
          this.isGameEnd = true;
        }
        /**
         * 监听游戏暂停
         * @returns 
         */


        _onGamePause() {
          var _director$getScene, _director$getScene2;

          if (!this.isGameStart) return;
          this.isGamePause = true;
          this._lastGameSpeed = this.gameSpeed;
          this.gameSpeed = 1 / 100000000;
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_SPEED_CHANGE, this.gameSpeed); //暂停场景内动画播放

          var arrAni = (_director$getScene = director.getScene()) == null ? void 0 : _director$getScene.getComponentsInChildren(AnimationComponent);
          arrAni.forEach(element => {
            element.pause();
          }); //降低场景内粒子播放速度

          var arrParticle = (_director$getScene2 = director.getScene()) == null ? void 0 : _director$getScene2.getComponentsInChildren(ParticleSystemComponent);
          arrParticle.forEach(element => {
            element.simulationSpeed = this.gameSpeed;
          });
        }
        /**
         * 监听游戏恢复
         * @returns 
         */


        _onGameResume() {
          var _director$getScene3, _director$getScene4;

          if (!this.isGamePause) return;
          this.isGamePause = false;
          this.gameSpeed = this._lastGameSpeed;
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_SPEED_CHANGE, 1 / this._lastGameSpeed); //恢复场景内动画播放

          var arrAni = (_director$getScene3 = director.getScene()) == null ? void 0 : _director$getScene3.getComponentsInChildren(AnimationComponent);
          arrAni.forEach(element => {
            element.resume();
          }); //更新场景内粒子播放速度

          var arrParticle = (_director$getScene4 = director.getScene()) == null ? void 0 : _director$getScene4.getComponentsInChildren(ParticleSystemComponent);
          arrParticle.forEach(element => {
            element.simulationSpeed = this.gameSpeed;
          });
        }
        /**
         * 监听游戏停止
         */


        _onGameStop() {
          var _this$cameraCom, _find;

          this._onGameResume();

          this._onGameEnd(); //回收所有子节点


          while (this.node.children.length) {
            (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.putNode(this.node.children[0]);
          } //重置相机


          (_this$cameraCom = this.cameraCom) == null || (_this$cameraCom = _this$cameraCom.node.parent) == null || _this$cameraCom.setWorldPosition(0, 0, 0);

          if (this.cameraCom.fov === 30) {
            var _this$cameraCom2;

            var aniCom = (_this$cameraCom2 = this.cameraCom) == null ? void 0 : _this$cameraCom2.node.getComponent(AnimationComponent);
            aniCom == null || aniCom.stop();
            var state = aniCom == null ? void 0 : aniCom.getState('camera01');
            state.wrapMode = AnimationClip.WrapMode.Reverse;
            aniCom == null || aniCom.play();
          } //回收特效节点


          (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
            error: Error()
          }), PoolManager) : PoolManager).instance.putNode((_find = find('Canvas')) == null ? void 0 : _find.getChildByName('specialHit'));
        }
        /**
         * 监听榴莲飞入
         */


        _onDurianEnter() {
          //榴莲数据
          var durianInfo = {
            positionX: -500,
            forceX: 100,
            forceY: 160,
            fruitId: 1007
          }; //实际视图大小和设计分辨率比例

          var radio = screen.windowSize.width / (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).DESIGN_RESOLUTION.WIDTH > 3 ? 3 : screen.windowSize.width / (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).DESIGN_RESOLUTION.WIDTH;
          durianInfo.forceX = 100 * radio; //默认初始为屏幕左边往左500的位置，随即判断如果大于0.5则为屏幕右边往右500的位置

          if (math.random() > 0.5) {
            durianInfo.positionX = (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).DESIGN_RESOLUTION.WIDTH - durianInfo.positionX;
          }

          this._createItem(durianInfo);
        }
        /**
         * 根据子片段生成对应物品
         * @param fragmentInfo 
         */


        _createItem(fragmentInfo) {
          var fruitInfo;

          if (fragmentInfo.fruitId === -1) {
            //普通水果
            var arr = (_crd && LocalConfig === void 0 ? (_reportPossibleCrUseOfLocalConfig({
              error: Error()
            }), LocalConfig) : LocalConfig).instance.queryAll('fruit', 'type', 0);
            var i = (_crd && Util === void 0 ? (_reportPossibleCrUseOfUtil({
              error: Error()
            }), Util) : Util).getRandomInt(0, Object.keys(arr).length - 1);
            fruitInfo = arr[Object.keys(arr)[i]];
          } else {
            //其他物品
            fruitInfo = (_crd && LocalConfig === void 0 ? (_reportPossibleCrUseOfLocalConfig({
              error: Error()
            }), LocalConfig) : LocalConfig).instance.queryByID('fruit', fragmentInfo.fruitId);
          } //实际视图大小和设计分辨率比例


          var ratio = (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).DESIGN_RESOLUTION.WIDTH / screen.windowSize.width;
          var x = fragmentInfo.positionX / ratio;
          var z = 0; //如果有物品，则z往上加

          while (!(typeof this.fruitZ[z] === 'undefined' || this.fruitZ[z] == null || this.fruitZ[z].name && this.fruitZ[z].parent === null)) {
            z += (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).INTERVAL_PER_LAYER_DISTANCE;
          } //如果是特殊水果则z为负


          var fruitType = fruitInfo.type;

          if (fruitType === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).FRUIT_TYPE.SPECIAL) {
            z = -(_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).INTERVAL_PER_LAYER_DISTANCE;
          } //设置屏幕坐标，z越大离相机越远


          this._screenPos.set(x, -100 / ratio, (1 + z) / (this.cameraCom.far - this.cameraCom.near)); //物品世界坐标


          var worPos = new Vec3();
          this.cameraCom.screenToWorld(this._screenPos, worPos); // console.log("screenPos.z", (1 + z) / (1000 - 1), "z: ", z, "worPos", worPos);

          this.fruitZ[z] = 1;
          (_crd && resourceUtil === void 0 ? (_reportPossibleCrUseOfresourceUtil({
            error: Error()
          }), resourceUtil) : resourceUtil).getFruit(fruitInfo.prefab, (err, pf) => {
            var ndFruit = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.getNode(pf, this.node);
            this.fruitZ[z] = ndFruit;
            ndFruit.setWorldPosition(worPos);
            var scriptFruit = ndFruit.getComponent(_crd && Fruit === void 0 ? (_reportPossibleCrUseOfFruit({
              error: Error()
            }), Fruit) : Fruit);
            scriptFruit.show(this, fragmentInfo, fruitInfo);
          });
        }
        /**
         * 更新fightManger节点下的动画和粒子播放速度
         * @param speed 速度
         */


        _onGameSpeedChange(speed) {
          var arrAni = this.node.getComponentsInChildren(AnimationComponent);
          arrAni.forEach(element => {
            var _element$defaultClip;

            var aniName = element == null || (_element$defaultClip = element.defaultClip) == null ? void 0 : _element$defaultClip.name;

            if (aniName) {
              var aniState = element.getState(aniName);
              aniState.speed = speed;
            }
          });
          var arrParticle = this.node.getComponentsInChildren(ParticleSystemComponent);
          arrParticle.forEach(element => {
            element.simulationSpeed = speed;
          });
        }

        update(deltaTime) {
          if (!this.isGameStart) {
            if (this.isGameEnd && this.node.children.length < 1) {
              this.isGameEnd = false;
              (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
                error: Error()
              }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).EVENT_NAME.ON_SETTLEMENT_SHOW);
            }

            return;
          }

          if (this.isGamePause) return; // console.log(this.updateTimer);
          // console.log(this.updateInterval);

          this._updateTimer += deltaTime * this.gameSpeed; //达到目标时间间隔，则从屏幕底下往上扔出一个水果

          if (this._updateTimer < this._updateInterval) {
            return;
          }

          this._throwFragmentItem();
        }

      }, _class3.isGameInit = false, _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "cameraCom", [_dec2], {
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
//# sourceMappingURL=e4cfae81d00c0de7f3a62eec06314ffd0c972ab4.js.map