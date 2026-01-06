/**
 * @version 3.0.0
 * @description 
 */
class AdsSDK {
    constructor(options = {}) {

        this.adShowTime = new Date().getTime();
        this.isAdSDKLoaded =  false;
        this.isLandscape = options.isLandscape||false;
        
        this.levelId = 0;
        this.score = 0;
        this._initAdSDK();
        
    }

    /**
     * init sdk
     * @private
     */
    _initAdSDK() {

        this._loadAdScript(() => {
            this.isAdSDKLoaded = true;

            this.toOrientation();
        });
    }




    /**
     * 
     * @private
     */
    _loadAdScript(callback) {
       
        const script = document.createElement('script');
        const head = document.head || document.getElementsByTagName('head')[0];
        script.async = true;

        callback = callback || function() {};

        script.src = 'https://cdn.jsdelivr.net/npm/@jolibox/sdk@1/dist/index.iife.js';
      
        head?.appendChild(script);
        

        script.onload = () => {
         
            window.jolibox = new JoliboxSDK();
           
                        
                // 在游戏中初始化广告
            window.jolibox.ads.init();
    
            // 在需要预加载广告的地方（例如在游戏加载屏幕中）
            window.jolibox.ads.adConfig({
                preloadAdBreaks: "on",
                sound: "off",
                onReady: () => {
                    console.log("onReady");
                },
            });

            callback&& callback();
            const status = "onorientationchange" in window ? "orientationchange" : "resize";
            window.addEventListener(status, e => {
                this.toOrientation();
            });
        };
    }

    
    setLevelId(id){
        this.levelId = id;
    }

    setScore(score){
        this.score = score;
    }

    setLevelIdAndScore(levelId,score){
        this.levelId = levelId;
        this.score = score;
    }


    isLandscapeFun() {
        return screen.orientation.type.startsWith('landscape');
      }

    toOrientation() {
        var _isLandscape = this.isLandscapeFun();

        if(_isLandscape !== this.isLandscape){//需要横屏
            this.showOrientationTip(this.isLandscape);
        }
        else{
            if(this.modal != undefined)
            this.modal.style.display = "none";
        }
       
    }

