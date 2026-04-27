System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, LabelComponent, tween, Vec3, UITransform, screen, PoolManager, constant, i18n, _dec, _class, _crd, ccclass, property, FightTip;

  function _reportPossibleCrUseOfPoolManager(extras) {
    _reporterNs.report("PoolManager", "./../../framework/poolManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfconstant(extras) {
    _reporterNs.report("constant", "./../../framework/constant", _context.meta, extras);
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
      LabelComponent = _cc.LabelComponent;
      tween = _cc.tween;
      Vec3 = _cc.Vec3;
      UITransform = _cc.UITransform;
      screen = _cc.screen;
    }, function (_unresolved_2) {
      PoolManager = _unresolved_2.PoolManager;
    }, function (_unresolved_3) {
      constant = _unresolved_3.constant;
    }, function (_unresolved_4) {
      i18n = _unresolved_4;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "a40a7IoP99BQpnL1VHiLpfx", "fightTip", undefined);

      __checkObsolete__(['_decorator', 'Component', 'LabelComponent', 'tween', 'Vec3', 'UITransform', 'view', 'screen']);

      ({
        ccclass,
        property
      } = _decorator); //战斗提示脚本

      _export("FightTip", FightTip = (_dec = ccclass('FightTip'), _dec(_class = class FightTip extends Component {
        constructor(...args) {
          super(...args);
          this._tweenTip = null;
          //缓动对象
          this._costTime = 1.5;
          //耗时
          this._oriEuler = new Vec3();
          //初始角度
          this._scale1 = new Vec3();
          //缩放1
          this._scale2 = new Vec3();
        }

        //缩放2
        start() {// Your initialization goes here.
        }
        /**
         * 展示战斗提示
         * @param tipType 提示类型
         * @param hitNum 数量
         * @param callback 回调函数
         */


        show(tipType, hitNum, callback) {
          var _arrChildren$tipType$, _arrChildren$tipType$3, _arrChildren$tipType$4;

          i18n.updateSceneRenderers();

          this._closeTweenTip();

          this._oriEuler.set(0, 0, 0);

          this.node.eulerAngles = this._oriEuler;
          this.node.setScale(0.7, 0.7, 0.7);
          let arrChildren = this.node.children;
          arrChildren.forEach(item => {
            item.active = false;
          });
          let lbHitNum, lbScore;
          arrChildren[tipType].active = true;
          lbHitNum = (_arrChildren$tipType$ = arrChildren[tipType].getChildByName('hitNum')) == null ? void 0 : _arrChildren$tipType$.getComponent(LabelComponent);
          lbHitNum && (lbHitNum.string = String(hitNum));

          if (tipType === (_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).TIP_TYPE.SPECIAL_HIT_EXPLODE) {
            var _arrChildren$tipType$2;

            lbScore = (_arrChildren$tipType$2 = arrChildren[tipType].getChildByName('score')) == null || (_arrChildren$tipType$2 = _arrChildren$tipType$2.getChildByName('scoreNum')) == null ? void 0 : _arrChildren$tipType$2.getComponent(LabelComponent);
            lbScore && (lbScore.string = String(hitNum));
          }

          let pos = this.node.getPosition();
          let width = (_arrChildren$tipType$3 = arrChildren[tipType].getComponent(UITransform)) == null ? void 0 : _arrChildren$tipType$3.width;
          let height = (_arrChildren$tipType$4 = arrChildren[tipType].getComponent(UITransform)) == null ? void 0 : _arrChildren$tipType$4.height;

          if (Math.abs(pos.x) + width / 2 > screen.windowSize.width / 2) {
            let w = screen.windowSize.width / 2 - width / 2;
            pos.x = pos.x > 0 ? w : -w;
          }

          if (Math.abs(pos.y) + height / 2 > screen.windowSize.height / 2) {
            let h = screen.windowSize.height / 2 - height / 2;
            pos.y = pos.y > 0 ? h : -h;
          }

          this.node.setPosition(pos);

          this._scale1.set(1, 1, 1);

          this._scale2.set(1, 1, 1);

          this._tweenTip = tween(this.node).to(this._costTime * 0.4, {
            scale: this._scale1
          }, {
            easing: 'backOutIn'
          }).to(this._costTime * 0.2, {
            scale: this._scale2
          }).call(() => {
            this._closeTweenTip();

            (_crd && PoolManager === void 0 ? (_reportPossibleCrUseOfPoolManager({
              error: Error()
            }), PoolManager) : PoolManager).instance.putNode(this.node);
            callback && callback();
          }).start();
        }
        /**
         * 重置缓动对象
         */


        _closeTweenTip() {
          if (this._tweenTip) {
            this._tweenTip.stop();

            this._tweenTip = null;
          }
        } // update (deltaTime: number) {
        //     // Your update function goes here.
        // }


      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=5e1ea80a20f83ce161e42234c904d2e3292b9ad3.js.map