System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Prefab, find, Node, AnimationComponent, ColliderComponent, SpriteFrame, SpriteComponent, Label, Color, AudioManager, ClientEvent, constant, PoolManager, UIManager, i18n, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _crd, LANGUAGE_LABEL_COLOR, ccclass, property, Choose;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfAudioManager(extras) {
    _reporterNs.report("AudioManager", "../../framework/audioManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfClientEvent(extras) {
    _reporterNs.report("ClientEvent", "../../framework/clientEvent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfconstant(extras) {
    _reporterNs.report("constant", "../../framework/constant", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPoolManager(extras) {
    _reporterNs.report("PoolManager", "../../framework/poolManager", _context.meta, extras);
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
      Prefab = _cc.Prefab;
      find = _cc.find;
      Node = _cc.Node;
      AnimationComponent = _cc.AnimationComponent;
      ColliderComponent = _cc.ColliderComponent;
      SpriteFrame = _cc.SpriteFrame;
      SpriteComponent = _cc.SpriteComponent;
      Label = _cc.Label;
      Color = _cc.Color;
    }, function (_unresolved_2) {
      AudioManager = _unresolved_2.AudioManager;
    }, function (_unresolved_3) {
      ClientEvent = _unresolved_3.ClientEvent;
    }, function (_unresolved_4) {
      constant = _unresolved_4.constant;
    }, function (_unresolved_5) {
      PoolManager = _unresolved_5.PoolManager;
    }, function (_unresolved_6) {
      UIManager = _unresolved_6.UIManager;
    }, function (_unresolved_7) {
      i18n = _unresolved_7;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "4daa4LnLMZJ97/46rPGrVpI", "choose", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Prefab', 'find', 'Node', 'AnimationComponent', 'ColliderComponent', 'SpriteFrame', 'SpriteComponent', 'Label', 'Color']);

      LANGUAGE_LABEL_COLOR = {
        NONE: new Color(255, 255, 255),
        CHOOSE: new Color(0, 0, 0)
      };
      ({
        ccclass,
        property
      } = _decorator); //选择界面脚本

      _export("Choose", Choose = (_dec = ccclass('Choose'), _dec2 = property(Prefab), _dec3 = property(Prefab), _dec4 = property(SpriteFrame), _dec5 = property(SpriteFrame), _dec6 = property(SpriteComponent), _dec7 = property(AnimationComponent), _dec8 = property(AnimationComponent), _dec9 = property(AnimationComponent), _dec10 = property(AnimationComponent), _dec11 = property(Node), _dec12 = property(Label), _dec13 = property(Label), _dec(_class = (_class2 = class Choose extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "pfEndless", _descriptor, this);

          //无尽模式预制体
          _initializerDefineProperty(this, "pfLimitTime", _descriptor2, this);

          //限时模式预制体
          _initializerDefineProperty(this, "sfCloseAudio", _descriptor3, this);

          //开启音效图标
          _initializerDefineProperty(this, "sfOpenAudio", _descriptor4, this);

          //关闭音效图标
          _initializerDefineProperty(this, "spIcon", _descriptor5, this);

          //音效按钮组件
          _initializerDefineProperty(this, "aniChoose", _descriptor6, this);

          //界面UI往下降落动画
          _initializerDefineProperty(this, "aniEndless", _descriptor7, this);

          //无尽模式节点的动画
          _initializerDefineProperty(this, "aniLimitTime", _descriptor8, this);

          //限时模式节点的动画
          _initializerDefineProperty(this, "aniSwitch", _descriptor9, this);

          //音效按钮动画
          _initializerDefineProperty(this, "dotNode", _descriptor10, this);

          _initializerDefineProperty(this, "languageZhLabel", _descriptor11, this);

          _initializerDefineProperty(this, "languageEnLabel", _descriptor12, this);

          this._ndEndless = null;
          //无尽模式节点
          this._ndLimitTime = null;
          //限时模式节点
          this._colliderEndless = null;
          //无尽模式节点的碰撞器
          this._colliderLimitTime = null;
          //限时模式节点的碰撞器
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

        _initLanguage() {
          var ndDotPos = this.dotNode.position;

          if (i18n._language === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).I18_LANGUAGE.ENGLISH) {
            this.dotNode.setPosition(27, ndDotPos.y, ndDotPos.z);
            this.languageZhLabel.color = LANGUAGE_LABEL_COLOR.NONE;
            this.languageEnLabel.color = LANGUAGE_LABEL_COLOR.CHOOSE;
          } else {
            this.dotNode.setPosition(-27, ndDotPos.y, ndDotPos.z);
            this.languageZhLabel.color = LANGUAGE_LABEL_COLOR.CHOOSE;
            this.languageEnLabel.color = LANGUAGE_LABEL_COLOR.NONE;
          }
        }

        changeLanguage() {
          var ndDotPos = this.dotNode.position;
          var nowLanguage;

          if (i18n._language === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).I18_LANGUAGE.CHINESE) {
            nowLanguage = (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).I18_LANGUAGE.ENGLISH;
            this.dotNode.setPosition(27, ndDotPos.y, ndDotPos.z);
            this.languageZhLabel.color = LANGUAGE_LABEL_COLOR.NONE;
            this.languageEnLabel.color = LANGUAGE_LABEL_COLOR.CHOOSE;
          } else {
            nowLanguage = (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).I18_LANGUAGE.CHINESE;
            this.dotNode.setPosition(-27, ndDotPos.y, ndDotPos.z);
            this.languageZhLabel.color = LANGUAGE_LABEL_COLOR.CHOOSE;
            this.languageEnLabel.color = LANGUAGE_LABEL_COLOR.NONE;
          }

          i18n.init(nowLanguage);
          i18n.updateSceneRenderers();
        }
        /**
         * 展示界面
         */


        show() {
          this._initLanguage();

          i18n.updateSceneRenderers();
          this.aniChoose.play();
          this.aniChoose.once(AnimationComponent.EventType.FINISHED, () => {
            //加载无限模式和限时模式两个按钮的碰撞器
            this._ndEndless = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.getNode(this.pfEndless, find('fightManager'));
            this._ndLimitTime = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.getNode(this.pfLimitTime, find('fightManager'));

            this._ndEndless.setWorldPosition(-0.65, 0.1, 0);

            this._ndLimitTime.setWorldPosition(0.65, 0.1, 0);

            this._ndEndless.on('onTrigger', this._onTrigger, this);

            this._ndLimitTime.on('onTrigger', this._onTrigger, this);

            this._colliderEndless = this._ndEndless.getComponent(ColliderComponent);
            this._colliderLimitTime = this._ndLimitTime.getComponent(ColliderComponent);
            this._colliderLimitTime.enabled = true;
            this._colliderEndless.enabled = true;
          });
          this.aniLimitTime.play();
          this.aniEndless.play();
          this.aniSwitch.play();
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.stopAll();
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.playMusic((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).AUDIO_SOUND.MAIN_PANEL_BGM, true);
          this._isMusicOpen = (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.getAudioSetting(true);
          this.spIcon.spriteFrame = this._isMusicOpen ? this.sfOpenAudio : this.sfCloseAudio;
        }
        /**
         * 点击无尽模式按钮
         */


        onBtnEndlessClick() {
          this._hideDialog(() => {
            (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
              error: Error()
            }), UIManager) : UIManager).instance.hideDialog('choose/choose');
            (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
              error: Error()
            }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).EVENT_NAME.ON_GAME_START, (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).GAME_MODE.ENDLESS);
          });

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
          this._hideDialog(() => {
            (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
              error: Error()
            }), UIManager) : UIManager).instance.hideDialog('choose/choose');
            (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
              error: Error()
            }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).EVENT_NAME.ON_GAME_START, (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).GAME_MODE.LIMIT_TIME);
          });

          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).AUDIO_SOUND.BTN, false);
        }
        /**
         * 关闭该界面
         * @param cb 
         */


        _hideDialog(cb) {
          this._ndEndless.off('onTrigger', this._onTrigger, this);

          this._ndLimitTime.off('onTrigger', this._onTrigger, this);

          (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
            error: Error()
          }), PoolManager) : PoolManager).instance.putNode(this._ndEndless);
          (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
            error: Error()
          }), PoolManager) : PoolManager).instance.putNode(this._ndLimitTime);
          this.aniChoose.play('chooseNewOut');
          this.aniChoose.once(AnimationComponent.EventType.FINISHED, () => {
            (_crd && UIManager === void 0 ? (_reportPossibleCrUseOfUIManager({
              error: Error()
            }), UIManager) : UIManager).instance.hideDialog('choose/choose');
            cb();
          });
        }
        /**
         * 按钮被点击时触发
         * @param node 
         * @returns 
         */


        _onTrigger(node) {
          var collider = this._colliderEndless;
          var aniName = 'chooseBtn07Click';
          var aniCom = this.aniEndless;
          var fun = this.onBtnEndlessClick.bind(this);

          if (node.name === this._ndLimitTime.name) {
            aniName = 'chooseBtn08Click';
            aniCom = this.aniLimitTime;
            fun = this.onBtnLimitTimeClick.bind(this);
            collider = this._colliderLimitTime;
          }

          if (!collider.enabled) return;
          this._colliderLimitTime.enabled = false;
          this._colliderEndless.enabled = false;
          aniCom.play(aniName);
          aniCom.once(AnimationComponent.EventType.FINISHED, () => {
            this.aniSwitch.play('btnAnimationOut');
          });
          fun();
        }
        /**
         * 点击音效按钮
         * @returns 
         */


        onSwitchBtnClick() {
          this.aniSwitch.play('btnAnimationClick');
          (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).AUDIO_SOUND.BTN, false);
          this._isMusicOpen = !this._isMusicOpen; // if (window.jsb) {
          //     jsb.reflection.callStaticMethod('com/cocos/game/AppActivity', 'setSwitchState', '(Z)V', this._isMusicOpen);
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
         * 刷新按钮状态
         */


        _refreshAudioState() {
          this._isMusicOpen = (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
            error: Error()
          }), AudioManager) : AudioManager).instance.getAudioSetting(true);
          this.spIcon.spriteFrame = this._isMusicOpen ? this.sfOpenAudio : this.sfCloseAudio;
        } // update (deltaTime: number) {
        //     // Your update function goes here.
        // }


      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "pfEndless", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "pfLimitTime", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "sfCloseAudio", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "sfOpenAudio", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "spIcon", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "aniChoose", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "aniEndless", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "aniLimitTime", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "aniSwitch", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "dotNode", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "languageZhLabel", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "languageEnLabel", [_dec13], {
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
//# sourceMappingURL=0a200405f20cd67dec6946c663bcf401b1808f96.js.map