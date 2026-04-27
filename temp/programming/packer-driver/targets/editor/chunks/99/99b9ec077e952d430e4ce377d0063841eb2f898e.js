System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, ClientEvent, AudioManager, _decorator, Component, Node, Vec3, director, CameraComponent, geometry, PhysicsSystem, Vec2, find, Line, GradientRange, Color, screen, constant, Fruit, PoolManager, resourceUtil, FightManager, _dec, _class, _crd, ccclass, property, LINE_POS_CNT, v3_1, ray, MouseControl;

  function _reportPossibleCrUseOfClientEvent(extras) {
    _reporterNs.report("ClientEvent", "./../framework/clientEvent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAudioManager(extras) {
    _reporterNs.report("AudioManager", "./../framework/audioManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfconstant(extras) {
    _reporterNs.report("constant", "../framework/constant", _context.meta, extras);
  }

  function _reportPossibleCrUseOfFruit(extras) {
    _reporterNs.report("Fruit", "./fruit", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPoolManager(extras) {
    _reporterNs.report("PoolManager", "./../framework/poolManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfresourceUtil(extras) {
    _reporterNs.report("resourceUtil", "../framework/resourceUtil", _context.meta, extras);
  }

  function _reportPossibleCrUseOfFightManager(extras) {
    _reporterNs.report("FightManager", "./fightManager", _context.meta, extras);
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
      Vec3 = _cc.Vec3;
      director = _cc.director;
      CameraComponent = _cc.CameraComponent;
      geometry = _cc.geometry;
      PhysicsSystem = _cc.PhysicsSystem;
      Vec2 = _cc.Vec2;
      find = _cc.find;
      Line = _cc.Line;
      GradientRange = _cc.GradientRange;
      Color = _cc.Color;
      screen = _cc.screen;
    }, function (_unresolved_2) {
      ClientEvent = _unresolved_2.ClientEvent;
    }, function (_unresolved_3) {
      AudioManager = _unresolved_3.AudioManager;
    }, function (_unresolved_4) {
      constant = _unresolved_4.constant;
    }, function (_unresolved_5) {
      Fruit = _unresolved_5.Fruit;
    }, function (_unresolved_6) {
      PoolManager = _unresolved_6.PoolManager;
    }, function (_unresolved_7) {
      resourceUtil = _unresolved_7.resourceUtil;
    }, function (_unresolved_8) {
      FightManager = _unresolved_8.FightManager;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "8925bmVgRpCS4e3E5PTELLZ", "mouseControl", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Vec3', 'Prefab', 'director', 'CameraComponent', 'geometry', 'PhysicsSystem', 'Vec2', 'find', 'EventTouch', 'view', 'Line', 'GradientRange', 'Color', 'physics', 'screen']);

      ({
        ccclass,
        property
      } = _decorator); //屏幕滑动控制脚本

      LINE_POS_CNT = 10;
      v3_1 = new Vec3(); //临时变量

      ray = new geometry.Ray();

      _export("MouseControl", MouseControl = (_dec = ccclass('MouseControl'), _dec(_class = class MouseControl extends Component {
        constructor(...args) {
          super(...args);
          this._score = 0;
          //分数
          this._previousPos = new Vec2();
          //上一次的划中水果的位置,也就是上一次的endTouchPos
          this._hitPoint = new Vec3();
          //当前击中水果的世界坐标
          this._needOneCut = false;
          //是否正在切割特殊水果
          this._startTouchPos = null;
          //滑动开始位置
          this._endTouchPos = null;
          //滑动终止位置
          this._isMove = false;
          //当前是否在滑动
          this._curMoveDistance = 0;
          //当前移动距离
          this._isAchieveSpeed = false;
          //是否达到指定速度
          this._lineCom = null;
          //线段组件
          this._linePosList = new Array();
          //存放坐标点
          this._linePosIndex = 0;
          //第几个点位置
          this._trailAlpha = 0;
          //拖尾透明度0～1，默认初始为1，小于0则看不见
          this._camera = null;
          //相机组件
          this._lineCamera = null;
          //专门拍线段的摄像机
          this._startPos = new Vec2();
          //开始点击位置
          this._endPos = new Vec2();
          //最后点击位置
          this._zOrder = 0.3 / (1000 - 1);
          //z向量
          this._offsetDir = new Vec2();
          //触摸起始点跟终点的向量差
          this._uiPos = new Vec3();
          //3D坐标转UI本地坐标
          this._colorMax = new Color(255, 255, 255, 0);
          //颜色最大值
          this._colorMin = new Color(0, 0, 0, 0);
          //颜色最小值
          this._screenPos = new Vec3();
          //临时变量，屏幕坐标
          this._gradientRange = new GradientRange();
          //渐变色
          this._offsetPoints = [//偏差点数组
          new Vec2(-0.2, 0.2), new Vec2(0, 0.2), new Vec2(0.2, 0.2), new Vec2(-0.2, 0), new Vec2(0, 0), new Vec2(0.2, 0), new Vec2(-0.2, -0.2), new Vec2(0, -0.2), new Vec2(0.2, -0.2)];
        }

        onLoad() {
          var _director$getScene, _director$getScene2;

          //生成线段节点
          (_crd && resourceUtil === void 0 ? (_reportPossibleCrUseOfresourceUtil({
            error: Error()
          }), resourceUtil) : resourceUtil).loadEffectRes("line/line").then(pf => {
            let ndLine = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.getNode(pf, find('lineCamera'));
            this._lineCom = ndLine.getComponent(Line); // 设置宽度
            // this._lineCom.width.constant = 0.08;
          });
          this._camera = (_director$getScene = director.getScene()) == null ? void 0 : _director$getScene.getComponentInChildren(CameraComponent);
          this._lineCamera = (_director$getScene2 = director.getScene()) == null || (_director$getScene2 = _director$getScene2.getChildByName('lineCamera')) == null ? void 0 : _director$getScene2.getComponent(CameraComponent);
        }

        start() {
          this.node.on(Node.EventType.TOUCH_START, this._onTouchStart, this);
          this.node.on(Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
          this.node.on(Node.EventType.TOUCH_END, this._onTouchEnd, this);
          this.node.on(Node.EventType.TOUCH_CANCEL, this._onTouchCancel, this);
        }
        /**
         * 监听手指触电落在目标节点区域
         * @param event 
         */


        _onTouchStart(event) {
          let touches = event.getTouches();
          let pos = touches[0].getLocation();

          this._startPos.set(pos);

          this._endPos.set(pos);

          this._linePosIndex = 0;
          this._trailAlpha = 1;

          this._updateTrailPoint();

          this._resetScore();

          this._needOneCut = false;

          this._previousPos.set(pos);
        }
        /**
         * 监听手指在屏幕移动
         * @param event 
         * @returns 
         */


        _onTouchMove(event) {
          let touches = event.getTouches();

          if (this._startTouchPos == null) {
            this._startTouchPos = touches[0].getStartLocation();
          } else {
            this._startTouchPos = touches[0].getPreviousLocation();
          }

          this._endTouchPos = touches[0].getLocation(); //松手时如果接触点在屏幕外则范围

          const size = screen.windowSize;

          if (this._endTouchPos.x > size.width || this._endTouchPos.x < 0 || this._endTouchPos.y < 0 || this._endTouchPos.y > size.height) {
            return;
          }

          this._isMove = true;
          Vec2.subtract(this._offsetDir, this._endTouchPos, this._startTouchPos);
          this._curMoveDistance = this._offsetDir.length();

          this._endPos.set(this._endTouchPos);

          var distance = Vec2.distance(this._startPos, this._endPos); // 滑动距离超过0.1才算作一次有效的滑动

          if (distance >= 0.1) {
            this._trailAlpha = 1;
            ++this._linePosIndex; // 添加坐标点到数组中

            this._updateTrailPoint();
          }

          this._startPos.set(this._endTouchPos);

          if (!this._needOneCut && this._offsetDir.length() > 5) {
            this._trigger(this._endTouchPos);

            this._previousPos.set(this._endTouchPos);
          }
        }
        /** 监听手指在离开屏幕
         * @param touch 
         */


        _onTouchEnd(touch) {
          this._endScore();

          this._isMove = false;
          this._curMoveDistance = 0;
          this._startTouchPos = null;
          this._endTouchPos = null;
        }
        /**
         * 监听手指在区域外离开屏幕
         * @param touch 
         */


        _onTouchCancel(touch) {
          this._endScore();

          this._isMove = false;
          this._curMoveDistance = 0;
          this._startTouchPos = null;
          this._endTouchPos = null;
        }
        /**
         * 结束分数监听
         */


        _endScore() {
          this._hitCombo();

          this._score = 0;
          this.unschedule(this._callbackFun);
          this.unschedule(this._resetScore);
        }
        /**
         * 刷新分数
         */


        _resetScore() {
          this._hitCombo();

          this._score = 0;
        }
        /**
         * 每隔一段时间回调这个函数，更新分数
         */


        _callbackFun() {
          this._hitCombo();

          this._score = 0;
        }
        /**
         * 检查是否触发连击
         */


        _hitCombo() {
          if (this._score >= 3) {
            this._camera.convertToUINode(this._hitPoint, find("Canvas"), this._uiPos);

            (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
              error: Error()
            }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).EVENT_NAME.ON_GET_SCORE, this._score, (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).SCORE_TYPE.HIT_COMBO, this._uiPos);
          }
        }
        /**
         * 击中普通水果，增加分数
         */


        _getScore() {
          this._score++;
          this.unschedule(this._callbackFun);
          this.unschedule(this._resetScore);
          this.scheduleOnce(this._callbackFun, 0.3);
          this.scheduleOnce(this._resetScore, 1);
        }
        /**
         * 击中水果/炸弹触发
         * @param pos 
         */


        _trigger(pos) {
          //每轮都检测9次，增大击中概率
          this._offsetPoints.forEach(offsetPos => {
            this._camera.screenPointToRay(pos.x + offsetPos.x, pos.y + offsetPos.y, ray);

            const mask = 0xffffffff; //检测所有类型

            const maxDistance = 100;

            if (PhysicsSystem.instance.raycast(ray, mask, maxDistance, true)) {
              let r = PhysicsSystem.instance.raycastResults;
              r.forEach(value => {
                var _ndTarget$parent;

                let ndTarget = value.collider.node;
                let scriptFruit = (_ndTarget$parent = ndTarget.parent) == null || (_ndTarget$parent = _ndTarget$parent.parent) == null ? void 0 : _ndTarget$parent.getComponent(_crd && Fruit === void 0 ? (_reportPossibleCrUseOfFruit({
                  error: Error()
                }), Fruit) : Fruit);

                if (scriptFruit && scriptFruit.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                  error: Error()
                }), constant) : constant).FRUIT_TYPE.SPECIAL) {
                  //特殊水果
                  if (!this._needOneCut) {
                    this._needOneCut = true;
                    this.scheduleOnce(() => {
                      this._needOneCut = false;
                    }, 0.2);
                    scriptFruit.isTriggered = true;
                    ndTarget.emit('onTrigger', value.hitPoint, pos, this._previousPos);
                  }
                } else if (scriptFruit && scriptFruit.colliderOne.enabled && scriptFruit.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                  error: Error()
                }), constant) : constant).FRUIT_TYPE.BOMB) {
                  //炸弹
                  scriptFruit.colliderOne.enabled = false;
                  scriptFruit.isTriggered = true;
                  ndTarget.emit('onTrigger', value.hitPoint, pos, this._previousPos);
                } else if (scriptFruit && scriptFruit.colliderOne.enabled) {
                  //普通水果
                  scriptFruit.colliderOne.enabled = false;
                  scriptFruit.isTriggered = true;
                  ndTarget.emit('onTrigger', value.hitPoint, pos, this._previousPos.clone());

                  this._getScore();
                } else {
                  //UI界面上的水果、非游戏内的水果
                  ndTarget.emit('onTrigger', ndTarget);
                }

                this._hitPoint.set(ndTarget.worldPosition);
              });
            }
          });
        }
        /**
         * 设置线段颜色，主要是设置alpha值，慢慢变淡
         * @param dt 
         */


        _setLineColor(dt) {
          if (this._trailAlpha > 0) {
            //渐变色类型
            this._gradientRange.mode = GradientRange.Mode.TwoColors;

            this._colorMax.set(255, 255, 255, this._trailAlpha * 255);

            this._colorMin.set(0, 0, 0, this._trailAlpha * 255);

            this._gradientRange.colorMax = this._colorMax;
            this._gradientRange.colorMin = this._colorMin;
            this._lineCom.color = this._gradientRange; // 慢慢变透明

            this._trailAlpha -= dt * 6;

            if (this._trailAlpha < 0) {
              this._colorMax.set(255, 255, 255, 0);

              this._colorMin.set(0, 0, 0, 0);

              this._gradientRange.colorMax = this._colorMax;
              this._gradientRange.colorMin = this._colorMin;
              this._lineCom.color = this._gradientRange;
            }
          }
        }
        /**
         * 当前线段划过的点更新到this.linePosList数组里面
         */


        _updateTrailPoint() {
          if (this._linePosIndex < LINE_POS_CNT) {
            for (let i = this._linePosIndex; i < LINE_POS_CNT; ++i) {
              this._screenPos.set(this._endPos.x, this._endPos.y, this._zOrder);

              this._lineCamera.screenToWorld(this._screenPos, v3_1);

              if (!this._linePosList[i]) {
                this._linePosList[i] = Vec3.clone(v3_1);
              } else {
                this._linePosList[i].set(v3_1);
              }
            }
          } else {
            //超过10个，则后面的位置替换前面的位置
            for (let i = 0; i < LINE_POS_CNT - 1; ++i) {
              this._linePosList[i] = this._linePosList[i + 1];
            }

            this._screenPos.set(this._endPos.x, this._endPos.y, this._zOrder);

            this._lineCamera.screenToWorld(this._screenPos, v3_1);

            this._linePosList[LINE_POS_CNT - 1] = Vec3.clone(v3_1);
          }
        }
        /**
         * 画线：将已有的点连成一条线
         */


        _setLinePos() {
          this._lineCom.positions = this._linePosList;
        }

        update(deltaTime) {
          if (!this._lineCom) {
            return;
          }

          this._setLinePos();

          this._setLineColor(deltaTime);

          let speed = this._curMoveDistance / (deltaTime * 60); //速度达到指定值才播放一次音效

          if (speed >= 10) {
            if (this._isAchieveSpeed) {
              return;
            }

            this._isAchieveSpeed = true;
          } else {
            this._isAchieveSpeed = false;
          }

          if (this._isMove && this._isAchieveSpeed && (_crd && FightManager === void 0 ? (_reportPossibleCrUseOfFightManager({
            error: Error()
          }), FightManager) : FightManager).isGameInit) {
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.LINE);
          }
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=99b9ec077e952d430e4ce377d0063841eb2f898e.js.map