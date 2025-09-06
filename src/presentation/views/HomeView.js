import { Component } from '../components/Component.js';

export class HomeView extends Component {
    constructor(params) {
        super();
        this.workoutService = params.workoutService;
        this.router = params.router;
        this.container = document.getElementById('app');
        this.render();
        this.bindEvents();
    }

    render() {
        this.container.innerHTML = this.template();
    }

    bindEvents() {
        document.getElementById('manage-plans-btn').addEventListener('click', () => {
            this.router.navigate('manage', { workoutService: this.workoutService, router: this.router });
        });
        
        document.getElementById('clock-btn').addEventListener('click', () => {
            this.router.navigate('clock', { workoutService: this.workoutService, router: this.router });
        });
    }

    template() {
        const todayPlan = this.workoutService.getTodayPlan();
        const todayName = this.workoutService.getTodayDayName();

        return `
            <div class="app">
                <h1>GymApp</h1>
                <div class="today-section">
                    <h2>Hoy es ${todayName}</h2>
                    ${todayPlan ? this.renderTodayPlan(todayPlan) : this.renderNoPlan()}
                </div>
                <div class="actions">
                    <button id="manage-plans-btn" class="btn-icon" title="Gestionar Planes">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                        </svg>
                    </button>
                    <button id="clock-btn" class="btn-icon" title="Reloj">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            <path d="M12 6v6l4 2"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
    }

    renderTodayPlan(plan) {
        return `
            <div class="today-plan">
                <h3>Tu entrenamiento de hoy:</h3>
                ${this.renderMixedItems(plan)}
            </div>
        `;
    }

    renderMixedItems(plan) {
        if (plan.itemOrder && plan.itemOrder.length > 0) {
            // Usar orden mixto guardado
            return plan.itemOrder.map(ordered => {
                if (ordered.type === 'superset') {
                    const ss = plan.superSets.find(s => s.id == ordered.id);
                    if (!ss) return '';
                    return `
                        <div class="today-superset">
                            <strong>${ss.name}</strong> - ${ss.rounds} rondas
                            <div class="superset-exercises">
                                ${ss.exercises && ss.exercises.length > 0 ? 
                                    ss.exercises.map(ex => `
                                        <div class="today-exercise">
                                            <strong>${ex.name}</strong>
                                            <span class="muscle">${this.getMuscleLabel(ex.muscleType)}</span>
                                            <span class="details">${ex.repetitions} reps${ex.weight ? ` - ${ex.weight}kg` : ''}</span>
                                        </div>
                                    `).join('')
                                    : '<div class="no-exercises">SuperSerie sin ejercicios</div>'
                                }
                            </div>
                        </div>
                    `;
                } else {
                    const ex = plan.exercises.find(e => e.id == ordered.id);
                    if (!ex) return '';
                    return `
                        <div class="exercise">
                            <strong>${ex.name}</strong>
                            <span class="muscle">${this.getMuscleLabel(ex.muscleType)}</span>
                            <span class="details">${ex.repetitions} reps × ${ex.rounds} rondas${ex.weight ? ` - ${ex.weight}kg` : ''}</span>
                        </div>
                    `;
                }
            }).join('');
        } else {
            // Fallback: orden por defecto
            const superSetsHTML = plan.superSets && plan.superSets.length > 0 ? `
                <div class="today-supersets">
                    <h4>SuperSeries</h4>
                    ${plan.superSets.map(ss => `
                        <div class="today-superset">
                            <strong>${ss.name}</strong> - ${ss.rounds} rondas
                            <div class="superset-exercises">
                                ${ss.exercises && ss.exercises.length > 0 ? 
                                    ss.exercises.map(ex => `
                                        <div class="today-exercise">
                                            <strong>${ex.name}</strong>
                                            <span class="muscle">${this.getMuscleLabel(ex.muscleType)}</span>
                                            <span class="details">${ex.repetitions} reps${ex.weight ? ` - ${ex.weight}kg` : ''}</span>
                                        </div>
                                    `).join('')
                                    : '<div class="no-exercises">SuperSerie sin ejercicios</div>'
                                }
                            </div>
                        </div>
                    `).join('')}
                </div>
            ` : '';
            
            const exercisesHTML = `
                <div class="exercises">
                    <h4>Ejercicios Individuales</h4>
                    ${plan.exercises.map(ex => `
                        <div class="exercise">
                            <strong>${ex.name}</strong>
                            <span class="muscle">${this.getMuscleLabel(ex.muscleType)}</span>
                            <span class="details">${ex.repetitions} reps × ${ex.rounds} rondas${ex.weight ? ` - ${ex.weight}kg` : ''}</span>
                        </div>
                    `).join('')}
                </div>
            `;
            
            return superSetsHTML + exercisesHTML;
        }
    }

    renderNoPlan() {
        return `
            <div class="no-plan">
                <p>No tienes un plan de entrenamiento para hoy</p>
                <p>Ve a "Gestionar Planes" para crear uno</p>
            </div>
        `;
    }

    getMuscleLabel(muscleKey) {
        const groups = this.workoutService.muscles.muscleGroups;
        for (let group of Object.values(groups)) {
            if (group.muscles[muscleKey]) {
                return group.muscles[muscleKey];
            }
        }
        return muscleKey;
    }
}
