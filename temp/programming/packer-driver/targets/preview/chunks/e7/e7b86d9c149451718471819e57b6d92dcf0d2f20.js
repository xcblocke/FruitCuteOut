System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, _dec, _class, _crd, ccclass, property, wxAdapter;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "1610cSgeCdNOa1GP4/5VOz+", "wxAdapter", undefined);

      __checkObsolete__(['_decorator']);

      ({
        ccclass,
        property
      } = _decorator); //微信适配脚本

      _export("wxAdapter", wxAdapter = (_dec = ccclass("wxAdapter"), _dec(_class = class wxAdapter {
        static start() {
          this._checkUpdate();
        }
        /**
         * 开启微信手机端右上角分享功能
         * @param title 标题
         * @param imageUrl 图片链接
         * @returns 
         */


        static shareGame(title, imageUrl) {
          //@ts-ignore
          if (!window['wx']) {
            return;
          } //@ts-ignore


          wx.showShareMenu({
            withShareTicket: true,
            complete: () => {}
          }); //@ts-ignore

          if (wx.aldOnShareAppMessage) {
            //@ts-ignore
            wx.aldOnShareAppMessage(function () {
              // 用户点击了“转发”按钮
              return {
                title: title,
                imageUrl: imageUrl
              };
            });
          } else {
            //@ts-ignore
            wx.onShareAppMessage(function () {
              // 用户点击了“转发”按钮
              return {
                title: title,
                imageUrl: imageUrl
              };
            });
          }
        }
        /**
         * 检查是否有更新，微信小程序强制更新逻辑
         * @returns 
         */


        static _checkUpdate() {
          //@ts-ignore
          if (!window['wx']) {
            return;
          } //@ts-ignore


          if (wx.getUpdateManager) {
            //@ts-ignore
            var updateManager = wx.getUpdateManager(); //新的版本已经下载好

            updateManager.onUpdateReady(function () {
              //调用 applyUpdate 应用新版本并重启
              //@ts-ignore
              wx.showModal({
                title: '温馨提示',
                content: '新版本已经准备好，需重启应用',
                confirmText: '重启更新',
                success: function success(res) {
                  if (res.confirm) {
                    updateManager.applyUpdate();
                  }
                }
              });
            });
          }
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=e7b86d9c149451718471819e57b6d92dcf0d2f20.js.map