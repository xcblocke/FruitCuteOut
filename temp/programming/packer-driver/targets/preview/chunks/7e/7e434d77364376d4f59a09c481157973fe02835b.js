System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Util, PoolManager, ClientEvent, _decorator, Component, Node, Vec3, Quat, ColliderComponent, RigidBodyComponent, math, director, CameraComponent, AnimationComponent, Prefab, Vec2, toDegree, ParticleSystemComponent, AnimationClip, find, ModelComponent, screen, game, AudioManager, constant, resourceUtil, EffectManager, _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _crd, ccclass, property, q_1, v2_1, v2_2, v2_3, v3_1, Fruit;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfUtil(extras) {
    _reporterNs.report("Util", "./../framework/util", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPoolManager(extras) {
    _reporterNs.report("PoolManager", "./../framework/poolManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfClientEvent(extras) {
    _reporterNs.report("ClientEvent", "./../framework/clientEvent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAudioManager(extras) {
    _reporterNs.report("AudioManager", "../framework/audioManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfconstant(extras) {
    _reporterNs.report("constant", "../framework/constant", _context.meta, extras);
  }

  function _reportPossibleCrUseOfresourceUtil(extras) {
    _reporterNs.report("resourceUtil", "../framework/resourceUtil", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEffectManager(extras) {
    _reporterNs.report("EffectManager", "./effectManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfFightManager(extras) {
    _reporterNs.report("FightManager", "./fightManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSpecialHit(extras) {
    _reporterNs.report("SpecialHit", "../ui/common/specialHit", _context.meta, extras);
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
      Quat = _cc.Quat;
      ColliderComponent = _cc.ColliderComponent;
      RigidBodyComponent = _cc.RigidBodyComponent;
      math = _cc.math;
      director = _cc.director;
      CameraComponent = _cc.CameraComponent;
      AnimationComponent = _cc.AnimationComponent;
      Prefab = _cc.Prefab;
      Vec2 = _cc.Vec2;
      toDegree = _cc.toDegree;
      ParticleSystemComponent = _cc.ParticleSystemComponent;
      AnimationClip = _cc.AnimationClip;
      find = _cc.find;
      ModelComponent = _cc.ModelComponent;
      screen = _cc.screen;
      game = _cc.game;
    }, function (_unresolved_2) {
      Util = _unresolved_2.Util;
    }, function (_unresolved_3) {
      PoolManager = _unresolved_3.PoolManager;
    }, function (_unresolved_4) {
      ClientEvent = _unresolved_4.ClientEvent;
    }, function (_unresolved_5) {
      AudioManager = _unresolved_5.AudioManager;
    }, function (_unresolved_6) {
      constant = _unresolved_6.constant;
    }, function (_unresolved_7) {
      resourceUtil = _unresolved_7.resourceUtil;
    }, function (_unresolved_8) {
      EffectManager = _unresolved_8.EffectManager;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "929b2OFUe5KerXUYCyETkcy", "fruit", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Vec3', 'Quat', 'ColliderComponent', 'RigidBodyComponent', 'math', 'AnimationState', 'view', 'director', 'CameraComponent', 'AnimationComponent', 'Prefab', 'Vec2', 'toDegree', 'ParticleSystemComponent', 'AnimationClip', 'find', 'ModelComponent', 'screen', 'game']);

      ({
        ccclass,
        property
      } = _decorator);
      q_1 = new Quat(); //临时变量

      v2_1 = new Vec2(); //临时变量，向量差

      v2_2 = new Vec2(); //临时变量

      v2_3 = new Vec2(); //临时变量

      v3_1 = new Vec3(); //临时变量
      //物品（水果、炸弹）脚本

      _export("Fruit", Fruit = (_dec = ccclass('Fruit'), _dec2 = property(Node), _dec3 = property(Node), _dec4 = property(Node), _dec5 = property(Prefab), _dec(_class = (_class2 = class Fruit extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "onePieceNode", _descriptor, this);

          //完整的物品（水果、炸弹）节点
          _initializerDefineProperty(this, "leftPieceNode", _descriptor2, this);

          //左半边物品（水果、炸弹）节点
          _initializerDefineProperty(this, "rightPieceNode", _descriptor3, this);

          //右半边物品（水果、炸弹）节点
          _initializerDefineProperty(this, "effectPrefabArray", _descriptor4, this);

          //物品（水果、炸弹）爆炸特效数组
          this.colliderOne = null;
          //整体物品（水果、炸弹）对应碰撞器
          this.fruitInfo = null;
          //物品（水果、炸弹）信息
          this.isTriggered = false;
          //是否被触碰到
          this._rigidBodyOne = null;
          //整体物品（水果、炸弹）的刚体组件
          this._rigidBodyLeft = null;
          //物品（水果、炸弹）左半边的刚体组件
          this._rigidBodyRight = null;
          //物品（水果、炸弹）右半边的刚体组件
          this._rotationOne = new Quat();
          //整体物品本地旋转
          this._rotationLeft = new Quat();
          //左半边物品本地旋转
          this._rotationRight = new Quat();
          //右半边物品本地旋转
          this._positionOne = new Vec3();
          //整体物品位置
          this._positionLeft = new Vec3();
          //左半边物品位置
          this._positionRight = new Vec3();
          //右半边物品位置
          this._scaleOne = new Vec3();
          //物品整体缩放大小
          this._ndTrail = null;
          //炸弹拖尾节点
          this._gameCamera = null;
          //3D相机组件
          this._scriptFightManager = null;
          //战斗管理脚本
          this._triggerNum = 0;
          //榴莲切割次数
          this._ndSuperCut = null;
          //榴莲切割特效节点
          this._ndBoomEffect = null;
          //爆炸特效节点
          this._timeTrigger = 0;
          //榴莲可以点击的时间
          this._hitPoint = new Vec3();
          //世界坐标系下的击中点
          this._endTouchPos = null;
          //滑动终止位置
          this._previousPos = null;
          //上一次的划中水果的位置,也就是上一次的endTouchPos
          this._scriptSpecialHit = null;
          //多次连击提示脚本
          this._screenPos = new Vec3();
          //屏幕坐标
          this._forcePoint = new Vec3(1, 0, 0);
          //整体物品作用点，相当于刚体的质心
          this._forcePoint1 = new Vec3(1, 0, 0);
          //左半边物品作用点，相当于刚体的质心
          this._forcePoint2 = new Vec3(1, 0, 0);
          //右半边物品作用点，相当于刚体的质心
          this._force = new Vec3();
          //力
          this._force1 = new Vec3();
          //力
          this._force2 = new Vec3();
          //力
          this._rotateCenterPoint = new Vec3();
          //旋转中心
          this._forceOne = new Vec3();
          //作用于整体物品的力
          this._forceLeft = new Vec3();
          //作用于左边物品的力
          this._forceRight = new Vec3();
          //作用于右边物品的力
          this._uiPoint1 = new Vec3();
          //屏幕坐标
          this._uiPoint2 = new Vec3();
          //屏幕坐标
          this._uiPoint3 = new Vec3();
          //屏幕坐标
          this._velocity = new Vec3();
          //刚体速度
          this._scale = new Vec3();
        }

        //缩放值
        onLoad() {
          var _director$getScene;

          //优化网格清理 
          var models = this.node.getComponentsInChildren(ModelComponent);
          models.forEach(value => {
            var _value$mesh;

            (_value$mesh = value.mesh) == null || _value$mesh._nativeAsset.slice(0, 0);
          });
          this._gameCamera = (_director$getScene = director.getScene()) == null ? void 0 : _director$getScene.getComponentInChildren(CameraComponent); //先展示整体水果，隐藏左右两半水果(等水果被切后onPieNode节点隐藏，左右两半的节点展示并向外弹开)

          this.onePieceNode.active = true;
          if (this.leftPieceNode) this.leftPieceNode.active = false;
          if (this.rightPieceNode) this.rightPieceNode.active = false; //获取刚体组件

          this._rigidBodyOne = this.onePieceNode.getComponent(RigidBodyComponent);
          if (this.leftPieceNode) this._rigidBodyLeft = this.leftPieceNode.getComponent(RigidBodyComponent);
          if (this.rightPieceNode) this._rigidBodyRight = this.rightPieceNode.getComponent(RigidBodyComponent); //整体水果碰撞器

          this.colliderOne = this.onePieceNode.getComponent(ColliderComponent); //获取初始角度

          this._rotationOne = this.onePieceNode.getRotation();
          if (this.leftPieceNode) this._rotationLeft = this.leftPieceNode.getRotation();
          if (this.rightPieceNode) this._rotationRight = this.rightPieceNode.getRotation(); //获取初始位置

          this._positionOne = this.onePieceNode.getPosition();
          if (this.leftPieceNode) this._positionLeft = this.leftPieceNode.getPosition();
          if (this.rightPieceNode) this._positionRight = this.rightPieceNode.getPosition();

          this._scaleOne.set(this.node.scale);
        }

        onEnable() {
          this.isTriggered = false;
          this.onePieceNode.on('onTrigger', this._onTrigger, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).on((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_SPEED_CHANGE, this._onGameSpeedChange, this);
        }

        onDisable() {
          this.onePieceNode.off('onTrigger', this._onTrigger, this);
          (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
            error: Error()
          }), ClientEvent) : ClientEvent).off((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).EVENT_NAME.ON_GAME_SPEED_CHANGE, this._onGameSpeedChange, this);
        }

        start() {// Your initialization goes here.
        }
        /**
         * 初始化水果
         * @param scriptFightManager 战斗管理脚本
         * @param fragmentInfo 子片段信息
         * @param fruitInfo //水果信息
         * @returns 
         */


        show(scriptFightManager, fragmentInfo, fruitInfo) {
          var _this$_gameCamera;

          this._scriptFightManager = scriptFightManager;
          this._triggerNum = 0;
          this.fruitInfo = fruitInfo; //展示整体水果和开启整体水果的刚体，隐藏左右两半的水果（一个水果模型包括完整和左右两半，当击中水果后整体水果消失，左右两半水果展示出来）

          this.colliderOne.enabled = true;
          this.onePieceNode.active = true;
          if (this.leftPieceNode) this.leftPieceNode.active = false;
          if (this.rightPieceNode) this.rightPieceNode.active = false;
          this.onePieceNode.setRotation(this._rotationOne);
          if (this.leftPieceNode) this.leftPieceNode.setRotation(this._rotationLeft);
          if (this.rightPieceNode) this.rightPieceNode.setRotation(this._rotationRight);
          this.onePieceNode.setPosition(this._positionOne);
          if (this.leftPieceNode) this.leftPieceNode.setPosition(this._positionLeft);
          if (this.rightPieceNode) this.rightPieceNode.setPosition(this._positionRight); //清除刚体状态

          this._rigidBodyOne.clearState();

          if (this.rightPieceNode) this._rigidBodyRight.clearState();
          if (this.leftPieceNode) this._rigidBodyLeft.clearState(); //解决近大远小的问题：保证离摄像机不管远近，同类水果大小看起来大体一致
          //(0 - this.node.position.z) 为距离
          //每隔0.4就多一倍大小

          var scale = (0 - this.node.position.z) / (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).INTERVAL_PER_LAYER_DISTANCE * this.fruitInfo.scale;
          this.node.setScale(this._scaleOne.x + scale, this._scaleOne.y + scale, this._scaleOne.z + scale);
          var forceX = fragmentInfo.forceX;
          (_this$_gameCamera = this._gameCamera) == null || _this$_gameCamera.worldToScreen(this.node.position, this._screenPos); //如果水果从右边出来则forceX为-forceX

          if (this._screenPos.x > screen.windowSize.width / 2) {
            forceX = -forceX;
          } //解决近高远低的问题：+15的原因是初始位置从-100调整为-300 为统一高度，y的力统一加15
          //(0 - this.node.position.z)是水果距离相机多远
          //(0 - this.node.position.z) / constant.INTERVAL_PER_LAYER_DISTANCE 是距离换算为层有几层


          var forceY = (0 - this.node.position.z) / (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).INTERVAL_PER_LAYER_DISTANCE * (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).INTERVAL_PER_LAYER_FORCE + fragmentInfo.forceY + 15; //帧率低则Y轴的力也降低

          var frameRatio = Number(game.frameRate) / (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_INIT_FRAME; //给水果施加力

          this._force.set(forceX * this._scriptFightManager.gameSpeed * frameRatio, forceY * this._scriptFightManager.gameSpeed * frameRatio, 0);

          this._rigidBodyOne.applyForce(this._force, this._forcePoint); //播放对应音效


          if (this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).FRUIT_TYPE.SPECIAL) {
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.DURIAN_FLY, true);
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.pauseSingleSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.BOMB_FLY);
          } else if (this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).FRUIT_TYPE.BOMB) {
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.BOMB_FLY, true);
          } else {
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.LAUNCH_FRUIT, false);
          } //播放炸弹拖尾特效


          if (this.fruitInfo.trailPath && this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).FRUIT_TYPE.BOMB) {
            //炸弹引线节点
            var ndBombDetonator = this.onePieceNode.getChildByName("detonator");
            (_crd && resourceUtil === void 0 ? (_reportPossibleCrUseOfresourceUtil({
              error: Error()
            }), resourceUtil) : resourceUtil).getEffect(this.fruitInfo.trailPath, (err, pf) => {
              //拖尾特效挂到炸弹引线上
              this._ndTrail = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                error: Error()
              }), PoolManager) : PoolManager).instance.getNode(pf, ndBombDetonator);

              var particleCom = this._ndTrail.getComponent(ParticleSystemComponent);

              if (this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).FRUIT_TYPE.BOMB) {
                particleCom = this._ndTrail.getComponentInChildren(ParticleSystemComponent);
              }

              particleCom.simulationSpeed = this._scriptFightManager.gameSpeed;
              particleCom.clear();
              particleCom.stop();
              particleCom.play();

              this._ndTrail.setScale(Number(this.fruitInfo.trailScale), Number(this.fruitInfo.trailScale), Number(this.fruitInfo.trailScale));
            });
          }
        }
        /**
         * 水果被玩家划到触发
         * @param hitPoint 世界坐标系下的击中点
         * @param endTouchPos 滑动终止位置 
         * @param previousPoint 上一次的划中水果的位置,也就是上一次的endTouchPos
         * @returns 
         */


        _onTrigger(hitPoint, endTouchPos, previousPoint) {
          var _this$_gameCamera2;

          if (!this._scriptFightManager.isGameStart || this._scriptFightManager.isGamePause || !this.isTriggered || this._gameCamera.worldToScreen(this.onePieceNode.worldPosition).y < -400) {
            return;
          }

          this._hitPoint = hitPoint;
          this._endTouchPos = endTouchPos.clone();
          this._previousPos = previousPoint.clone(); // console.log("endTouchPos", endTouchPos, "previousPoint", previousPoint)

          (_this$_gameCamera2 = this._gameCamera) == null || _this$_gameCamera2.convertToUINode(this.onePieceNode.worldPosition, find("Canvas"), this._uiPoint1); //如果是特殊水果（榴莲）且还没被切开

          if (this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).FRUIT_TYPE.SPECIAL && this.onePieceNode.active) {
            if (!this._triggerNum) {
              var _this$_gameCamera3, _this$_gameCamera4, _this$_gameCamera5;

              //降低游戏速度
              this._scriptFightManager.gameSpeed = 1 / 1000;
              (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
                error: Error()
              }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).EVENT_NAME.ON_GAME_SPEED_CHANGE, this._scriptFightManager.gameSpeed); //设置相机位置跟榴莲的x、y保持一致，z值保持不变

              var pos = (_this$_gameCamera3 = this._gameCamera) == null || (_this$_gameCamera3 = _this$_gameCamera3.node.parent) == null ? void 0 : _this$_gameCamera3.worldPosition;
              (_this$_gameCamera4 = this._gameCamera) == null || (_this$_gameCamera4 = _this$_gameCamera4.node.parent) == null || _this$_gameCamera4.setWorldPosition(this.onePieceNode.worldPosition.x, this.onePieceNode.worldPosition.y, pos == null ? void 0 : pos.z); //播放相机旋转动画

              var aniCom = (_this$_gameCamera5 = this._gameCamera) == null ? void 0 : _this$_gameCamera5.node.getComponent(AnimationComponent);
              var aniState = aniCom == null ? void 0 : aniCom.getState('camera01');
              aniState.wrapMode = AnimationClip.WrapMode.Normal;
              aniCom == null || aniCom.play();
              this._timeTrigger = 5;
            }

            this._triggerNum++;

            if (this._triggerNum > 1) {
              var _this$_gameCamera6;

              //播放榴莲击中文字
              if (!this._scriptSpecialHit) {
                this._playSpecialHit(this._uiPoint1);
              } else {
                this._scriptSpecialHit.show(this._triggerNum);
              } //每次点击的时候播放一次抖动的动画效果


              var _aniCom = (_this$_gameCamera6 = this._gameCamera) == null ? void 0 : _this$_gameCamera6.node.getComponent(AnimationComponent);

              _aniCom == null || _aniCom.play('camera02'); //当划中次数是10的倍数时则移动随机x、y值

              if (this._triggerNum % 10 === 0) {
                var _this$_gameCamera7, _this$_gameCamera8;

                var _pos = (_this$_gameCamera7 = this._gameCamera) == null || (_this$_gameCamera7 = _this$_gameCamera7.node.parent) == null ? void 0 : _this$_gameCamera7.worldPosition;

                var x = _pos.x + (math.random() > 0.5 ? math.randomRange(0.1, 0.2) : -math.randomRange(0.1, 0.2));
                var y = _pos.y + (math.random() > 0.5 ? math.randomRange(0.1, 0.2) : -math.randomRange(0.1, 0.2));
                console.log('camera', x - _pos.x + ':' + (y - _pos.y));
                (_this$_gameCamera8 = this._gameCamera) == null || (_this$_gameCamera8 = _this$_gameCamera8.node.parent) == null || _this$_gameCamera8.setWorldPosition(x, y, _pos.z);
              }
            }

            this._playSuperCut(); //击中一次加一分


            (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
              error: Error()
            }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).EVENT_NAME.ON_GET_SCORE, 1, (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).SCORE_TYPE.NORMAL, this._uiPoint1); //随机播放指定的音效

            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.playSound(Math.random() >= 0.5 ? (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.CUT_FRUIT_1 : (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.CUT_FRUIT_2, false);
          } else if (this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).FRUIT_TYPE.BOMB) {
            this.colliderOne.enabled = false; //划到炸弹则扣10分，且播放爆炸效果

            this._playBoom(() => {
              (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
                error: Error()
              }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).EVENT_NAME.ON_GET_SCORE, -10, (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).SCORE_TYPE.BOMB, this._uiPoint1);
            });
          } else {
            //划到普通水果
            this.colliderOne.enabled = false;
            (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
              error: Error()
            }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).EVENT_NAME.ON_GET_SCORE, 1, (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).SCORE_TYPE.NORMAL, this._uiPoint1); //精准命中再加10分

            if (this._hitCenter(endTouchPos, previousPoint)) (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
              error: Error()
            }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).EVENT_NAME.ON_GET_SCORE, 10, (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).SCORE_TYPE.PRECISE_HIT, this._uiPoint1);

            this._playBoom();

            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.playSound(Math.random() >= 0.5 ? (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.CUT_FRUIT_1 : (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.CUT_FRUIT_2, false);

            this._explode(hitPoint, 1);
          }
        }
        /**
         * 判断水果是否离开屏幕
         * @param node 
         * @returns 
         */


        _offScreen(node) {
          return node && node.active && this._gameCamera.worldToScreen(node.worldPosition).y < -200 / 720 * screen.windowSize.height;
        }
        /**
         * 水果切两半后的物理运动
         * @param hitPoint 击中位置
         * @param force 力
         */


        _explode(hitPoint, force) {
          (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
            error: Error()
          }), PoolManager) : PoolManager).instance.putNode(this._ndTrail); //隐藏完整的水果，展示分成两半的水果

          this.onePieceNode.active = false;
          this.leftPieceNode.active = true;
          this.rightPieceNode.active = true;
          this.leftPieceNode.setPosition(this.onePieceNode.getPosition());
          this.rightPieceNode.setPosition(this.onePieceNode.getPosition()); //旋转到对应切面

          Vec2.subtract(v2_1, this._previousPos, this._endTouchPos); //当前向量和指定向量角度，用来判断左右边

          var angle1 = new Vec2(0, 1).signAngle(Vec2.normalize(v2_1, v2_1)); //绕着z轴旋转

          Quat.rotateZ(q_1, this.leftPieceNode.rotation, angle1);
          v3_1.set(v2_1.x, v2_1.y, 0);
          this.leftPieceNode.setRotation(q_1);
          this.rightPieceNode.setRotation(q_1);
          Vec3.multiplyScalar(this._scale, this._scaleOne, 1 / this.fruitInfo.scale);
          var radio = Number(game.frameRate) / (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).GAME_INIT_FRAME; ////设置左半边
          //随机给两片水果反弹力

          var angle = math.toRadian(90); //绕z轴旋转指定弧度

          Vec3.rotateZ(this._force1, v3_1, this._rotateCenterPoint, angle);
          Vec3.multiplyScalar(this._force1, this._force1, (_crd && Util === void 0 ? (_reportPossibleCrUseOfUtil({
            error: Error()
          }), Util) : Util).getRandomInt(30, 40) * this._scriptFightManager.gameSpeed * force * radio);
          this._force1.z = 0; //作用点

          this._forcePoint1.set(angle1 > 0 ? -this._scale.x : this._scale.x, angle1 > 0 ? -this._scale.y : this._scale.y, this._scale.z); //左半边 刚体施加力


          this._rigidBodyLeft.applyForce(this._force1, this._forcePoint1); ////设置右半边


          angle = math.toRadian(-90);
          Vec3.rotateZ(this._force2, v3_1, this._rotateCenterPoint, angle);
          Vec3.multiplyScalar(this._force2, this._force2, (_crd && Util === void 0 ? (_reportPossibleCrUseOfUtil({
            error: Error()
          }), Util) : Util).getRandomInt(30, 40) * this._scriptFightManager.gameSpeed * force * radio);
          this._force2.z = 0;

          this._forcePoint2.set(angle1 > 0 ? -this._scale.x : this._scale.x, angle1 > 0 ? -this._scale.y : this._scale.y, this._scale.z);

          this._rigidBodyRight.applyForce(this._force2, this._forcePoint2);
        }
        /**
         * 播放爆炸特效
         * @param callback 回调函数
         */


        _playBoom(callback) {
          var r = (_crd && Util === void 0 ? (_reportPossibleCrUseOfUtil({
            error: Error()
          }), Util) : Util).getRandomInt(0, this.effectPrefabArray.length - 1);
          this._ndBoomEffect = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
            error: Error()
          }), PoolManager) : PoolManager).instance.getNode(this.effectPrefabArray[r], this.node.parent);

          if (this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).FRUIT_TYPE.BOMB) {
            var _this$_gameCamera9;

            (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.putNode(this.node);
            (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.putNode(this._ndTrail);
            var animation = (_this$_gameCamera9 = this._gameCamera) == null ? void 0 : _this$_gameCamera9.node.getComponent(AnimationComponent); //抖动动画

            animation == null || animation.play('cameraBomb');
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.stopSingleSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.BOMB_FLY);
            (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
              error: Error()
            }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).AUDIO_SOUND.BOMB_EXPLODE, false);
          }

          if (this.leftPieceNode) {
            var v = new Vec2();
            Vec2.subtract(v, this._endTouchPos, this._previousPos); // console.log('eulerAnglesLeft1', v);
            //两向量弧度

            var angle = Vec2.angle(new Vec2(0, 1), Vec2.normalize(v, v)); //弧度转角度

            var degree = math.toDegree(angle);
            var z = 0;

            if (v.x === 0) {
              z = degree;
            } else if (v.x > 0 && v.y > 0) {
              //第一象限
              z = -degree;
            } else if (v.x > 0 && v.y <= 0) {
              //第四象限
              z = -degree;
            } else if (v.x < 0 && v.y >= 0) {
              //第二象限
              z = degree;
            } else if (v.x < 0 && v.y < 0) {
              //第三象限
              z = degree;
            } //改变z轴运行后x，y会跟着改变写死初始值


            this._ndBoomEffect.setRotationFromEuler(90, 0, z);
          } //解决摄像机因左右，前后造成的显示问题


          var offsetZ = (3 + this.onePieceNode.worldPosition.z) / 3;

          this._ndBoomEffect.setWorldPosition(this.onePieceNode.worldPosition.x + 1.7 * offsetZ * this.onePieceNode.worldPosition.x, this.onePieceNode.worldPosition.y - 0.05 * offsetZ * this.onePieceNode.worldPosition.y, -3); //粒子大小


          var particleScale = this.fruitInfo.particleScale + 1.5;

          this._ndBoomEffect.setScale(particleScale, particleScale, particleScale);

          if (this.fruitInfo.type !== (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).FRUIT_TYPE.BOMB) {
            var _this$_ndBoomEffect$g;

            var ndEffect = (_this$_ndBoomEffect$g = this._ndBoomEffect.getComponentInChildren(ParticleSystemComponent)) == null ? void 0 : _this$_ndBoomEffect$g.node;
            ndEffect.setWorldPosition(this.onePieceNode.worldPosition.x, this.onePieceNode.worldPosition.y, this.onePieceNode.worldPosition.z); //z值越小，即离相机越来越远，则粒子的缩放越大

            var scale = this.fruitInfo.particleScale + (0 - this.node.position.z) / 1.5 * this.fruitInfo.particleScale; // console.log('aniNode scale', scale, -this.node.position.z, this.fruitInfo.particleScale);

            ndEffect.setWorldScale(scale, scale, scale);
          }

          (_crd && EffectManager === void 0 ? (_reportPossibleCrUseOfEffectManager({
            error: Error()
          }), EffectManager) : EffectManager).instance.playEffect(this._ndBoomEffect, true, true, this._scriptFightManager.gameSpeed, true, null, () => {
            callback && callback();
          });
        }
        /**
         * 判断是否精准击中
         * @param endTouchPos 
         * @param previousPoint 
         * @returns 
         */


        _hitCenter(endTouchPos, previousPoint) {
          var _this$_gameCamera10;

          var screenPos = (_this$_gameCamera10 = this._gameCamera) == null ? void 0 : _this$_gameCamera10.worldToScreen(this.node.worldPosition);
          Vec2.subtract(v2_2, endTouchPos, previousPoint);
          Vec2.subtract(v2_3, endTouchPos, new Vec2(screenPos.x, screenPos.y));
          var angle = Vec2.angle(v2_2, v2_3);
          var degree = Math.abs(toDegree(angle)); // console.log('hitCenter', degree);

          if (180 - degree < 5) return true;
          return false;
        }
        /**
         * 根据游戏速度改变对应刚体
         * @param speed 游戏速度
         * @param explode 是否爆炸
         * @param hitPoint 击中点
         * @param endTouchPos
         * @param previousPoint 
         * @returns 
         */


        _onGameSpeedChange(speed, explode, hitPoint, endTouchPos, previousPoint) {
          if (this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).FRUIT_TYPE.SPECIAL && explode) return;

          if (this.onePieceNode.active && explode && this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).FRUIT_TYPE.NORMAL) {
            this._onTrigger(hitPoint, endTouchPos, previousPoint);

            return;
          }

          if (this.rightPieceNode && this.rightPieceNode.active) {
            this._setVelocity(this._rigidBodyRight, speed);
          }

          if (this.leftPieceNode && this.leftPieceNode.active) {
            this._setVelocity(this._rigidBodyLeft, speed);
          }

          if (this.onePieceNode.active) {
            this._setVelocity(this._rigidBodyOne, speed);
          }
        }
        /**
         * 设置刚体速度
         * @param rigidBody 刚体
         * @param speed 速度
         */


        _setVelocity(rigidBody, speed) {
          rigidBody.getAngularVelocity(this._velocity);
          Vec3.multiplyScalar(this._velocity, this._velocity, speed);
          rigidBody.setAngularVelocity(this._velocity);
          rigidBody.getLinearVelocity(this._velocity);
          Vec3.multiplyScalar(this._velocity, this._velocity, speed);
          rigidBody.setLinearVelocity(this._velocity);
        }
        /**
         * 播放榴莲四周闪光特效
         */


        _playSuperCut() {
          (_crd && resourceUtil === void 0 ? (_reportPossibleCrUseOfresourceUtil({
            error: Error()
          }), resourceUtil) : resourceUtil).getEffect('superCut/superCut', (err, res) => {
            (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.putNode(this._ndSuperCut);
            var ndSuperCut = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.getNode(res, this.node.parent);
            ndSuperCut.setWorldPosition(this.onePieceNode.worldPosition);
            var particle = ndSuperCut.getComponentInChildren(ParticleSystemComponent);
            particle == null || particle.clear();
            particle == null || particle.stop();
            particle == null || particle.play();
            var ani = ndSuperCut.getComponent(AnimationComponent); //根据切割次数播放对应特效

            if (this._triggerNum < 8) {
              ani == null || ani.play('superCut0' + this._triggerNum);
              ani == null || ani.once(AnimationComponent.EventType.FINISHED, () => {
                (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                  error: Error()
                }), PoolManager) : PoolManager).instance.putNode(ndSuperCut);
              });
            } else {
              ani == null || ani.play('superCut08');
              this._ndSuperCut = ndSuperCut;
            }
          });
        }
        /**
         * 播放榴莲炸裂特效
         */


        _playSuperBoom() {
          (_crd && resourceUtil === void 0 ? (_reportPossibleCrUseOfresourceUtil({
            error: Error()
          }), resourceUtil) : resourceUtil).getEffect('superBomb/superBombAll', (err, res) => {
            var ndEffect = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.getNode(res, this.node.parent);
            ndEffect.setWorldPosition(this.onePieceNode.worldPosition);
            (_crd && EffectManager === void 0 ? (_reportPossibleCrUseOfEffectManager({
              error: Error()
            }), EffectManager) : EffectManager).instance.playEffect(ndEffect, true, true, this._scriptFightManager.gameSpeed, true, null, null);
          });
        }
        /**
         * 播放击中文字
         * @param pos 特效位置
         */


        _playSpecialHit(pos) {
          (_crd && resourceUtil === void 0 ? (_reportPossibleCrUseOfresourceUtil({
            error: Error()
          }), resourceUtil) : resourceUtil).getUIPrefabRes('common/specialHit', (err, res) => {
            if (!this._scriptSpecialHit) {
              var ndEffect = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                error: Error()
              }), PoolManager) : PoolManager).instance.getNode(res, find('Canvas'));
              ndEffect.setPosition(pos);
              this._scriptSpecialHit = ndEffect.getComponent('SpecialHit');
            }

            this._scriptSpecialHit.show(this._triggerNum);
          });
        }

        update(deltaTime) {
          //如果物品整体离开屏幕、或者左右半边离开屏幕
          if (this._offScreen(this.onePieceNode) || this._offScreen(this.rightPieceNode) && this._offScreen(this.leftPieceNode)) {
            //没有击中普通水果，整理水果离开屏幕
            if (this._offScreen(this.onePieceNode) && this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).FRUIT_TYPE.NORMAL && this._scriptFightManager.gameSpeed === 1) {
              var _this$_gameCamera11;

              (_this$_gameCamera11 = this._gameCamera) == null || _this$_gameCamera11.convertToUINode(this.onePieceNode.worldPosition, find("Canvas"), this._uiPoint2);
              (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
                error: Error()
              }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).EVENT_NAME.ON_GET_SCORE, 0, (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).SCORE_TYPE.NO_HIT_FRUIT, this._uiPoint2);
              (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
                error: Error()
              }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).AUDIO_SOUND.FRUIT_DROP, false);
            }

            (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.putNode(this.node);

            if (this._ndTrail && this._ndTrail.parent) {
              (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                error: Error()
              }), PoolManager) : PoolManager).instance.putNode(this._ndTrail);
            } //没有击中炸弹，炸弹离开屏幕


            if (this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).FRUIT_TYPE.BOMB) {
              (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
                error: Error()
              }), AudioManager) : AudioManager).instance.stopSingleSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).AUDIO_SOUND.BOMB_FLY);
            } //没有击中特殊水果，特殊水果离开屏幕


            if (this.fruitInfo.type === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).FRUIT_TYPE.SPECIAL) {
              (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
                error: Error()
              }), AudioManager) : AudioManager).instance.stopSingleSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                error: Error()
              }), constant) : constant).AUDIO_SOUND.DURIAN_FLY);
            }
          } //设置物品向下的力，如果游戏结束则向下的力越大


          if (this.rightPieceNode && this.rightPieceNode.active && this._scriptFightManager) {
            var y = -3 * this._scriptFightManager.gameSpeed;

            if (this._scriptFightManager.isGameEnd) {
              y = -10 * this._scriptFightManager.gameSpeed;
            }

            this._forceRight.set(0, y, 0);

            this._rigidBodyRight.applyForce(this._forceRight);
          }

          if (this.leftPieceNode && this.leftPieceNode.active && this._scriptFightManager) {
            var _y = -3 * this._scriptFightManager.gameSpeed;

            if (this._scriptFightManager.isGameEnd) {
              _y = -10 * this._scriptFightManager.gameSpeed;
            }

            this._forceLeft.set(0, _y, 0);

            this._rigidBodyLeft.applyForce(this._forceLeft);
          }

          if (this.onePieceNode.active && this._scriptFightManager) {
            var _y2 = -2 * this._scriptFightManager.gameSpeed;

            if (this._scriptFightManager.isGameEnd) {
              _y2 = -10 * this._scriptFightManager.gameSpeed;
            }

            this._forceOne.set(0, _y2, 0);

            this._rigidBodyOne.applyForce(this._forceOne);
          } //特殊水果（榴莲）


          if (this._triggerNum > 0 && !this._scriptFightManager.isGamePause) {
            this._timeTrigger -= deltaTime; //可点击触发时间为0或者游戏结束

            if (this._timeTrigger < 0 || this._scriptFightManager.isGameEnd) {
              var _this$_gameCamera12;

              //回收提示脚本
              if (this._scriptSpecialHit) {
                (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                  error: Error()
                }), PoolManager) : PoolManager).instance.putNode(this._scriptSpecialHit.node);
                this._scriptSpecialHit = null;
              }

              this.colliderOne.enabled = false;
              var score = this._triggerNum;
              this._triggerNum = 0;
              var aniCom = (_this$_gameCamera12 = this._gameCamera) == null ? void 0 : _this$_gameCamera12.node.getComponent(AnimationComponent);
              aniCom == null || aniCom.stop();
              var state = aniCom == null ? void 0 : aniCom.getState('camera01');
              state.wrapMode = AnimationClip.WrapMode.Reverse; //榴莲播放爆炸效果

              aniCom == null || aniCom.play();
              aniCom == null || aniCom.once(AnimationComponent.EventType.FINISHED, () => {
                var _this$_gameCamera13, _this$_gameCamera14;

                (_this$_gameCamera13 = this._gameCamera) == null || (_this$_gameCamera13 = _this$_gameCamera13.node.parent) == null || _this$_gameCamera13.setWorldPosition(0, 0, 0); // console.log('camera01 finish');

                (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                  error: Error()
                }), PoolManager) : PoolManager).instance.putNode(this._ndSuperCut);
                this._scriptFightManager.gameSpeed = 1;

                this._explode(this._hitPoint, 10); //加快游戏速度


                (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
                  error: Error()
                }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                  error: Error()
                }), constant) : constant).EVENT_NAME.ON_GAME_SPEED_CHANGE, 1000, true, this._hitPoint, this._endTouchPos, this._previousPos);

                this._playSuperBoom(); //分数提示


                (_this$_gameCamera14 = this._gameCamera) == null || _this$_gameCamera14.convertToUINode(this._hitPoint, find("Canvas"), this._uiPoint3);
                (_crd && ClientEvent === void 0 ? (_reportPossibleCrUseOfClientEvent({
                  error: Error()
                }), ClientEvent) : ClientEvent).dispatchEvent((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                  error: Error()
                }), constant) : constant).EVENT_NAME.ON_GET_SCORE, score, (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                  error: Error()
                }), constant) : constant).SCORE_TYPE.HIT_SPECIAL, this._uiPoint3);
                (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
                  error: Error()
                }), AudioManager) : AudioManager).instance.stopSingleSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                  error: Error()
                }), constant) : constant).AUDIO_SOUND.DURIAN_FLY);
                (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
                  error: Error()
                }), AudioManager) : AudioManager).instance.playSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                  error: Error()
                }), constant) : constant).AUDIO_SOUND.DURIAN_EXPLODE, false);
                (_crd && AudioManager === void 0 ? (_reportPossibleCrUseOfAudioManager({
                  error: Error()
                }), AudioManager) : AudioManager).instance.resumeSingleSound((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
                  error: Error()
                }), constant) : constant).AUDIO_SOUND.BOMB_FLY);
              });
            }
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "onePieceNode", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "leftPieceNode", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "rightPieceNode", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "effectPrefabArray", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=7e434d77364376d4f59a09c481157973fe02835b.js.map