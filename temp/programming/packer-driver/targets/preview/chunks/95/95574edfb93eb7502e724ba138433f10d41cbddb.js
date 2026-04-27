System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, AudioClip, AudioSource, StorageManager, resourceUtil, Lodash, _dec, _class, _class2, _crd, ccclass, property, AudioManager;

  function _reportPossibleCrUseOfStorageManager(extras) {
    _reporterNs.report("StorageManager", "./storageManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfresourceUtil(extras) {
    _reporterNs.report("resourceUtil", "./resourceUtil", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLodash(extras) {
    _reporterNs.report("Lodash", "./lodash", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      AudioClip = _cc.AudioClip;
      AudioSource = _cc.AudioSource;
    }, function (_unresolved_2) {
      StorageManager = _unresolved_2.StorageManager;
    }, function (_unresolved_3) {
      resourceUtil = _unresolved_3.resourceUtil;
    }, function (_unresolved_4) {
      Lodash = _unresolved_4.Lodash;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "de0e8WLqVNNv6s86nwtTHUX", "audioManager", undefined);

      __checkObsolete__(['_decorator', 'Node', 'AudioClip', 'AudioSource']);

      ({
        ccclass,
        property
      } = _decorator); //音乐管理脚本

      _export("AudioManager", AudioManager = (_dec = ccclass("AudioManager"), _dec(_class = (_class2 = class AudioManager {
        constructor() {
          this._persistRootNode = null;
          this._audioSources = [];
          this.dictWeaponSoundIndex = {};
          this.musicVolume = 0.8;
          this.soundVolume = 1;
          this.audios = {};
          this.arrSound = [];
        }

        static get instance() {
          if (this._instance) {
            return this._instance;
          }

          this._instance = new AudioManager();
          return this._instance;
        }

        init(persistRootNode) {
          this._persistRootNode = persistRootNode; // this.musicVolume = this.getAudioSetting(true) ? 0.8: 0;
          // this.soundVolume = this.getAudioSetting(false) ? 1 : 0;

          var musicState = this.getAudioSetting(true);
          var soundState = this.getAudioSetting(false);
          var isPlayAudio = true; // if (window.jsb) {
          //     //获取安卓是否可以播放音乐，例如打电话时候音乐关闭
          //     isPlayAudio = jsb.reflection.callStaticMethod('com/cocos/game/AppActivity', 'isPlayAudio', '()Z');
          //     jsb.reflection.callStaticMethod('com/cocos/game/AppActivity', 'setSwitchState', '(Z)V', musicState);
          // }

          this.musicVolume = isPlayAudio && musicState ? 0.8 : 0;
          this.soundVolume = isPlayAudio && soundState ? 1 : 0;
        }

        _getAudioSource(clip) {
          var result;

          for (var i = 0; i < this._audioSources.length; ++i) {
            var audioSource = this._audioSources[i];

            if (!audioSource.playing) {
              result = audioSource;
              break;
            }
          }

          if (!result) {
            result = this._persistRootNode.addComponent(AudioSource);

            this._audioSources.push(result);
          }

          result.node.off(AudioSource.EventType.ENDED);
          result.clip = clip;
          result.currentTime = 0;
          return result;
        }

        getAudioSetting(isMusic) {
          var state;

          if (isMusic) {
            state = (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
              error: Error()
            }), StorageManager) : StorageManager).instance.getGlobalData('music');
          } else {
            state = (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
              error: Error()
            }), StorageManager) : StorageManager).instance.getGlobalData('sound');
          } // console.log('Config for [' + (isMusic ? 'Music' : 'Sound') + '] is ' + state);


          return !state || state === 'true' ? true : false;
        }
        /**
         * 播放音乐
         * @param {String} name 音乐名称可通过constants.AUDIO_MUSIC 获取
         * @param {Boolean} loop 是否循环播放
         */


        playMusic(name, loop) {
          var path = 'audio/music/' + name; //微信特殊处理，除一开场的音乐，其余的放在子包里头
          // if (name !== 'click') {
          //     path =  path; //微信特殊处理，除一开场的音乐，其余的放在子包里头
          // }

          (_crd && resourceUtil === void 0 ? (_reportPossibleCrUseOfresourceUtil({
            error: Error()
          }), resourceUtil) : resourceUtil).loadRes(path, AudioClip, (err, clip) => {
            var source = this._getAudioSource(clip);

            var tmp = {
              source,
              isMusic: true
            };
            if (typeof this.audios[name] === 'undefined') this.audios[name] = [];
            this.audios[name].push(tmp);
            source.volume = this.musicVolume;
            source.loop = loop;
            source.play();
          });
        }
        /**
         * 播放音效
         * @param {String} name 音效名称可通过constants.AUDIO_SOUND 获取
         * @param {Boolean} loop 是否循环播放
         */


        playSound(name, loop) {
          if (loop === void 0) {
            loop = false;
          }

          if (!this.soundVolume) {
            return;
          } //音效一般是多个的，不会只有一个


          var path = 'audio/sound/'; // if (name !== 'click') {
          //     path = path; //微信特殊处理，除一开场的音乐，其余的放在子包里头
          // }

          (_crd && resourceUtil === void 0 ? (_reportPossibleCrUseOfresourceUtil({
            error: Error()
          }), resourceUtil) : resourceUtil).loadRes(path + name, AudioClip, (err, clip) => {
            var source = this._getAudioSource(clip);

            var tmp = {
              source,
              isMusic: false
            };
            this.arrSound.push(tmp);

            if (loop) {
              if (typeof this.audios[name] === 'undefined') this.audios[name] = [];
              this.audios[name].push(tmp);
            }

            source.volume = this.soundVolume;
            source.loop = loop;
            source.play();
            source.node.on(AudioSource.EventType.ENDED, () => {
              (_crd && Lodash === void 0 ? (_reportPossibleCrUseOfLodash({
                error: Error()
              }), Lodash) : Lodash).remove(this.arrSound, obj => {
                return obj.source === tmp.source;
              });
            });
          });
        }

        stop(name) {
          if (this.audios.hasOwnProperty(name)) {
            var audios = this.audios[name];
            var audio = audios.pop();
            if (audio) audio.source.stop();
          }
        }

        stopAll() {
          for (var i in this.audios) {
            if (this.audios.hasOwnProperty(i)) {
              var audios = this.audios[i];
              audios.forEach(value => {
                value.source.stop();
              });
              this.audios[i] = [];
            }
          }
        }

        setMusic(flag) {
          this.musicVolume = flag;

          for (var item in this.audios) {
            if (this.audios.hasOwnProperty(item) && this.audios[item].isMusic) {
              // this.changeState(item, flag);
              var audios = this.audios[item];
              audios.forEach(value => {
                value.source.volume = this.musicVolume;
              });
            }
          }
        } //看广告时先将音乐暂停


        pauseAll() {
          console.log("pause all music!!!");

          for (var item in this.audios) {
            if (this.audios.hasOwnProperty(item)) {
              var audios = this.audios[item];
              audios.forEach(value => {
                value.source.pause();
              });
            }
          }
        }

        resumeAll() {
          for (var item in this.audios) {
            if (this.audios.hasOwnProperty(item)) {
              var audios = this.audios[item];
              audios.forEach(value => {
                value.source.play();
              });
            }
          }
        }

        openMusic() {
          this.setMusic(0.8);
          (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.setGlobalData('music', 'true');
        }

        closeMusic() {
          this.setMusic(0);
          (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.setGlobalData('music', 'false');
        }

        openSound() {
          this.setSound(1);
          (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.setGlobalData('sound', 'true');
        }

        closeSound() {
          this.setSound(0);
          (_crd && StorageManager === void 0 ? (_reportPossibleCrUseOfStorageManager({
            error: Error()
          }), StorageManager) : StorageManager).instance.setGlobalData('sound', 'false');
        }

        setSound(flag) {
          this.soundVolume = flag;

          for (var item in this.audios) {
            if (this.audios.hasOwnProperty(item) && !this.audios[item].isMusic) {
              // this.changeState(item, flag);
              var audios = this.audios[item];
              audios.forEach(value => {
                value.source.volume = this.soundVolume;
              });
            }
          }

          for (var idx = 0; idx < this.arrSound.length; idx++) {
            var audio = this.arrSound[idx];
            audio.source.volume = this.soundVolume;
          }
        }

        stopSingleSound(name) {
          if (this.audios.hasOwnProperty(name) && !this.audios[name].isMusic) {
            var audios = this.audios[name];
            var audio = audios.pop();
            if (audio) audio.source.stop();
          }
        }

        resumeSingleSound(name) {
          if (this.audios.hasOwnProperty(name) && !this.audios[name].isMusic) {
            var audios = this.audios[name];
            audios.forEach(value => {
              value.source.play();
            });
          }
        }

        pauseSingleSound(name) {
          if (this.audios.hasOwnProperty(name) && !this.audios[name].isMusic) {
            var audios = this.audios[name];
            audios.forEach(value => {
              value.source.pause();
            });
          }
        }

      }, _class2._instance = void 0, _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=95574edfb93eb7502e724ba138433f10d41cbddb.js.map