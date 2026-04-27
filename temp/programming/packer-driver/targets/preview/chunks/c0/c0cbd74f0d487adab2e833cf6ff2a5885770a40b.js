System.register(["cc", "__unresolved_0"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, LabelComponent, UITransform, tween, Vec3, math, screen, i18n, _dec, _dec2, _class, _class2, _descriptor, _crd, ccclass, property, SpecialHit;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      LabelComponent = _cc.LabelComponent;
      UITransform = _cc.UITransform;
      tween = _cc.tween;
      Vec3 = _cc.Vec3;
      math = _cc.math;
      screen = _cc.screen;
    }, function (_unresolved_) {
      i18n = _unresolved_;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "6c32caYQA5IMKKRvDYX4Xhv", "specialHit", undefined);

      __checkObsolete__(['_decorator', 'Component', 'LabelComponent', 'view', 'UITransform', 'tween', 'Vec3', 'math', 'screen']);

      //多次连击提示脚本
      ({
        ccclass,
        property
      } = _decorator);

      _export("SpecialHit", SpecialHit = (_dec = ccclass('SpecialHit'), _dec2 = property(LabelComponent), _dec(_class = (_class2 = class SpecialHit extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "lbHitNum", _descriptor, this);

          //文本组件
          this._tweenTip = null;
          //缓动对象
          this._scale1 = new Vec3();
          //缩放1
          this._scale2 = new Vec3();
          //缩放2
          this._scale3 = new Vec3();
        }

        //缩放3
        start() {}
        /**
         * 展示提示
         * @param hitNum 击中数量
         */


        show(hitNum) {
          var _this$node$getCompone, _this$node$getCompone2;

          i18n.updateSceneRenderers();

          this._closeTweenTip();

          if (hitNum === 2) {
            var scale1 = math.randomRange(0.6, 1.5);
            var scale2 = math.randomRange(0.6, 1.5);

            this._scale1.set(scale1, scale1, scale1);

            this._scale2.set(scale2, scale2, scale2);

            this.lbHitNum.string = String(hitNum);
            this._tweenTip = tween(this.node).to(0.05, {
              scale: this._scale1
            }, {
              easing: 'backOutIn'
            }).to(0.05, {
              scale: this._scale2
            }).call(() => {
              this._closeTweenTip();
            }).start();
          } else {
            var _scale = math.randomRange(0.6, 1.5);

            var _scale2 = math.randomRange(0.6, 1.5);

            var scale3 = math.randomRange(0.6, 1.5);

            this._scale1.set(_scale, _scale, _scale);

            this._scale2.set(_scale2, _scale2, _scale2);

            this._scale3.set(scale3, scale3, scale3);

            this._tweenTip = tween(this.node).to(0.05, {
              scale: this._scale1
            }).call(() => {
              this._closeTweenTip();

              this.lbHitNum.string = String(hitNum);
              this._tweenTip = tween(this.node).to(0.05, {
                scale: this._scale2
              }).to(0.05, {
                scale: this._scale3
              }).call(() => {
                this._closeTweenTip();
              }).start();
            }).start();
          } //下面的处理是为了让文本内容始终保持在界面内


          var pos = this.node.getPosition();
          var width = (_this$node$getCompone = this.node.getComponent(UITransform)) == null ? void 0 : _this$node$getCompone.width;
          var height = (_this$node$getCompone2 = this.node.getComponent(UITransform)) == null ? void 0 : _this$node$getCompone2.height;

          if (Math.abs(pos.x) + width / 2 > screen.windowSize.width / 2) {
            var w = screen.windowSize.width / 2 - width / 2;
            pos.x = pos.x > 0 ? w : -w;
          }

          if (Math.abs(pos.y) + height / 2 > screen.windowSize.height / 2) {
            var h = screen.windowSize.height / 2 - height / 2;
            pos.y = pos.y > 0 ? h : -h;
          }

          this.node.setPosition(pos);
        }
        /**
         * 关闭缓动
         */


        _closeTweenTip() {
          if (this._tweenTip) {
            this._tweenTip.stop();

            this._tweenTip = null;
          }
        } // update (deltaTime: number) {
        //     // [4]
        // }


      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "lbHitNum", [_dec2], {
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
//# sourceMappingURL=c0cbd74f0d487adab2e833cf6ff2a5885770a40b.js.map