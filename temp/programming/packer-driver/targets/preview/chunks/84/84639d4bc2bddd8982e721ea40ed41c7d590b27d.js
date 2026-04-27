System.register(["cc", "__unresolved_0"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, i18n, _decorator, Component, Material, MeshRenderer, _dec, _dec2, _class, _class2, _descriptor, _descriptor2, _dec3, _dec4, _class4, _class5, _descriptor3, _crd, ccclass, property, executeInEditMode, LocalizedMaterialItem, LocalizedMaterial;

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
      Material = _cc.Material;
      MeshRenderer = _cc.MeshRenderer;
    }, function (_unresolved_) {
      i18n = _unresolved_;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "35069qDXPFL47Ep1p+WLvRd", "LocalizedMaterial", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Material', 'MeshRenderer']);

      ({
        ccclass,
        property,
        executeInEditMode
      } = _decorator);
      LocalizedMaterialItem = (_dec = ccclass('LocalizedMaterialItem'), _dec2 = property({
        type: Material
      }), _dec(_class = (_class2 = class LocalizedMaterialItem {
        constructor() {
          _initializerDefineProperty(this, "language", _descriptor, this);

          _initializerDefineProperty(this, "material", _descriptor2, this);
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "language", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'zh';
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "material", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class);

      _export("LocalizedMaterial", LocalizedMaterial = (_dec3 = ccclass('LocalizedMaterial'), _dec4 = property({
        type: LocalizedMaterialItem
      }), _dec3(_class4 = executeInEditMode(_class4 = (_class5 = class LocalizedMaterial extends Component {
        constructor() {
          super(...arguments);
          this.mesh = null;

          _initializerDefineProperty(this, "materialsList", _descriptor3, this);
        }

        onLoad() {
          if (!i18n.ready) {
            i18n.init('zh');
          }

          this.fetchRender();
        }

        fetchRender() {
          var mesh = this.getComponent(MeshRenderer);

          if (mesh) {
            this.mesh = mesh;
            this.updateMat();
            return;
          }
        }

        updateMat() {
          for (var i = 0; i < this.materialsList.length; i++) {
            var item = this.materialsList[i]; // @ts-ignore

            if (item.language === i18n._language) {
              // @ts-ignore
              this.mesh && this.mesh.setMaterial(item.material, 0);
            }
          }
        }

      }, (_descriptor3 = _applyDecoratedDescriptor(_class5.prototype, "materialsList", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      })), _class5)) || _class4) || _class4));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=84639d4bc2bddd8982e721ea40ed41c7d590b27d.js.map