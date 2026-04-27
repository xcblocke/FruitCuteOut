System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7", "__unresolved_8", "__unresolved_9"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, PoolManager, Util, AudioManager, constant, EffectManager, _decorator, Component, Node, SpriteFrame, LabelComponent, SpriteComponent, Prefab, view, UITransform, find, AnimationComponent, UIOpacityComponent, ParticleSystemComponent, profiler, resourceUtil, ClientEvent, UIManager, i18n, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _crd, ccclass, property, FightUI;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfPoolManager(extras) {
    _reporterNs.report("PoolManager", "./../../framework/poolManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUtil(extras) {
    _reporterNs.report("Util", "./../../framework/util", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAudioManager(extras) {
    _reporterNs.report("AudioManager", "./../../framework/audioManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfconstant(extras) {
    _reporterNs.report("constant", "./../../framework/constant", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEffectManager(extras) {
    _reporterNs.report("EffectManager", "./../../fight/effectManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfFightManager(extras) {
    _reporterNs.report("FightManager", "../../fight/fightManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfresourceUtil(extras) {
    _reporterNs.report("resourceUtil", "../../framework/resourceUtil", _context.meta, extras);
  }

  function _reportPossibleCrUseOfClientEvent(extras) {
    _reporterNs.report("ClientEvent", "../../framework/clientEvent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUIManager(extras) {
    _reporterNs.report("UIManager", "../../framework/uiManager", _context.meta, extras);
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
      SpriteFrame = _cc.SpriteFrame;
      LabelComponent = _cc.LabelComponent;
      SpriteComponent = _cc.SpriteComponent;
      Prefab = _cc.Prefab;
      view = _cc.view;
      UITransform = _cc.UITransform;
      find = _cc.find;
      AnimationComponent = _cc.AnimationComponent;
      UIOpacityComponent = _cc.UIOpacityComponent;
      ParticleSystemComponent = _cc.ParticleSystemComponent;
      profiler = _cc.profiler;
    }, function (_unresolved_2) {
      PoolManager = _unresolved_2.PoolManager;
    }, function (_unresolved_3) {
      Util = _unresolved_3.Util;
    }, function (_unresolved_4) {
      AudioManager = _unresolved_4.AudioManager;
    }, function (_unresolved_5) {
      constant = _unresolved_5.constant;
    }, function (_unresolved_6) {
      EffectManager = _unresolved_6.EffectManager;
    }, function (_unresolved_7) {
      resourceUtil = _unresolved_7.resourceUtil;
    }, function (_unresolved_8) {
      ClientEvent = _unresolved_8.ClientEvent;
    }, function (_unresolved_9) {
      UIManager = _unresolved_9.UIManager;
    }, function (_unresolved_10) {
      i18n = _unresolved_10;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "1b432mxIV5JjYmyA05APPcw", "fightUI", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'SpriteFrame', 'LabelComponent', 'SpriteComponent', 'Vec3', 'Prefab', 'view', 'UITransform', 'find', 'AnimationComponent', 'UIOpacityComponent', 'ParticleSystemComponent', 'profiler']);

      ({
        ccclass,
        property
      } = _decorator); //战斗界面脚本

      _export("FightUI", FightUI = (_dec = ccclass('FightUI'), _dec2 = property(SpriteFrame), _dec3 = property(SpriteFrame), _dec4 = property(Node), _dec5 = property(Node), _dec6 = property(LabelComponent), _dec7 = property(LabelComponent), _dec8 = property(Prefab), _dec9 = property(SpriteComponent), _dec10 = property([SpriteFrame]), _dec11 = property(Node), _dec(_class = (_class2 = class FightUI extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "sfHeartActive", _descriptor, this);

          //红色爱心
          _initializerDefineProperty(this, "sfHeartDisable", _descriptor2, this);

          //灰色爱心
          _initializerDefineProperty(this, "ndTimer", _descriptor3, this);

          //时钟节点
          _initializerDefineProperty(this, "ndHeart", _descriptor4, this);

          //爱心列表节点
          _initializerDefineProperty(this, "lbScore", _descriptor5, this);

          //分数文本组件
          _initializerDefineProperty(this, "lbTime", _descriptor6, this);

          //定时器文本
          _initializerDefineProperty(this, "pfHeartBreak", _descriptor7, this);

          //爱心破碎预制体
          _initializerDefineProperty(this, "spCountdown", _descriptor8, this);

          //倒计时精灵组件
          _initializerDefineProperty(this, "sfCountdown", _descriptor9, this);

          //倒计时321图片数组
          _initializerDefineProperty(this, "ndBtnPause", _descriptor10, this);

          //暂停按钮
          this._gameScore = 0;
          //游戏分数
          this._raiseTime = 0;
          //累计时间
          this._updateInterval = 1;
          //更新的间隔为1秒
          this._gameTime = 0;
          //游戏进行到第几秒
          this._gameMode = (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_MODE.ENDLESS;
          //游戏模式
          this._isGameStart = false;
          //游戏是否开始
          this._isGamePause = false;
          //游戏是否暂停
          this._isGameStop = false;
          //游戏是否暂停
          this._isGameEnd = false;
          //游戏是否结束
          this._heartNum = 5;
          //爱心数量   
          this._scriptFightManager = null;
          //脚本
          this._durianEnterTime = 0;
          //榴莲在第几秒飞入屏幕
          this._arrNdHeartBreak = [];
          //破碎爱心节点数组
          this._debugClickTimes = 0;
          //点击调试次数
          this._debugTimer = null;
        }

        //调试定时器
        start() {// Your initialization goes here.
        }

        onEnable() {
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_SETTLEMENT_SHOW, this._onSettlementShow, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GET_SCORE, this._onGetScore, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_END, this._onGameEnd, this);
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
        }

        onDisable() {
          //回收爱心
          while (this._arrNdHeartBreak.length) {
            var node = this._arrNdHeartBreak.shift();

            (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.putNode(node);
          }

          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_SETTLEMENT_SHOW, this._onSettlementShow, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GET_SCORE, this._onGetScore, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_END, this._onGameEnd, this);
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
        }
        /**
         * 展示界面
         * @param scriptFighterManager 脚本
         * @param gameMode 游戏模式
         */


        show(scriptFighterManager, gameMode) {
          var _this$spCountdown$nod;

          i18n.updateSceneRenderers();
          this._scriptFightManager = scriptFighterManager;
          this._isGameStart = false;
          this._isGamePause = false;
          this._isGameStop = false;
          this._durianEnterTime = (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).DURIAN_FIRST_TIME;
          this._gameMode = gameMode;
          this.ndBtnPause.active = true; //根据模式展示不同风格的UI

          if (gameMode == (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_MODE.ENDLESS) {
            this.ndHeart.active = true;
            var children = this.ndHeart.children;
            children.forEach(item => {
              var ndHeart = item.getChildByName('heart');
              var aniCom = ndHeart.getComponent(AnimationComponent);
              aniCom.stop();
              var opacityCom = ndHeart.getComponent(UIOpacityComponent);
              opacityCom.opacity = 255;
              var ndHeartHide = item.getChildByName('heartHide');
              ndHeartHide.active = false;
            });
            this._heartNum = 5;
            this.ndTimer.active = false;
          } else if (gameMode === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_MODE.LIMIT_TIME) {
            this.ndHeart.active = false;
            this.ndTimer.active = true;
          }

          this._gameScore = 0; //设置-3是为了依次展示321倒计时

          this._gameTime = -3;
          var ndParent = this.spCountdown.node.parent;
          ndParent.active = true;
          this.spCountdown.spriteFrame = this.sfCountdown[-this._gameTime - 1];
          (_this$spCountdown$nod = this.spCountdown.node.getComponent(AnimationComponent)) == null || _this$spCountdown$nod.play();
          this._isGameStart = true;
          this.lbScore.string = this._gameScore + '';
          this.lbTime.string = (_crd && Util === void 0 ? (_reportPossibleCrUseOfUtil({
            error: Error()
          }), Util) : Util).formatDate(new Date((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LIMIT_TIME * 1000), 'mm:ss');
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.stopAll();
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.playMusic((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).AUDIO_SOUND.GAME_BGM, true);
        }
        /**
         * 如果游戏暂停则展示选择界面，否则选择结算界面
         */


        _onSettlementShow() {
          if (this._isGameStop) {
            (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
              error: Error()
            }), UIManager) : UIManager).instance.showDialog('choose/choose');
          } else if (this._isGameEnd) {
            (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
              error: Error()
            }), UIManager) : UIManager).instance.showDialog('settlement/settlement', [this._gameScore]);
          }

          (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
            error: Error()
          }), UIManager) : UIManager).instance.hideDialog("pause/pause");
          (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
            error: Error()
          }), UIManager) : UIManager).instance.hideDialog('fightUI/fightUI');
        }
        /**
         * 根据分数展示对应的得分提示
         * @param score 分数
         * @param scoreType 分数类型
         * @param pos 提示的位置
         * @returns 
         */


        _onGetScore(score, scoreType, pos) {
          if (scoreType === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).SCORE_TYPE.HIT_SPECIAL) {
            (_crd && EffectManager === void 0 ? (_reportPossibleCrUseOfEffectManager({
              error: Error()
            }), EffectManager) : EffectManager).instance.showFightTips((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).TIP_TYPE.SPECIAL_HIT_EXPLODE, score, pos);
            return;
          } //加分


          if (this._gameMode !== (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_MODE.ENDLESS || scoreType !== (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).SCORE_TYPE.BOMB) this._gameScore += score;
          if (this._gameScore < 0) this._gameScore = 0;
          this.lbScore.string = this._gameScore + ''; //如果是无尽模式，在没击中水果或者击中炸弹且当前爱心数量大于0的情况下

          if (this._gameMode === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_MODE.ENDLESS && (scoreType === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).SCORE_TYPE.NO_HIT_FRUIT || scoreType === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).SCORE_TYPE.BOMB) && this._heartNum > 0) {
            this._heartNum--;

            var ndHeart = this.ndHeart.children[this._heartNum].getChildByName("heart");

            var ndHeartHide = this.ndHeart.children[this._heartNum].getChildByName("heartHide");

            var aniCom = ndHeart.getComponent(AnimationComponent); //隐藏爱心

            aniCom == null || aniCom.play();
            ndHeartHide.active = true;

            if (this._heartNum < 1) {
              this._playBoom('heartBoom/heartBoom01', () => {
                (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
                  error: Error()
                }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                  error: Error()
                }), constant) : constant).EVENT_NAME.ON_GAME_END);
              });
            }

            if (scoreType === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).SCORE_TYPE.BOMB) return; //界面底部出现一个破碎爱心图标，位置x等于物品离开屏幕时候的x值

            var ndHeartBreak = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.getNode(this.pfHeartBreak, find("Canvas"));

            this._arrNdHeartBreak.push(ndHeartBreak);

            var UICom = ndHeartBreak.getComponent(UITransform);
            ndHeartBreak.setPosition(pos.x, -view.getDesignResolutionSize().height / 2 + UICom.height / 2, 0);
            this.scheduleOnce(() => {
              (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                error: Error()
              }), PoolManager) : PoolManager).instance.putNode(ndHeartBreak);

              this._arrNdHeartBreak.shift();
            }, 1);
          }

          if (scoreType === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).SCORE_TYPE.HIT_COMBO) {
            //连击
            (_crd && EffectManager === void 0 ? (_reportPossibleCrUseOfEffectManager({
              error: Error()
            }), EffectManager) : EffectManager).instance.showFightTips((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).TIP_TYPE.MORE_HIT, score, pos);

            if (score >= 3) {
              var index = score < 6 ? score : score >= 6 ? 6 : score;
              (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
                error: Error()
              }), AudioManager) : AudioManager).instance.playSound("" + (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).AUDIO_SOUND.HIT + index, false);
            }
          } else if (scoreType === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).SCORE_TYPE.PRECISE_HIT) {
            //精准击中
            (_crd && EffectManager === void 0 ? (_reportPossibleCrUseOfEffectManager({
              error: Error()
            }), EffectManager) : EffectManager).instance.showFightTips((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).TIP_TYPE.ACCURATE_HIT, score, pos);
          } else if (scoreType === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).SCORE_TYPE.BOMB && this._gameMode === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_MODE.LIMIT_TIME) {
            //限时模式下击中炸弹
            (_crd && EffectManager === void 0 ? (_reportPossibleCrUseOfEffectManager({
              error: Error()
            }), EffectManager) : EffectManager).instance.showFightTips((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).TIP_TYPE.BOMB_HIT, score, pos);
          }
        }
        /**
         * 监听游戏结束
         */


        _onGameEnd() {
          this._isGameStart = false;
          this._isGamePause = false;
          this._isGameEnd = true;
        }
        /**
         * 监听游戏恢复
         */


        _onGameResume() {
          this._isGamePause = false;

          if (!this.ndBtnPause.active) {
            this.ndBtnPause.active = true;
          }
        }
        /**
         * 监听游戏停止
         */


        _onGameStop() {
          this._isGameStart = false;
          this._isGamePause = false;
          this._isGameStop = true;
        }
        /**
         * 点击暂停按钮
         * @returns 
         */


        onPauseBtnClick() {
          if (this._isGamePause || !this._isGameStart || this._isGameStop) return;
          this._isGamePause = true;
          this.ndBtnPause.active = false;
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_PAUSE);
          (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
            error: Error()
          }), UIManager) : UIManager).instance.showDialog('pause/pause');
        }
        /**
         * 播放爆炸特效（爱心或者时钟）
         * @param path 资源路径
         * @param callback 回调函数
         */


        _playBoom(path, callback) {
          (_crd && resourceUtil === void 0 ? (_reportPossibleCrUseOfresourceUtil({
            error: Error()
          }), resourceUtil) : resourceUtil).getEffect(path, (err, pf) => {
            var ndEffect = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.getNode(pf, find('fightManager'));
            callback && callback();
            var aniCom = ndEffect.getComponent(AnimationComponent);
            aniCom == null || aniCom.play();
            aniCom == null || aniCom.once(AnimationComponent.EventType.FINISHED, () => {
              (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                error: Error()
              }), PoolManager) : PoolManager).instance.putNode(ndEffect); //清空fightManager节点

              var ndFightManager = find('fightManager');

              while (ndFightManager.children.length) {
                (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                  error: Error()
                }), PoolManager) : PoolManager).instance.putNode(ndFightManager == null ? void 0 : ndFightManager.children[0]);
              }
            });
            var arrParticle = ndEffect.getComponentsInChildren(ParticleSystemComponent);
            arrParticle.forEach(item => {
              item == null || item.clear();
              item == null || item.stop();
              item == null || item.play();
              item.simulationSpeed = this._scriptFightManager.gameSpeed;
            });
          });
        }
        /**
         * 1秒内点击右上角钻石3次出现调试信息
         */


        onBtnDebugClick() {
          var cb = () => {
            this._debugClickTimes = 0;
            clearTimeout(this._debugTimer);
            this._debugTimer = null;
          };

          if (!this._debugTimer) {
            this._debugTimer = setTimeout(() => {
              cb();
            }, 1000);
          }

          this._debugClickTimes += 1;

          if (this._debugClickTimes > 2 && !profiler.isShowingStats()) {
            profiler.showStats();
            cb();
          } else if (profiler.isShowingStats()) {
            profiler.hideStats();
          }
        }

        update(deltaTime) {
          if (!this._isGameStart || this._isGamePause) {
            return;
          }

          this._raiseTime += deltaTime * this._scriptFightManager.gameSpeed; //每隔一段时间去检查

          if (this._raiseTime < this._updateInterval) {
            return;
          }

          this._raiseTime = 0;
          this._gameTime++; //刷新榴莲下次进入屏幕的时间

          if (this._durianEnterTime < this._gameTime) {
            this._durianEnterTime += (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).DURIAN_NEXT_TIME;
            (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
              error: Error()
            }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).EVENT_NAME.ON_DURIAN_ENTER);
          } //根据当前游戏累计时长设置增加对应游戏难度


          if (this._scriptFightManager.difficulty <= (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_DIFFICULTY.length && (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_DIFFICULTY[this._scriptFightManager.difficulty - 1] < this._gameTime) {
            this._scriptFightManager.difficulty++;
          }

          var ndCountDownParent = this.spCountdown.node.parent; //依次展示321动画，结束后隐藏该节点

          if (this._gameTime < 0) {
            var _this$spCountdown$nod2;

            ndCountDownParent.active = true;
            this.spCountdown.spriteFrame = this.sfCountdown[-this._gameTime - 1];
            (_this$spCountdown$nod2 = this.spCountdown.node.getComponent(AnimationComponent)) == null || _this$spCountdown$nod2.play();
          } else if (this._gameTime === 0) {
            ndCountDownParent.active = false;
          }

          if (this._gameMode !== (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_MODE.LIMIT_TIME) return; //更新左上角倒计时

          var gameTime = this._gameTime > 0 ? this._gameTime : 0;
          this.lbTime.string = (_crd && Util === void 0 ? (_reportPossibleCrUseOfUtil({
            error: Error()
          }), Util) : Util).formatDate(new Date(((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LIMIT_TIME - gameTime) * 1000), 'mm:ss'); //倒计时还有3秒时每隔1秒播放一次音效

          var countdown = (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LIMIT_TIME - this._gameTime;

          if (countdown === 3 || countdown === 2 || countdown === 1) {
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.COUNTDOWN);
          } else if (countdown === 0) {
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.TIME_OVER);
          } //播放时钟爆炸特效


          if (this._gameTime >= (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LIMIT_TIME) {
            this._playBoom('clockBoom/clockBoom01', () => {
              (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
                error: Error()
              }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).EVENT_NAME.ON_GAME_END);
            });
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "sfHeartActive", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "sfHeartDisable", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "ndTimer", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "ndHeart", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "lbScore", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "lbTime", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "pfHeartBreak", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "spCountdown", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "sfCountdown", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "ndBtnPause", [_dec11], {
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
//# sourceMappingURL=804ab60f881206dd3ee2ebca78e464191f9ec8c8.js.map