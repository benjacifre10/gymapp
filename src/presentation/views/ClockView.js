import { Component } from '../components/Component.js';
import { TimerService } from '../../shared/services/TimerService.js';

export class ClockView extends Component {
    constructor(params) {
        super();
        this.router = params.router;
        this.workoutService = params.workoutService;
        this.container = document.getElementById('app');
        this.clockInterval = null;
        this.timerService = TimerService.getInstance();
        this.render();
        this.bindEvents();
        this.startClock();
        this.setupTimerCallbacks();
    }

    render() {
        this.container.innerHTML = this.template();
    }

    bindEvents() {
        document.getElementById('back-btn').addEventListener('click', () => {
            this.stopClock();
            this.router.navigate('home', { workoutService: this.workoutService, router: this.router });
        });

        document.getElementById('start-tabata').addEventListener('click', () => this.timerService.startTabata());
        document.getElementById('stop-tabata').addEventListener('click', () => this.timerService.stopTabata());
        document.getElementById('reset-tabata').addEventListener('click', () => this.timerService.resetTabata());

        document.getElementById('start-countdown').addEventListener('click', () => this.timerService.startCountdown());
        document.getElementById('stop-countdown').addEventListener('click', () => this.timerService.stopCountdown());
        document.getElementById('set-countdown').addEventListener('click', () => this.setCountdown());
    }

    setupTimerCallbacks() {
        this.timerService.setCallbacks(
            (tabataState) => this.updateTabataDisplay(tabataState),
            (countdownState) => this.updateCountdownDisplay(countdownState)
        );
        
        // Actualizar displays con estado actual
        this.updateTabataDisplay(this.timerService.getTabataState());
        this.updateCountdownDisplay(this.timerService.getCountdownState());
    }

    startClock() {
        this.updateClock();
        this.clockInterval = setInterval(() => {
            this.updateClock();
        }, 1000);
    }

    stopClock() {
        if (this.clockInterval) {
            clearInterval(this.clockInterval);
            this.clockInterval = null;
        }
    }

    updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('es-ES');
        const dateString = now.toLocaleDateString('es-ES', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        document.getElementById('current-time').textContent = timeString;
        document.getElementById('current-date').textContent = dateString;
    }

    updateTabataDisplay(tabataState) {
        const display = document.getElementById('tabata-display');
        const status = document.getElementById('tabata-status');
        const round = document.getElementById('tabata-round');
        
        if (display) display.textContent = this.formatTime(tabataState.timeLeft);
        if (status) {
            status.textContent = tabataState.isWork ? 'TRABAJO' : 'DESCANSO';
            status.className = tabataState.isWork ? 'timer-status work-phase' : 'timer-status rest-phase';
        }
        if (round) round.textContent = `Ronda: ${tabataState.currentRound + 1}/16`;
    }

    updateCountdownDisplay(countdownState) {
        const display = document.getElementById('countdown-display');
        if (display) display.textContent = this.formatTime(countdownState.timeLeft);
    }

    setCountdown() {
        const minutes = parseInt(prompt('Minutos:') || '0');
        const seconds = parseInt(prompt('Segundos:') || '0');
        
        if (minutes >= 0 && seconds >= 0) {
            this.timerService.setCountdownTime(minutes * 60 + seconds);
        }
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    template() {
        return `
            <div class="app">
                <h1>Reloj</h1>
                <div class="clock-section">
                    <div class="digital-clock">
                        <div id="current-time" class="time-display">--:--:--</div>
                        <div id="current-date" class="date-display">Cargando...</div>
                    </div>
                </div>
                
                <div class="timer-section">
                    <div class="timer-card">
                        <h3>Tabata Timer</h3>
                        <div id="tabata-display" class="timer-display">00:20</div>
                        <div id="tabata-status" class="timer-status work-phase">TRABAJO</div>
                        <div id="tabata-round" class="timer-round">Ronda: 1/16</div>
                        <div class="timer-controls">
                            <button id="start-tabata" class="btn-icon" title="Iniciar Tabata">▶</button>
                            <button id="stop-tabata" class="btn-icon" title="Pausar Tabata">⏸</button>
                            <button id="reset-tabata" class="btn-icon" title="Reiniciar Tabata">⏹</button>
                        </div>
                    </div>
                    
                    <div class="timer-card">
                        <h3>Countdown Timer</h3>
                        <div id="countdown-display" class="timer-display">00:00</div>
                        <div class="timer-controls">
                            <button id="set-countdown" class="btn-icon" title="Configurar Tiempo">⚙</button>
                            <button id="start-countdown" class="btn-icon" title="Iniciar Countdown">▶</button>
                            <button id="stop-countdown" class="btn-icon" title="Pausar Countdown">⏸</button>
                        </div>
                    </div>
                </div>
                
                <div class="actions">
                    <button id="back-btn" class="btn-icon" title="Volver al Inicio">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
    }
}
