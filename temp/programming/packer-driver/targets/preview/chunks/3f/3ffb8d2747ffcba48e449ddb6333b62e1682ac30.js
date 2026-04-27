System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Node, AnimationComponent, ParticleSystemComponent, find, AnimationClip, director, isValid, PoolManager, resourceUtil, FightTip, _dec, _class, _class2, _crd, ccclass, property, EffectManager;

  function _reportPossibleCrUseOfPoolManager(extras) {
    _reporterNs.report("PoolManager", "../framework/poolManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfresourceUtil(extras) {
    _reporterNs.report("resourceUtil", "../framework/resourceUtil", _context.meta, extras);
  }

  function _reportPossibleCrUseOfFightTip(extras) {
    _reporterNs.report("FightTip", "../ui/common/fightTip", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Node = _cc.Node;
      AnimationComponent = _cc.AnimationComponent;
      ParticleSystemComponent = _cc.ParticleSystemComponent;
      find = _cc.find;
      AnimationClip = _cc.AnimationClip;
      director = _cc.director;
      isValid = _cc.isValid;
    }, function (_unresolved_2) {
      PoolManager = _unresolved_2.PoolManager;
    }, function (_unresolved_3) {
      resourceUtil = _unresolved_3.resourceUtil;
    }, function (_unresolved_4) {
      FightTip = _unresolved_4.FightTip;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "c0e274c/hdPhLTY9VN2npxM", "effectManager", undefined);

      __checkObsolete__(['_decorator', 'Node', 'Prefab', 'AnimationComponent', 'ParticleSystemComponent', 'Vec3', 'find', 'AnimationClip', 'director', 'AnimationState', 'isValid']);

      /**
       * Predefined variables
       * Name = EffectManager
       * DateTime = Mon Dec 06 2021 16:13:38 GMT+0800 (中国标准时间)
       * Author = yveda
       * FileBasename = effectManager.ts
       * FileBasenameNoExtension = effectManager
       * URL = db://assets/script/framework/effectManager.ts
       * ManualUrl = https://docs.cocos.com/creator/3.3/manual/zh/
       *
       */
      ({
        ccclass,
        property
      } = _decorator); //特效管理组件

      _export("EffectManager", EffectManager = (_dec = ccclass('EffectManager'), _dec(_class = (_class2 = class EffectManager {
        constructor() {
          this._ndParent = null;
        }

        get ndParent() {
          if (!this._ndParent) {
            var ndEffectParent = find("effectManager");

            if (ndEffectParent) {
              this._ndParent = ndEffectParent;
            } else {
              var _director$getScene;

              // console.warn("请在场景里添加effectManager节点");
              this._ndParent = new Node("effectManager");
              director == null || (_director$getScene = director.getScene()) == null || _director$getScene.addChild(this._ndParent);
            }
          }

          return this._ndParent;
        }

        static get instance() {
          if (this._instance) {
            return this._instance;
          }

          this._instance = new EffectManager();
          return this._instance;
        }
        /**
         * 关闭节点下的粒子和动画，并回收该节点
         * @param {string} name  特效名称
         * @param {Node}} ndParent 特效父节点
         */


        removeEffect(name, ndParent) {
          if (ndParent === void 0) {
            ndParent = this.ndParent;
          }

          var ndEffect = ndParent.getChildByName(name);

          if (ndEffect) {
            var arrAni = ndEffect.getComponentsInChildren(AnimationComponent);
            arrAni.forEach(element => {
              element.stop();
            });
            var arrParticle = ndEffect == null ? void 0 : ndEffect.getComponentsInChildren(ParticleSystemComponent);
            arrParticle.forEach(element => {
              element == null || element.clear();
              element == null || element.stop();
            });
            (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.putNode(ndEffect);
          }
        }
        /**
         * 重置特效节点状态
         * @param ndEffect 特效节点
         * @param aniName 动画名字
         * @returns 
         */


        resetEffectState(ndEffect, aniName) {
          if (!isValid(ndEffect)) {
            return;
          }

          var arrParticle = ndEffect.getComponentsInChildren(ParticleSystemComponent);

          if (arrParticle.length) {
            arrParticle.forEach(element => {
              element == null || element.clear();
              element == null || element.stop();
            });
          }

          var arrAni = ndEffect.getComponentsInChildren(AnimationComponent);

          if (arrAni.length) {
            arrAni.forEach((element, idx) => {
              var _element$defaultClip;

              if (element != null && (_element$defaultClip = element.defaultClip) != null && _element$defaultClip.name) {
                var aniState = null;

                if (aniName) {
                  aniState = element.getState(aniName);
                }

                if (!aniState) {
                  aniState = element.getState(element.defaultClip.name);
                }

                if (aniState) {
                  aniState.stop();
                  aniState.time = 0;
                  aniState.sample();
                }
              }
            });
          }
        }
        /**
         * 加载特效节点并播放节点下面的动画、粒子
         *
         * @param {boolean} [isLocal=true] 是否将特效节点设置在本地坐标或者世界坐标下
         * @param {Node} ndTarget 特效的父节点
         * @param {string} effectPath 特效路径
         * @param {number} [scale=1] 缩放大小
         * @param {(Vec3 | null)} pos 坐标
         * @param {(Vec3 | null)} eulerAngles 角度
         * @param {boolean} [isPlayAnimation=true] 是否播放动画
         * @param {boolean} [isPlayParticle=true] 是否播放特效
         * @param {number} [speed=1] 播放速度
         * @param {boolean} [isRecycle=false] 是否回收
         * @param {number} [recycleTime=0] 回收时间
         * @param {(Function | null)} callback 回调函数
         * @returns
         * @memberof EffectManager
         */


        loadAndPlayEffect(isLocal, ndTarget, effectPath, scale, pos, eulerAngles, isPlayAnimation, isPlayParticle, speed, isRecycle, recycleTime, callback) {
          if (isLocal === void 0) {
            isLocal = true;
          }

          if (scale === void 0) {
            scale = 1;
          }

          if (isPlayAnimation === void 0) {
            isPlayAnimation = true;
          }

          if (isPlayParticle === void 0) {
            isPlayParticle = true;
          }

          if (speed === void 0) {
            speed = 1;
          }

          if (isRecycle === void 0) {
            isRecycle = false;
          }

          if (recycleTime === void 0) {
            recycleTime = 0;
          }

          //如果是本地坐标，父节点被回收的时候不播放
          if (isLocal && (!ndTarget || !ndTarget.parent)) {
            return;
          }

          (_crd && resourceUtil === void 0 ? (_reportPossibleCrUseOfresourceUtil({
            error: Error()
          }), resourceUtil) : resourceUtil).loadEffectRes(effectPath).then(prefab => {
            var ndParent = isLocal ? ndTarget : this.ndParent;
            var ndEffect = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.getNode(prefab, ndParent);

            if (isLocal) {
              ndEffect.setScale(scale, scale, scale);

              if (pos) {
                ndEffect.setPosition(pos);
              }

              if (eulerAngles) {
                ndEffect.eulerAngles = eulerAngles;
              }
            } else {
              ndEffect.setWorldScale(scale, scale, scale);

              if (pos) {
                ndEffect.setWorldPosition(pos);
              }

              if (eulerAngles) {
                ndEffect.setWorldRotationFromEuler(eulerAngles.x, eulerAngles.y, eulerAngles.z);
              }
            }

            this.playEffect(ndEffect, isPlayAnimation, isPlayParticle, speed, isRecycle, recycleTime, callback);
          });
        }
        /**
         * 播放节点下面的动画、粒子
         *
         * @param {Node} ndEffect 特效节点
         * @param {boolean} [isPlayAnimation=true] 是否播放动画
         * @param {boolean} [isPlayParticle=true] 是否播放特效
         * @param {number} [speed=1] 播放速度
         * @param {boolean} [isRecycle=false] 是否回收
         * @param {number} [recycleTime=0] 回收时间
         * @param {(Function | null)} callback 回调函数
         * @returns
         * @memberof EffectManager
         */


        playEffect(ndEffect, isPlayAnimation, isPlayParticle, speed, isRecycle, recycleTime, callback) {
          if (isPlayAnimation === void 0) {
            isPlayAnimation = true;
          }

          if (isPlayParticle === void 0) {
            isPlayParticle = true;
          }

          if (speed === void 0) {
            speed = 1;
          }

          if (isRecycle === void 0) {
            isRecycle = false;
          }

          //特效最长持续时间
          var maxDuration = 0;

          if (isPlayAnimation) {
            var duration = this.playAnimation(ndEffect, speed, null, false, false, null, null);
            maxDuration = duration > maxDuration ? duration : maxDuration;
          }

          if (isPlayParticle) {
            var _duration = this.playParticle(ndEffect, speed, false, null, null);

            maxDuration = _duration > maxDuration ? _duration : maxDuration;
          }

          maxDuration = recycleTime && recycleTime > 0 ? recycleTime : maxDuration;

          if (callback || isRecycle) {
            setTimeout(() => {
              if (ndEffect.parent) {
                callback && callback();

                if (isRecycle) {
                  (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                    error: Error()
                  }), PoolManager) : PoolManager).instance.putNode(ndEffect);
                } else {
                  ndEffect.destroy();
                }
              }
            }, maxDuration * 1000);
          }
        }
        /**
         * 播放节点上的默认动画特效
         *
         * @param {Node} ndEffect 特效节点
         * @param {number} [speed=1] 动画播放速度
         * @param {(string | null)} animationName 动画名称（当节点下只有一个动画组件，并指定播放动画的时候才会使用这个参数，否则都使用默认动画）
         * @param {boolean} [isLoop=false] 是否循环播放
         * @param {boolean} [isRecycle=false] 是否回收
         * @param {(number | null)} recycleTime 回收时间,如果为null则使用maxDuration
         * @param {(Function | null)} callback 回调函数
         * @returns
         * @memberof EffectManager
         */


        playAnimation(ndEffect, speed, animationName, isLoop, isRecycle, recycleTime, callback) {
          if (speed === void 0) {
            speed = 1;
          }

          if (isLoop === void 0) {
            isLoop = false;
          }

          if (isRecycle === void 0) {
            isRecycle = false;
          }

          //动画播放最长时间
          var maxDuration = 0;
          var aniState = null;

          if (!ndEffect.active) {
            ndEffect.active = true;
          }

          var arrAni = ndEffect.getComponentsInChildren(AnimationComponent);

          if (arrAni.length) {
            arrAni.forEach((element, idx) => {
              var _element$defaultClip2;

              var aniName = animationName ? animationName : element == null || (_element$defaultClip2 = element.defaultClip) == null ? void 0 : _element$defaultClip2.name;

              if (aniName) {
                aniState = element.getState(aniName);

                if (aniState) {
                  aniState.time = 0;
                  aniState.speed = speed;
                  aniState.sample();
                  var duration = aniState.duration;
                  maxDuration = duration > maxDuration ? duration : maxDuration;

                  if (isLoop) {
                    aniState.wrapMode = AnimationClip.WrapMode.Loop;
                  } else {
                    aniState.wrapMode = AnimationClip.WrapMode.Normal;
                  }

                  element == null || element.play(aniName);
                }
              }
            });
            maxDuration = recycleTime && recycleTime > 0 ? recycleTime : maxDuration;

            var cb = () => {
              if (ndEffect && ndEffect.parent) {
                callback && callback();

                if (isRecycle) {
                  (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                    error: Error()
                  }), PoolManager) : PoolManager).instance.putNode(ndEffect);
                }
              }
            };

            if (callback || isRecycle) {
              if (arrAni.length === 1) {
                arrAni[0].once(AnimationComponent.EventType.FINISHED, () => {
                  cb();
                });
              } else {
                setTimeout(() => {
                  cb();
                }, maxDuration * 1000);
              }
            }

            return maxDuration;
          } else {
            console.warn("###" + ndEffect.name + "\u8282\u70B9\u4E0B\u6CA1\u6709\u52A8\u753B\u7279\u6548");
            return 0;
          }
        }
        /**
         * 播放节点上的粒子特效
         * @param ndEffect 特效节点
         * @param speed 粒子播放速度
         * @param isRecycle 是否需要回收特效节点
         * @param recycleTime 回收时间, 如果为null则使用maxDuration
         * @param callback 回调函数
         * @returns 返回播放完成所需秒数
         */


        playParticle(ndEffect, speed, isRecycle, recycleTime, callback) {
          if (speed === void 0) {
            speed = 1;
          }

          if (isRecycle === void 0) {
            isRecycle = false;
          }

          //粒子播放最长时间
          var maxDuration = 0;

          if (!ndEffect.active) {
            ndEffect.active = true;
          }

          var arrParticle = ndEffect.getComponentsInChildren(ParticleSystemComponent);

          if (arrParticle.length) {
            arrParticle.forEach(element => {
              element.simulationSpeed = speed;
              element == null || element.clear();
              element == null || element.stop();
              element == null || element.play();
              var duration = element.duration;
              maxDuration = duration > maxDuration ? duration : maxDuration;
            }); //使用传进来的回收时间，否则设置为时长最长

            maxDuration = recycleTime && recycleTime > 0 ? recycleTime : maxDuration;

            if (callback || isRecycle) {
              setTimeout(() => {
                if (ndEffect && ndEffect.parent) {
                  callback && callback();

                  if (isRecycle) {
                    (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                      error: Error()
                    }), PoolManager) : PoolManager).instance.putNode(ndEffect);
                  }
                }
              }, maxDuration * 1000);
            }

            return maxDuration;
          } else {
            console.warn("###" + ndEffect.name + "\u8282\u70B9\u4E0B\u6CA1\u6709\u7C92\u5B50\u7279\u6548");
            return 0;
          }
        }
        /**
        * 展示战斗提示
        *
        * @param {number} type 类型
        * @param {number} hitNum 数量
        * @param {Vec3} pos 位置
        * @param {Function} [callback] 回调函数
        * @memberof EffectManager
        */


        showFightTips(type, hitNum, pos, callback) {
          (_crd && resourceUtil === void 0 ? (_reportPossibleCrUseOfresourceUtil({
            error: Error()
          }), resourceUtil) : resourceUtil).getUIPrefabRes('common/fightTip', (err, prefab) => {
            if (err) {
              return;
            }

            var ndTip = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.getNode(prefab, find("Canvas"));
            ndTip.setPosition(pos);
            var scriptTip = ndTip.getComponent(_crd && FightTip === void 0 ? (_reportPossibleCrUseOfFightTip({
              error: Error()
            }), FightTip) : FightTip);
            scriptTip.show(type, hitNum, callback);
          });
        }

      }, _class2._instance = void 0, _class2)) || _class));
      /**
       * [1] Class member could be defined like this.
       * [2] Use `property` decorator if your want the member to be serializable.
       * [3] Your initialization goes here.
       * [4] Your update function goes here.
       *
       * Learn more about scripting: https://docs.cocos.com/creator/3.3/manual/zh/scripting/
       * Learn more about CCClass: https://docs.cocos.com/creator/3.3/manual/zh/scripting/ccclass.html
       * Learn more about life-cycle callbacks: https://docs.cocos.com/creator/3.3/manual/zh/scripting/life-cycle-callbacks.html
       */


      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=3ffb8d2747ffcba48e449ddb6333b62e1682ac30.js.map