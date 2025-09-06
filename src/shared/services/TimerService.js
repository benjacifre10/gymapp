export class TimerService {
    constructor() {
        this.tabataInterval = null;
        this.countdownInterval = null;
        this.tabataState = { isRunning: false, currentRound: 0, isWork: true, timeLeft: 20 };
        this.countdownState = { isRunning: false, timeLeft: 0 };
        this.callbacks = { tabata: null, countdown: null };
    }

    static getInstance() {
        if (!TimerService.instance) {
            TimerService.instance = new TimerService();
        }
        return TimerService.instance;
    }

    setCallbacks(tabataCallback, countdownCallback) {
        this.callbacks.tabata = tabataCallback;
        this.callbacks.countdown = countdownCallback;
    }

    startTabata() {
        if (this.tabataState.isRunning) return;
        
        this.tabataState.isRunning = true;
        this.notifyTabataUpdate();
        
        this.tabataInterval = setInterval(() => {
            this.tabataState.timeLeft--;
            
            if (this.tabataState.timeLeft <= 0) {
                if (this.tabataState.isWork) {
                    this.playBeep(1);
                    this.tabataState.isWork = false;
                    this.tabataState.timeLeft = 10;
                } else {
                    this.playBeep(2);
                    this.tabataState.isWork = true;
                    this.tabataState.timeLeft = 20;
                    this.tabataState.currentRound++;
                    
                    if (this.tabataState.currentRound >= 16) {
                        this.stopTabata();
                        return;
                    }
                }
            }
            
            this.notifyTabataUpdate();
        }, 1000);
    }

    stopTabata() {
        if (this.tabataInterval) {
            clearInterval(this.tabataInterval);
            this.tabataInterval = null;
        }
        this.tabataState.isRunning = false;
        this.notifyTabataUpdate();
    }

    resetTabata() {
        this.stopTabata();
        this.tabataState = { isRunning: false, currentRound: 0, isWork: true, timeLeft: 20 };
        this.notifyTabataUpdate();
    }

    startCountdown() {
        if (this.countdownState.isRunning || this.countdownState.timeLeft <= 0) return;
        
        this.countdownState.isRunning = true;
        
        this.countdownInterval = setInterval(() => {
            this.countdownState.timeLeft--;
            
            if (this.countdownState.timeLeft <= 0) {
                this.playBeep(1);
                this.stopCountdown();
            }
            
            this.notifyCountdownUpdate();
        }, 1000);
    }

    stopCountdown() {
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
            this.countdownInterval = null;
        }
        this.countdownState.isRunning = false;
        this.notifyCountdownUpdate();
    }

    setCountdownTime(seconds) {
        this.countdownState.timeLeft = seconds;
        this.notifyCountdownUpdate();
    }

    notifyTabataUpdate() {
        if (this.callbacks.tabata) {
            this.callbacks.tabata(this.tabataState);
        }
    }

    notifyCountdownUpdate() {
        if (this.callbacks.countdown) {
            this.callbacks.countdown(this.countdownState);
        }
    }

    playBeep(count = 1) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.value = 800;
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
            }, i * 300);
        }
    }

    getTabataState() {
        return this.tabataState;
    }

    getCountdownState() {
        return this.countdownState;
    }
}
