System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Prefab, SpriteFrame, resources, error, instantiate, isValid, find, _dec, _class, _crd, ccclass, resourceUtil;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Prefab = _cc.Prefab;
      SpriteFrame = _cc.SpriteFrame;
      resources = _cc.resources;
      error = _cc.error;
      instantiate = _cc.instantiate;
      isValid = _cc.isValid;
      find = _cc.find;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "ae83aVxL39PnZdrO90+LiwZ", "resourceUtil", undefined);

      __checkObsolete__(['_decorator', 'Prefab', 'Node', 'SpriteComponent', 'SpriteFrame', 'resources', 'error', 'instantiate', 'isValid', 'find', 'TextAsset']);

      ({
        ccclass
      } = _decorator); //资源加载脚本

      _export("resourceUtil", resourceUtil = (_dec = ccclass("resourceUtil"), _dec(_class = class resourceUtil {
        /**
        * 加载资源
        * @param url   资源路径
        * @param type  资源类型
        * @param cb    回调
        * @method loadRes
        */
        static loadRes(url, type, cb) {
          resources.load(url, (err, res) => {
            if (err) {
              error(err.message || err);
              cb(err, res);
              return;
            }

            cb(null, res);
          });
        }
        /**
        * 获取多模型数据
        * @param path 资源路径
        * @param arrName 资源名称
        * @param progressCb 过程回调函数
        * @param completeCb 完成回调函数
        */


        static loadEffectRes(modulePath) {
          return new Promise((resolve, reject) => {
            this.loadRes("prefab/effect/" + modulePath, Prefab, (err, prefab) => {
              if (!err) {
                resolve && resolve(prefab);
              }
            });
          });
        }
        /**
        * 获取贴图资源
        * @param path 贴图路径
        * @returns 
        */


        static loadModelRes(modulePath) {
          return new Promise((resolve, reject) => {
            this.loadRes("prefab/model/" + modulePath, Prefab, (err, prefab) => {
              if (!err) {
                resolve && resolve(prefab);
              }
            });
          });
        }
        /**
         * 获取关卡数据
         * @param level 关卡
         * @param cb 回调函数
         */


        static getMap(level, cb) {
          var levelStr = 'map'; //前面补0

          if (level >= 100) {
            levelStr += level;
          } else if (level >= 10) {
            levelStr += '0' + level;
          } else {
            levelStr += '00' + level;
          }

          this.loadRes("map/config/" + levelStr, null, (err, txtAsset) => {
            if (err) {
              cb(err, txtAsset);
              return;
            }

            var content = '';

            if (txtAsset._file) {
              //@ts-ignore
              if (window['LZString']) {
                //@ts-ignore
                content = window['LZString'].decompressFromEncodedURIComponent(txtAsset._file);
              }

              var objJson = JSON.parse(content);
              cb(null, objJson);
            } else if (txtAsset.text) {
              //@ts-ignore
              if (window['LZString']) {
                //@ts-ignore
                content = window['LZString'].decompressFromEncodedURIComponent(txtAsset.text);
              }

              var _objJson = JSON.parse(content);

              cb(null, _objJson);
            } else if (txtAsset.json) {
              cb(null, txtAsset.json);
            } else {
              cb('failed');
            }
          });
        }
        /**
         * 获取关卡数据
         * @param type 关卡类型
         * @param arrName 资源名称
         * @param progressCb 过程回调函数
         * @param completeCb 完成回调函数
         */


        static getMapObj(type, arrName, progressCb, completeCb) {
          var arrUrls = [];

          for (var idx = 0; idx < arrName.length; idx++) {
            arrUrls.push("map/" + type + "/" + arrName[idx]);
          }

          resources.load(arrUrls, Prefab, progressCb, completeCb);
        }
        /**
        * 获取UI prefab
        * @param prefabPath prefab路径 
        * @param cb 回调函数
        */


        static getUIPrefabRes(prefabPath, cb) {
          if (cb === void 0) {
            cb = () => {};
          }

          this.loadRes("prefab/ui/" + prefabPath, Prefab, cb);
        }
        /**
         * 创建ui界面
         * @param path ui路径
         * @param cb 回调函数
         * @param parent 父节点
         */


        static createUI(path, cb, parent) {
          this.getUIPrefabRes(path, function (err, prefab) {
            if (err) return;
            var node = instantiate(prefab);
            node.setPosition(0, 0, 0);

            if (!parent) {
              parent = find("Canvas");
            }

            parent.addChild(node);
            cb && cb(null, node);
          });
        }
        /**
         * 获取文本数据
         * @param fileName 文件名
         * @param cb  回调函数
         */


        static getTextData(fileName, cb) {
          this.loadRes("datas/" + fileName, null, function (err, content) {
            if (err) {
              error(err.message || err);
              return;
            }

            var text = content.text;
            cb(err, text);
          });
        }

        static setSpriteFrame(path, sprite, cb) {
          this.loadRes(path + '/spriteFrame', SpriteFrame, function (err, sf) {
            if (err) {
              console.error('set sprite frame failed! err:', path, err);
              cb(err);
              return;
            }

            if (sprite && isValid(sprite)) {
              sprite.spriteFrame = sf;
              cb(null);
            }
          });
        }

        static getEffect(name, cb) {
          this.loadRes("prefab/effect/" + name, Prefab, cb);
        }

        static getFruit(name, cb) {
          var path = "prefab/fruit/" + name;
          this.loadRes(path, Prefab, cb);
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=f69e59cb44e8bb30282e1b695a231d28ef86d6d4.js.map