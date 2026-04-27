System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7", "__unresolved_8"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, SpriteFrame, SpriteComponent, AnimationComponent, Prefab, ColliderComponent, find, UITransform, view, Util, UIManager, PoolManager, ClientEvent, AudioManager, constant, NumScroll, i18n, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _dec15, _dec16, _dec17, _dec18, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14, _descriptor15, _descriptor16, _descriptor17, _crd, ccclass, property, Settlement;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfUtil(extras) {
    _reporterNs.report("Util", "./../../framework/util", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUIManager(extras) {
    _reporterNs.report("UIManager", "./../../framework/uiManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPoolManager(extras) {
    _reporterNs.report("PoolManager", "./../../framework/poolManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfClientEvent(extras) {
    _reporterNs.report("ClientEvent", "./../../framework/clientEvent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAudioManager(extras) {
    _reporterNs.report("AudioManager", "../../framework/audioManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfconstant(extras) {
    _reporterNs.report("constant", "../../framework/constant", _context.meta, extras);
  }

  function _reportPossibleCrUseOfNumScroll(extras) {
    _reporterNs.report("NumScroll", "./numScroll", _context.meta, extras);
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
      SpriteComponent = _cc.SpriteComponent;
      AnimationComponent = _cc.AnimationComponent;
      Prefab = _cc.Prefab;
      ColliderComponent = _cc.ColliderComponent;
      find = _cc.find;
      UITransform = _cc.UITransform;
      view = _cc.view;
    }, function (_unresolved_2) {
      Util = _unresolved_2.Util;
    }, function (_unresolved_3) {
      UIManager = _unresolved_3.UIManager;
    }, function (_unresolved_4) {
      PoolManager = _unresolved_4.PoolManager;
    }, function (_unresolved_5) {
      ClientEvent = _unresolved_5.ClientEvent;
    }, function (_unresolved_6) {
      AudioManager = _unresolved_6.AudioManager;
    }, function (_unresolved_7) {
      constant = _unresolved_7.constant;
    }, function (_unresolved_8) {
      NumScroll = _unresolved_8.NumScroll;
    }, function (_unresolved_9) {
      i18n = _unresolved_9;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "c54afsh9MlE87keVAdYBwTV", "settlement", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'SpriteFrame', 'SpriteComponent', 'AnimationComponent', 'Prefab', 'ColliderComponent', 'find', 'UITransform', 'view']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("Settlement", Settlement = (_dec = ccclass('Settlement'), _dec2 = property(AnimationComponent), _dec3 = property(Node), _dec4 = property(Node), _dec5 = property(Prefab), _dec6 = property(Node), _dec7 = property(Node), _dec8 = property(Node), _dec9 = property(Prefab), _dec10 = property(Prefab), _dec11 = property(SpriteFrame), _dec12 = property(SpriteFrame), _dec13 = property(SpriteComponent), _dec14 = property(AnimationComponent), _dec15 = property(AnimationComponent), _dec16 = property(AnimationComponent), _dec17 = property(AnimationComponent), _dec18 = property(UITransform), _dec(_class = (_class2 = class Settlement extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "aniScore", _descriptor, this);

          //分数动画
          _initializerDefineProperty(this, "ndScore", _descriptor2, this);

          //分数节点
          _initializerDefineProperty(this, "ndNumParent", _descriptor3, this);

          //文字父节点
          _initializerDefineProperty(this, "pfNumScroll", _descriptor4, this);

          //文字滚动预制体
          _initializerDefineProperty(this, "ndBtnEndLess", _descriptor5, this);

          //无限模式UI节点
          _initializerDefineProperty(this, "ndBtnLimitTime", _descriptor6, this);

          //限时模式UI节点
          _initializerDefineProperty(this, "ndTitle", _descriptor7, this);

          //标题节点
          _initializerDefineProperty(this, "pfEndless", _descriptor8, this);

          //无限模式预制体
          _initializerDefineProperty(this, "pfLimitTime", _descriptor9, this);

          //限时模式预制体
          _initializerDefineProperty(this, "sfCloseAudio", _descriptor10, this);

          //关闭音效图标
          _initializerDefineProperty(this, "sfOpenAudio", _descriptor11, this);

          //开启音效图标
          _initializerDefineProperty(this, "spIcon", _descriptor12, this);

          //图标组件
          _initializerDefineProperty(this, "aniChoose", _descriptor13, this);

          //界面动画
          _initializerDefineProperty(this, "aniEndless", _descriptor14, this);

          //无限模式按钮动画
          _initializerDefineProperty(this, "aniLimitTime", _descriptor15, this);

          //限时模式按钮动画
          _initializerDefineProperty(this, "aniSwitch", _descriptor16, this);

          //音效按钮动画
          _initializerDefineProperty(this, "bgUitra", _descriptor17, this);

          //背景图片
          this._ndEndless = null;
          //无限模式按钮节点
          this._ndLimitTime = null;
          //限时模式按钮节点
          this._colliderLimitTime = null;
          this._endlessCollider = null;
          this._scrollOverTimes = 0;
          //需要滚动几次，每个位置的数字一次，比如分数为123，则累计滚动3次
          this._score = 0;
          //分数
          this._isCollider = false;
          //是否点击到了一个碰撞器，防止多次点击
          this._isMusicOpen = false;
        }

        //音效是否开启
        onEnable() {
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.REFRESH_AUDIO_STATE, this._refreshAudioState, this);
        }

        onDisable() {
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.REFRESH_AUDIO_STATE, this._refreshAudioState, this);
        }

        start() {
          this.bgUitra.width = view.getVisibleSize().width;
        }
        /**
         * 展示界面
         * @param score 
         */


        show(score) {
          i18n.updateSceneRenderers();
          this._score = score;
          this.aniScore.stop();
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.stopAll();
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).AUDIO_SOUND.SETTLEMENT);
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).AUDIO_SOUND.SETTLEMENT_SCORE, true);
          this.aniSwitch.play();
          this.ndBtnEndLess.active = false;
          this.ndBtnLimitTime.active = false;
          this.ndTitle.active = false;
          this.ndScore.setScale(1.5, 1.5, 1.5);
          this.ndScore.setPosition(0, 0, 0);

          this._showScroll();

          this._isMusicOpen = (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.getAudioSetting(true);
          this.spIcon.spriteFrame = this._isMusicOpen ? this.sfOpenAudio : this.sfCloseAudio;
        }
        /**
         * 注销点击事件，回收节点
         */


        _clearFightManagerNode() {
          this._ndEndless.off('onTrigger', this._onTrigger, this);

          this._ndLimitTime.off('onTrigger', this._onTrigger, this);

          (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
            error: Error()
          }), PoolManager) : PoolManager).instance.putNode(this._ndEndless);
          (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
            error: Error()
          }), PoolManager) : PoolManager).instance.putNode(this._ndLimitTime);
        }
        /**
         * 点击无限模式按钮
         */


        onBtnEndlessClick() {
          this._clearFightManagerNode();

          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_START, (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_MODE.ENDLESS);
          (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
            error: Error()
          }), UIManager) : UIManager).instance.hideDialog('settlement/settlement');
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).AUDIO_SOUND.BTN, false);
        }
        /**
         * 点击限时模式按钮
         */


        onBtnLimitTimeClick() {
          this._clearFightManagerNode();

          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_START, (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_MODE.LIMIT_TIME);
          (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
            error: Error()
          }), UIManager) : UIManager).instance.hideDialog('settlement/settlement');
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).AUDIO_SOUND.BTN, false);
        }

        _showScroll() {
          this._scrollOverTimes = 0;
          this.ndNumParent.children.forEach(item => {
            item && (item.active = false);
          });
          var arrNum = (_crd && Util === void 0 ? (_reportPossibleCrUseOfUtil({
            error: Error()
          }), Util) : Util).numToArray(this._score).reverse();

          for (var i = 0; i < arrNum.length; i++) {
            var ndNumScroll = void 0;

            if (i >= this.ndNumParent.children.length) {
              ndNumScroll = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                error: Error()
              }), PoolManager) : PoolManager).instance.getNode(this.pfNumScroll, this.ndNumParent);
            } else {
              ndNumScroll = this.ndNumParent.children[i];
            }

            ndNumScroll.active = true;
            var scriptNumScroll = ndNumScroll.getComponent(_crd && NumScroll === void 0 ? (_reportPossibleCrUseOfNumScroll({
              error: Error()
            }), NumScroll) : NumScroll);
            var targetNum = arrNum[i];
            scriptNumScroll == null || scriptNumScroll.startScroll(targetNum, i, () => {
              this._checkScrollOver();
            });
          }
        }
        /**
         * 检查各个位子上的数字是否滚动完毕（比如分数为234，效果是三个位置上的数字都滚动，然后从个位往上一个个停止滚动）
         */


        _checkScrollOver() {
          this._scrollOverTimes += 1;

          if (this._scrollOverTimes >= String(this._score).length) {
            this.aniScore.play();
            this.aniScore.once(AnimationComponent.EventType.FINISHED, () => {
              var _this$ndTitle$getComp;

              //加载两个可点击的节点           
              this._ndEndless = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                error: Error()
              }), PoolManager) : PoolManager).instance.getNode(this.pfEndless, find('fightManager'));
              this._ndLimitTime = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                error: Error()
              }), PoolManager) : PoolManager).instance.getNode(this.pfLimitTime, find('fightManager'));

              this._ndEndless.setWorldPosition(-0.7, -0.65, -0.7);

              this._ndLimitTime.setWorldPosition(0.7, -0.65, -0.7);

              this._ndEndless.on('onTrigger', this._onTrigger, this);

              this._ndLimitTime.on('onTrigger', this._onTrigger, this);

              this._endlessCollider = this._ndEndless.getComponent(ColliderComponent);
              this._colliderLimitTime = this._ndLimitTime.getComponent(ColliderComponent);
              this._colliderLimitTime.enabled = true;
              this._endlessCollider.enabled = true;
              this._isCollider = false; //播放动画

              var aniChooseState = this.aniChoose.getState("chooseSettlementIn");
              aniChooseState.time = 0;
              aniChooseState.sample();
              aniChooseState.stop();
              this.aniChoose.play("chooseSettlementIn");
              this.aniEndless.play("chooseBtn07Idle");
              this.aniLimitTime.play("chooseBtn08Idle");
              this.ndBtnEndLess.active = true;
              this.ndBtnLimitTime.active = true;
              (_this$ndTitle$getComp = this.ndTitle.getComponentInChildren(AnimationComponent)) == null || _this$ndTitle$getComp.play();
              this.ndTitle.active = true;
              (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
                error: Error()
              }), AudioManager) : AudioManager).instance.stopSingleSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).AUDIO_SOUND.SETTLEMENT_SCORE);
            });
          }
        }
        /**
         * 节点被点击到后触发
         * @param node 
         * @returns 
         */


        _onTrigger(node) {
          var _this$ndTitle$getComp2;

          if (this._isCollider) return;
          this._isCollider = true;
          var collider = this._endlessCollider;
          var aniName = 'chooseBtn07Click';
          var ani = this.aniEndless;
          var fun = this.onBtnEndlessClick.bind(this);

          if (node.name === this._ndLimitTime.name) {
            aniName = 'chooseBtn08Click';
            ani = this.aniLimitTime;
            fun = this.onBtnLimitTimeClick.bind(this);
            collider = this._colliderLimitTime;
          }

          if (!collider.enabled) return;
          this._colliderLimitTime.enabled = false;
          this._endlessCollider.enabled = false;
          ani.play(aniName);
          this.aniSwitch.play('btnAnimationOut');
          (_this$ndTitle$getComp2 = this.ndTitle.getComponentInChildren(AnimationComponent)) == null || _this$ndTitle$getComp2.play('settlementNewWinOut');
          this.aniChoose.play('chooseSettlementOut');
          this.aniChoose.once(AnimationComponent.EventType.FINISHED, () => {
            fun();
          });
        }
        /**
         * 点击音效按钮
         * @returns 
         */


        onSwitchBtnClick() {
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).AUDIO_SOUND.BTN, false);
          this.aniSwitch.play('btnAnimationClick');
          this._isMusicOpen = !this._isMusicOpen; // if (window.jsb) {
          //     jsb.reflection.callStaticMethod('com/cocos/game/AppActivity', 'setSwitchState', '(Z)V', false);
          // }

          if (this._isMusicOpen) {
            this.spIcon.spriteFrame = this.sfOpenAudio; // if (window.jsb) {
            //     jsb.reflection.callStaticMethod('com/cocos/game/AppActivity', 'play', '()V');
            //     return;
            // }

            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.openMusic();
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.openSound();
          } else {
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.closeMusic();
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.closeSound();
            this.spIcon.spriteFrame = this.sfCloseAudio;
          }
        }
        /**
         * 更新音效状态
         */


        _refreshAudioState() {
          this._isMusicOpen = (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.getAudioSetting(true);
          this.spIcon.spriteFrame = this._isMusicOpen ? this.sfOpenAudio : this.sfCloseAudio;
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "aniScore", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "ndScore", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "ndNumParent", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "pfNumScroll", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "ndBtnEndLess", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "ndBtnLimitTime", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "ndTitle", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "pfEndless", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "pfLimitTime", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "sfCloseAudio", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "sfOpenAudio", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "spIcon", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "aniChoose", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "aniEndless", [_dec15], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor15 = _applyDecoratedDescriptor(_class2.prototype, "aniLimitTime", [_dec16], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor16 = _applyDecoratedDescriptor(_class2.prototype, "aniSwitch", [_dec17], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor17 = _applyDecoratedDescriptor(_class2.prototype, "bgUitra", [_dec18], {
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
//# sourceMappingURL=0ee005c333741dc79c500fe58453826d725b02e5.js.map