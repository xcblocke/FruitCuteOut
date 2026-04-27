System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, LabelComponent, _dec, _class, _crd, ccclass, property, NumItem;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      LabelComponent = _cc.LabelComponent;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "2f418aVQoNGmpQuWcTOnOdo", "numItem", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'LabelComponent']);

      ({
        ccclass,
        property
      } = _decorator); //数字脚本

      _export("NumItem", NumItem = (_dec = ccclass('NumItem'), _dec(_class = class NumItem extends Component {
        /**
         * 初始化数字
         * @param curNum 
         */
        init(curNum) {
          var lbTxt = this.node.getComponent(LabelComponent);
          lbTxt.string = String(curNum % 10);
        }

      }) || _class));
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
//# sourceMappingURL=e6fe1d949d7e591796e966b0cf2b0df864632e73.js.map