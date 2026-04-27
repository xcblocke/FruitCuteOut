System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, PoolManager, _decorator, Component, Node, tween, Prefab, Vec3, UITransform, NumItem, _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _crd, ccclass, property, NumScroll;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfPoolManager(extras) {
    _reporterNs.report("PoolManager", "./../../framework/poolManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfNumItem(extras) {
    _reporterNs.report("NumItem", "./numItem", _context.meta, extras);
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
      tween = _cc.tween;
      Prefab = _cc.Prefab;
      Vec3 = _cc.Vec3;
      UITransform = _cc.UITransform;
    }, function (_unresolved_2) {
      PoolManager = _unresolved_2.PoolManager;
    }, function (_unresolved_3) {
      NumItem = _unresolved_3.NumItem;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "486dcmstW5IQqEUPDgOvllC", "numScroll", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'tween', 'Prefab', 'Vec3', 'UITransform']);

      ({
        ccclass,
        property
      } = _decorator); //控制数字滚动

      _export("NumScroll", NumScroll = (_dec = ccclass('NumScroll'), _dec2 = property(Node), _dec3 = property(Prefab), _dec(_class = (_class2 = class NumScroll extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "ndContent", _descriptor, this);

          //文字节点容器
          _initializerDefineProperty(this, "pfNumItem", _descriptor2, this);

          //文字预制体
          this._tweenNum = null;
          //缓动对象
          this._unitHeight = 0;
          //单元高度
          this._targetNum = 0;
          //目标数字
          this._curNum = 0;
          //当前数字
          this._targetPos = new Vec3();
        }

        //目标位置
        start() {}

        onDisable() {
          this._recycle();
        }
        /**
         * 开始滚动数字
         * @param targetNum 目标数字
         * @param index 第几位数字
         * @param callback 回调函数
         */


        startScroll(targetNum, index, callback) {
          var _ndPrepare$getCompone;

          this._curNum = 1;
          this._targetNum = targetNum; //预备下一个节点

          var ndPrepare = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
            error: Error()
          }), PoolManager) : PoolManager).instance.getNode(this.pfNumItem, this.ndContent);
          var itemScript = ndPrepare.getComponent(_crd && NumItem === void 0 ? (_reportPossibleCrUseOfNumItem({
            error: Error()
          }), NumItem) : NumItem);
          itemScript == null || itemScript.init(this._curNum);
          var height = (_ndPrepare$getCompone = ndPrepare.getComponent(UITransform)) == null ? void 0 : _ndPrepare$getCompone.contentSize.height;
          height && (this._unitHeight = height);
          this.ndContent.setPosition(0, 0, 0); //切换数字总数，注意从0开始，所以后面加1

          var totalNum = (2 + index) * 10 + this._targetNum + 1; //目标高度

          var targetHeight = (totalNum - 0.5) * this._unitHeight;
          var costTime = totalNum * 0.1;

          this._closeTween();

          var oriPos = this.ndContent.position;
          this.ndContent.setPosition(oriPos.x, height * 0.5, oriPos.z);

          this._targetPos.set(oriPos.x, targetHeight, oriPos.z);

          this._tweenNum = tween(this.ndContent).delay(index * 0.2).to(costTime, {
            position: this._targetPos
          }, {
            easing: 'quadInOut'
          }).call(() => {
            callback && callback();

            this._closeTween();

            this._unitHeight = 0;
          }).start();
        }
        /**
         * 关闭缓动对象
         */


        _closeTween() {
          if (this._tweenNum) {
            this._tweenNum.stop();

            this._tweenNum = null;
          }
        }
        /**
         * 回收数字容器下的子节点
         */


        _recycle() {
          //除了第一节点，其他都回收，并将第一个点的位置重置
          for (var i = this.ndContent.children.length - 1; i >= 0; i--) {
            if (this.ndContent.children.length >= 2) {
              var element = this.ndContent.children[i - 1];

              if (element) {
                (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                  error: Error()
                }), PoolManager) : PoolManager).instance.putNode(element);
              }
            }
          }

          var ndFirst = this.ndContent.children[0];
          ndFirst.setPosition(0, 0, 0);
          this.ndContent.setPosition(0, 0, 0);
        }

        update(deltaTime) {
          if (this.ndContent.children.length && this._unitHeight) {
            var ndLast = this.ndContent.children[this.ndContent.children.length - 1]; //最后一个节点的Y值大于父节点Y值就新创建一个

            if (ndLast.worldPosition.y >= this.node.worldPosition.y) {
              this._curNum += 1;
              var ndItem = (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
                error: Error()
              }), PoolManager) : PoolManager).instance.getNode(this.pfNumItem, this.ndContent); //刷新数字

              var scriptNumItem = ndItem.getComponent(_crd && NumItem === void 0 ? (_reportPossibleCrUseOfNumItem({
                error: Error()
              }), NumItem) : NumItem);
              scriptNumItem == null || scriptNumItem.init(this._curNum);
            }
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "ndContent", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "pfNumItem", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      /**
       * [1] Class member could be defined like this.
       * [2] Use `property` decorator if your want the member to be serializable.
       * [3] Your initialization goes here.
       * [4] Your update function goes here.
       *
       * Learn more about scripting: https://docs.cocos.com/creator/3.0/manual/en/scripting/
       * Learn more about CCClass: https://docs.cocos.com/creator/3.0/manual/en/scripting/ccclass.html
       * Learn more about life-cycle callbacks: https://docs.cocos.com/creator/3.0/manual/en/scripting/life-cycle-callbacks.html
       */


      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=0366cb0055db7b277fa0c9168de623b45ca331fc.js.map