    showOrientationTip(isLandscape){

        if(this.modal === undefined){
            this.modal = document.createElement('div');
            this.modal.id = 'display-type';
            this.modal.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                z-index: 999;
                width: 100vw;
                height: 100vh;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                background-color: rgba(0, 0, 0, 1);
        
            `;

            this.createKeyframesAnimation(animationName, keyframesRules);


            this.icon = document.createElement('i');
            this.icon.id = 'icon';
            this.icon.style.cssText = `
                display: inline-block;
                width: 67px;
                height: 109px;
                background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIYAAADaCAMAAABU68ovAAAAXVBMVEUAAAD29vb////x8fH////////x8fH5+fn29vby8vL////5+fn39/f6+vr////x8fH////////+/v7////09PT////x8fH39/f////////////////////x8fH///+WLTLGAAAAHXRSTlMAIpML+gb4ZhHWn1c2gvHBvq1uKJcC6k8b187lQ9yhhboAAAQYSURBVHja7d3blpowFIDhTUIAOchZDkre/zE7ycySrbUUpsRN2/1fzO18KzEqxEVgTiZNfgmmtxRc8iaR8HNe8x4BtjQePKayYCIoyBSgvNNE1AkNSHqZyLqk97EgUCCHBzZ5mkg7ScvIJuIyOyXBRFxgpqWZyGsAZLB1KjsJi8nutHU4JCRbFRH8tmirI9k8Jx2sqNs8K/m0LQkrktO2crgcgXGB4AiTEsB0hJfo9MGgX7CGcYiYwQxmMOOvZwRhBG8tCoMXjBDeXvWCEcHbi14wgCBmMIMZzGAGM5jxETNwzMAxA8cMHDNwzMAxA8cMHDNwzMAxA8cMHDNwzMAxY6E2rUQxnH2tz9cirlJFwFBJedaPnUv0M7++egPDE8iAJcIDmxwH5wwv9vUviw2kLbVO3TJU5uul/EyB0FoLp4x60PdGUd3qPurrWyjGGTc05u+1dcgI7/+tCCPARWGhH7o5Y7RCf+bH9ctXLp6v2BVDxfqz0oPXeSVaNtINo/1SXDv4dck8IIkbhtC2ol+iouEonTBCbYvVMnXOjxww6s/RFrBUpXHh/gw1rHj5d/qhYn9Gpk2FWh6xRBRX5Oj3Znh2Sq49/L6+y8pB26q9GbE2dbA2mVbx6I+7MfBglLCttm73ZQi7AD3iL4HqjFYJHSPRppqaUaJ3ATpGa+ckpGak2hRRMyqjGMkvl+xyFeSMwjAqcsZgGDdyhl0oNTnDN4yenJGZFGxNChP5/Y3efh6SM2rDOJMzboYxkDMqwyjIGcIw6F+io2FU1IxIm1JqRmgXSkvNKNCXeTpGrU0JNSO2c6LIGPgCS8AuDHz9ta0SXWDtxoDRH+MqlbC2Dt2G2JFRadtQZt2qq/orGowdGb2euxYiqWEpVWhTBnszoNAPdStuQwxqf0aocdWKW4Z+DfszIh8pxJqbuCE4YAC+4bm0evtipjpgJHeFnyyt1Ku2xa0bhjxr27p75rECNwyI9ZwvXkHq+7aTaMEV44YYy/spfgjgjNHaWW+GeUhGEX7tLlVinIFDDSgnOwhi1V6bU0b6tVS9eAERe863g4dRrtiHdc6o+nn5vtyVVgR79Cqt4uL6gfHPQyGqtP2vf7HADGbcYwaOGThm4JiBYwaOGThm4JiBYwaOGThm4JiBYwaOGThm4JiBYwaOGThm4JjhtOM+J/AgT008yDMkN/dPP9hzS8zAMQN3OEYeekp5YU7KOKXwVXqiY+QS7smcinGKABWdiBgpPJTSMHJ4KidhhPBUSMLw4CmPhKHgKUXCkHsygum71ftNSgCX6bsl8FQyfbcL5EdYsDk0R3j7aiA5wpt5AjKg/2gLJEBD/0Hf2OOf/vRrj6z/7GtP4B3nMKyjHA12kIPSjnJs3FEO0TvKkYJHOWCR+rjJH0Vn6fI5PjNbAAAAAElFTkSuQmCC");
                animation: rotation infinite 1.5s ease-in-out;
                background-size: 67px 109px;
                margin-bottom: 2em;
        
            `;

            this._p = document.createElement('p');
            this._p.innerText = 'Rotate your device';
            this._p.style.cssText =`
                color: white;
                 font-size: 2em;
        
            `;
        
            this.modal.appendChild(this.icon);
            this.modal.appendChild(this._p);
            document.body.appendChild(this.modal);
        }
        else{
            this.modal.style.display = "flex";
        }
   
        
        var animationName = 'animation';
        var keyframesRules;

        if(!isLandscape){
   
             this.icon.style.transform = 'rotate(90deg)'
             keyframesRules = `
               10% {
                transform: rotate(90deg);
                }
                50% {
                transform: rotate(0);
                }
                60% {
                transform: rotate(0);
                }
                90% {
                transform: rotate(90deg);
                }
                100% {
                transform: rotate(90deg);
                }
            `;
    
        }
        else{
           this.icon.style.transform = 'rotate(0deg)'
            keyframesRules = `
            10% {
             transform: rotate(0deg);
             }
             50% {
             transform: rotate(90deg);
             }
             60% {
             transform: rotate(90deg);
             }
             90% {
             transform: rotate(0);
             }
             100% {
             transform: rotate(0);
             }
         `;
        }

      this.createKeyframesAnimation(animationName,keyframesRules);
       
       
        this.icon.style.animation = `${animationName} infinite 1.5s ease-in-out`;
       
    }




     createKeyframesAnimation(animationName, keyframesRules) {
        const style = document.createElement('style');
        style.type = 'text/css';
  
        const keyframesRule = `@keyframes ${animationName} { ${keyframesRules} }`;
        if (style.sheet) {
          style.sheet.insertRule(keyframesRule, style.sheet.cssRules.length);
        } else {
          style.appendChild(document.createTextNode(keyframesRule));
        }
  
        document.head.appendChild(style);
      }


    showAd(ad_type,success,failed){
        switch (ad_type) {
            case 'Interstitial':
                this.showInterstitialAd(success);
                break;

            case 'Reward':
                this.showRewardAd(success, failed);
                break;

            default:
                break;
        }
    }


    showInterstitialAd(success) {

        let  lastShowAdTime = ((new Date()).getTime() - this.adShowTime) / 1000;
                console.log(lastShowAdTime);
                if (lastShowAdTime > this.adIntervalTime) {
                   
                    console.log('==== h5_sdk showInterstitialAd ====');
                    this.adShowTime = (new Date()).getTime();
                    window.jolibox.ads.adBreak && ads.adBreak({
                        type: "next",
                        name: "next",
                        adBreakDone: () => {
                            success && success();
                        },
                    });
                } else {
                    success && success();
                }
    }


    showRewardAd(success, failed) {
      
        console.log('==== h5_sdk showRewardAd ====');
        window.jolibox.ads.adBreak({
            type: "reward",
            beforeReward(showAdFn) {
                // 处理广告播放前的逻辑，例如暂停游戏
                console.log("beforeReward");
                showAdFn();
            },
            adDismissed: () => {
                // 被告知广告已被用户关闭，并且没有达到奖励条件
                console.log("adDismissed");
                failed && failed();
            },
            adViewed: () => {
                // 被告知广告已被用户观看，并且达到奖励条件
                console.log("adViewed");
                success && success();
            },
            adBreakDone: (placementInfo) => {
                // 处理剩余逻辑，是否发放奖励，并恢复游戏状态
                console.log("adBreakDone", placementInfo);
                if (placementInfo.breakStatus !== "viewed") {
                        failed && failed();
                }
            },
        });
    }

    showGameLoadingCompleted() {
       
        window.jolibox&&window.jolibox.runtime.loadFinished();
        if (!window.isUploadCY)
           try {
               console.log("----uploadCYLoadComplete----");
               window.isUploadCY = !0;
               window.jolibox.ads.adBreak({
                   type: "preroll",
                   name: "my_preroll",
                   adBreakDone: () => {},// 也不要在这里初始化游戏，因为用户不关闭广告，则游戏无法初始化！！！
               });
           } catch (e) {}
    }

    async onLevelFinished(duration = 2000, rating = 5){
        const levelId = this.levelId;
        const score = this.score;
        const response = await window.jolibox.task.onLevelFinished({
            levelId,
            duration,
            rating,
            score
          });
        console.log("Level Finished Response:", response);
    }
}


if (typeof window !== 'undefined') {
    window.AdsSDK = AdsSDK;
}


if (typeof module !== 'undefined' && module.exports) {
    module.exports = AdsSDK;
}
