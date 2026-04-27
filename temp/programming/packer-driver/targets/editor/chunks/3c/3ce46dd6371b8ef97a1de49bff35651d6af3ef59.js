System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, constant, StorageManager, _dec, _class, _class2, _crd, ccclass, property, playerData;

  function _reportPossibleCrUseOfconstant(extras) {
    _reporterNs.report("constant", "./constant", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStorageManager(extras) {
    _reporterNs.report("StorageManager", "./storageManager", _context.meta, extras);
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
    }, function (_unresolved_2) {
      constant = _unresolved_2.constant;
    }, function (_unresolved_3) {
      StorageManager = _unresolved_3.StorageManager;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "98a07c7835JX7ic6+JOh45v", "playerData", undefined);

      __checkObsolete__(['_decorator', 'Component']);

      //玩家数据脚本
      ({
        ccclass,
        property
      } = _decorator);

      _export("playerData", playerData = (_dec = ccclass("playerData"), _dec(_class = (_class2 = class playerData extends Component {
        constructor(...args) {
          super(...args);
          this.userId = '';
          this.playerInfo = null;
          this.history = null;
          this.settings = null;
          this.isNewBee = false;
          //默认非新手
          this.dataVersion = '';
          this.signInInfo = null;
          this.isLoadFinished = false;
          this.serverTime = 0;
          this.localTime = 0;
          this.showCar = 0;
          this.isComeFromBalance = false;
        }

        static get instance() {
          if (this._instance) {
            return this._instance;
          }

          this._instance = new playerData();
          return this._instance;
        }

        loadGlobalCache() {
          let userId = (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.getUserId();

          if (userId) {
            this.userId = userId;
          }
        }

        loadFromCache() {
          //读取玩家基础数据
          this.playerInfo = this.loadDataByKey((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LOCAL_CACHE.PLAYER);
          this.history = this.loadDataByKey((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LOCAL_CACHE.HISTORY);
          this.settings = this.loadDataByKey((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LOCAL_CACHE.SETTINGS);
        }

        loadDataByKey(keyName) {
          let ret = {};
          let str = (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.getConfigData(keyName);

          if (str) {
            try {
              ret = JSON.parse(str);
            } catch (e) {
              ret = {};
            }
          }

          return ret;
        }
        /**
         * 生成玩家数据
         * @param loginData 
         */


        createPlayerInfo(loginData) {
          this.playerInfo = {};
          this.playerInfo.diamond = 0; //钻石总数

          this.playerInfo.gold = 0; //金币总数

          this.playerInfo.heart = 0; //爱心总数

          this.playerInfo.level = 1; //关卡

          this.playerInfo.fishingLevel = 1; //钓鱼等级

          this.playerInfo.gardenLevel = 1; //花园等级

          this.playerInfo.farmlandLevel = 1; //农田等级

          this.playerInfo.createDate = new Date(); //记录创建时间

          this.playerInfo.dictBuyTask = {};
          this.playerInfo.signInInfo = {}; //七日签到

          this.isNewBee = true; //区分新老玩家

          if (loginData) {
            for (let key in loginData) {
              this.playerInfo[key] = loginData[key];
            }
          } // if (!this.playerInfo.avatarUrl) {
          //     //随机个头像给他
          // }
          // this.playerInfo.dictTask = this.createRandTask();
          // this.playerInfo.taskDate = new Date(); //任务创建时间


          this.savePlayerInfoToLocalCache();
        }
        /**
         * 生成随机账户
         * @returns
         */


        generateRandomAccount() {
          this.userId = `${Date.now()}${0 | (Math.random() * 1000, 10)}`;
          (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.setUserId(this.userId);
        }

        saveAccount(userId) {
          this.userId = userId;
          (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.setUserId(userId);
        }
        /**
         * 保存玩家数据
         */


        savePlayerInfoToLocalCache() {
          (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.setConfigData((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LOCAL_CACHE.PLAYER, JSON.stringify(this.playerInfo));
        }
        /**
         * 当数据同步完毕，即被覆盖的情况下，需要将数据写入到本地缓存，以免数据丢失
         */


        saveAll() {
          (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.setConfigDataWithoutSave((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LOCAL_CACHE.PLAYER, JSON.stringify(this.playerInfo));
          (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.setConfigDataWithoutSave((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LOCAL_CACHE.HISTORY, JSON.stringify(this.history));
          (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.setConfigDataWithoutSave((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LOCAL_CACHE.SETTINGS, JSON.stringify(this.settings)); // StorageManager.instance.setConfigDataWithoutSave(constant.LOCAL_CACHE.BAG, JSON.stringify(this.bag));

          (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.setConfigData((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
            error: Error()
          }), constant) : constant).LOCAL_CACHE.DATA_VERSION, this.dataVersion);
        }
        /**
         * 更新用户信息
         * 例如钻石，金币，道具
         * @param {String} key
         * @param {Number} value
         */


        updatePlayerInfo(key, value) {
          let isChanged = false;

          if (this.playerInfo.hasOwnProperty(key)) {
            if (typeof value === 'number') {
              isChanged = true;
              this.playerInfo[key] += value;

              if (this.playerInfo[key] < 0) {
                this.playerInfo[key] = 0;
              } //return;

            } else if (typeof value === 'boolean' || typeof value === 'string') {
              isChanged = true;
              this.playerInfo[key] = value;
            }
          }

          if (isChanged) {
            //有修改就保存到localcache
            (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
              error: Error()
            }), StorageManager) : StorageManager).instance.setConfigData((_crd && constant === void 0 ? (_reportPossibleCrUseOfconstant({
              error: Error()
            }), constant) : constant).LOCAL_CACHE.PLAYER, JSON.stringify(this.playerInfo));
          }
        }

        clear() {
          this.playerInfo = {};
          this.settings = {};
          this.saveAll();
        }

      }, _class2._instance = void 0, _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=3ce46dd6371b8ef97a1de49bff35651d6af3ef59.js.map