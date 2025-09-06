import { Component } from '../components/Component.js';
import { ExerciseModal } from '../components/ExerciseModal.js';

export class ManageView extends Component {
    constructor(params) {
        super();
        this.workoutService = params.workoutService;
        this.router = params.router;
        this.container = document.getElementById('app');
        this.editingExercise = null;
        this.exerciseModal = new ExerciseModal(this.workoutService, () => {
            this.renderPlans();
            // Solo limpiar caché de home para que se actualice cuando volvamos
            if (this.router.viewInstances) {
                this.router.viewInstances.delete('home');
            }
        });
        this.render();
        this.bindEvents();
    }

    render() {
        this.container.innerHTML = this.template();
        this.renderPlans();
    }

    bindEvents() {
        document.getElementById('back-btn').addEventListener('click', () => {
            // Limpiar caché del router para forzar recarga de HomeView
            if (this.router.viewInstances) {
                this.router.viewInstances.delete('home');
            }
            this.router.navigate('home', { workoutService: this.workoutService, router: this.router });
        });

        document.getElementById('add-exercise-btn').addEventListener('click', () => {
            this.showExerciseModal();
        });

        document.getElementById('add-superset-btn').addEventListener('click', () => {
            this.toggleSupersetForm();
        });

        document.getElementById('cancel-superset').addEventListener('click', () => {
            this.hideSupersetForm();
        });

        document.getElementById('superset-form').addEventListener('submit', (e) => {
            this.handleSupersetSubmit(e);
        });

        document.getElementById('clear-all-btn').addEventListener('click', () => {
            this.handleClearAll();
        });

        document.getElementById('save-plans-btn').addEventListener('click', () => {
            this.handleSavePlans();
        });

        document.addEventListener('click', (e) => {
            console.log('Click detected:', e.target.className, e.target.dataset);
            
            if (e.target.classList.contains('delete-plan-btn')) {
                e.stopPropagation();
                this.handleDeletePlan(parseInt(e.target.dataset.day));
            }
            if (e.target.classList.contains('edit-exercise-btn')) {
                e.stopPropagation();
                this.handleEditExercise(e.target.dataset.exerciseId, parseInt(e.target.dataset.day));
            }
            if (e.target.classList.contains('delete-superset-btn')) {
                e.stopPropagation();
                console.log('Delete superset clicked:', e.target.dataset.supersetId, e.target.dataset.day);
                this.handleDeleteSuperset(e.target.dataset.supersetId, parseInt(e.target.dataset.day));
            }
            if (e.target.classList.contains('add-to-superset-btn')) {
                e.stopPropagation();
                console.log('Add to superset clicked:', e.target.dataset.supersetId, e.target.dataset.day);
                this.handleAddToSuperset(e.target.dataset.supersetId, parseInt(e.target.dataset.day));
            }
        });

        this.setupDragAndDrop();
    }

    showExerciseModal() {
        this.showDaySelectionModal();
    }

    showDaySelectionModal() {
        const modalHTML = `
            <div id="day-selection-modal" class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Seleccionar Día</h3>
                        <button id="close-day-modal" class="close-btn">×</button>
                    </div>
                    <div class="day-buttons">
                        <button class="day-btn" data-day="0">Domingo</button>
                        <button class="day-btn" data-day="1">Lunes</button>
                        <button class="day-btn" data-day="2">Martes</button>
                        <button class="day-btn" data-day="3">Miércoles</button>
                        <button class="day-btn" data-day="4">Jueves</button>
                        <button class="day-btn" data-day="5">Viernes</button>
                        <button class="day-btn" data-day="6">Sábado</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        document.getElementById('close-day-modal').addEventListener('click', () => this.closeDaySelectionModal());
        document.getElementById('day-selection-modal').addEventListener('click', (e) => {
            if (e.target.id === 'day-selection-modal') {
                this.closeDaySelectionModal();
            }
        });
        
        document.querySelectorAll('.day-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const dayOfWeek = parseInt(e.target.dataset.day);
                this.closeDaySelectionModal();
                this.exerciseModal.showForIndividual(dayOfWeek);
            });
        });
    }

    closeDaySelectionModal() {
        const modal = document.getElementById('day-selection-modal');
        if (modal) {
            modal.remove();
        }
    }

    toggleSupersetForm() {
        const form = document.getElementById('superset-form-container');
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
    }

    hideSupersetForm() {
        document.getElementById('superset-form-container').style.display = 'none';
        document.getElementById('superset-form').reset();
    }

    handleAddToSuperset(supersetId, dayOfWeek) {
        this.exerciseModal.showForSuperset(supersetId, dayOfWeek);
    }

    handleSupersetSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        const superSet = this.workoutService.createSuperSet(
            formData.get('supersetName'),
            parseInt(formData.get('supersetRounds'))
        );

        this.workoutService.addSuperSetToPlan(parseInt(formData.get('supersetDay')), superSet);
        this.hideSupersetForm();
        this.renderPlans();
    }

    handleDeleteSuperset(supersetId, dayOfWeek) {
        console.log('handleDeleteSuperset called with:', supersetId, dayOfWeek);
        if (confirm('¿Estás seguro de eliminar esta SuperSerie y todos sus ejercicios?')) {
            console.log('User confirmed deletion');
            const plan = this.workoutService.getPlan(dayOfWeek);
            console.log('Plan before deletion:', plan);
            console.log('SuperSets before deletion:', plan?.superSets);
            
            this.workoutService.removeSuperSet(dayOfWeek, supersetId);
            
            const planAfter = this.workoutService.getPlan(dayOfWeek);
            console.log('Plan after deletion:', planAfter);
            console.log('SuperSets after deletion:', planAfter?.superSets);
            
            this.renderPlans();
        }
    }

    handleAddToSuperset(supersetId, dayOfWeek) {
        console.log('handleAddToSuperset called with:', supersetId, dayOfWeek);
        this.exerciseModal.showForSuperset(supersetId, dayOfWeek);
    }

    handleSavePlans() {
        // Recorrer todos los planes visibles y guardar su orden actual
        const planCards = document.querySelectorAll('.plan-card');
        let savedCount = 0;
        
        planCards.forEach(planCard => {
            const container = planCard.querySelector('.plan-items');
            if (container) {
                const dayOfWeek = parseInt(container.dataset.day);
                this.updatePlanOrder(dayOfWeek, container);
                savedCount++;
            }
        });
        
        // Mostrar confirmación
        const saveBtn = document.getElementById('save-plans-btn');
        const originalHTML = saveBtn.innerHTML;
        saveBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';
        saveBtn.style.backgroundColor = '#27ae60';
        
        setTimeout(() => {
            saveBtn.innerHTML = originalHTML;
            saveBtn.style.backgroundColor = '';
        }, 2000);
        
        console.log(`Guardados ${savedCount} planes en localStorage`);
    }

    handleClearAll() {
        if (confirm('¿Estás seguro de eliminar TODOS los planes? Esta acción no se puede deshacer.')) {
            this.workoutService.clearAllPlans();
            this.renderPlans();
        }
    }

    setupDragAndDrop() {
        // Remover listeners previos si existen
        document.removeEventListener('dragstart', this.handleDragStart);
        document.removeEventListener('dragover', this.handleDragOver);
        document.removeEventListener('drop', this.handleDrop);
        document.removeEventListener('dragend', this.handleDragEnd);
        
        // Touch events para móviles
        document.removeEventListener('touchstart', this.handleTouchStart);
        document.removeEventListener('touchmove', this.handleTouchMove);
        document.removeEventListener('touchend', this.handleTouchEnd);
        
        // Agregar listeners para desktop
        this.handleDragStart = this.handleDragStart.bind(this);
        this.handleDragOver = this.handleDragOver.bind(this);
        this.handleDrop = this.handleDrop.bind(this);
        this.handleDragEnd = this.handleDragEnd.bind(this);
        
        document.addEventListener('dragstart', this.handleDragStart);
        document.addEventListener('dragover', this.handleDragOver);
        document.addEventListener('drop', this.handleDrop);
        document.addEventListener('dragend', this.handleDragEnd);
        
        // Agregar listeners para móviles
        this.handleTouchStart = this.handleTouchStart.bind(this);
        this.handleTouchMove = this.handleTouchMove.bind(this);
        this.handleTouchEnd = this.handleTouchEnd.bind(this);
        
        document.addEventListener('touchstart', this.handleTouchStart, { passive: false });
        document.addEventListener('touchmove', this.handleTouchMove, { passive: false });
        document.addEventListener('touchend', this.handleTouchEnd);
        
        this.touchData = { dragging: null, startY: 0 };
    }

    // Touch events para móviles
    handleTouchStart(e) {
        const exercise = e.target.closest('.exercise');
        const superset = e.target.closest('.superset-card');
        
        if (exercise) {
            this.touchData.dragging = exercise;
            this.touchData.startY = e.touches[0].clientY;
            exercise.classList.add('dragging');
        } else if (superset) {
            this.touchData.dragging = superset;
            this.touchData.startY = e.touches[0].clientY;
            superset.classList.add('dragging');
        }
    }

    handleTouchMove(e) {
        if (!this.touchData.dragging) return;
        
        e.preventDefault();
        const touch = e.touches[0];
        const container = this.touchData.dragging.closest('.plan-items');
        
        if (container) {
            const afterElement = this.getDragAfterElement(container, touch.clientY);
            if (afterElement == null) {
                container.appendChild(this.touchData.dragging);
            } else {
                container.insertBefore(this.touchData.dragging, afterElement);
            }
        }
    }

    handleTouchEnd(e) {
        if (!this.touchData.dragging) return;
        
        const container = this.touchData.dragging.closest('.plan-items');
        if (container) {
            const dayOfWeek = parseInt(container.dataset.day);
            this.updatePlanOrder(dayOfWeek, container);
        }
        
        this.touchData.dragging.classList.remove('dragging');
        this.touchData.dragging = null;
    }

    updatePlanOrder(dayOfWeek, container) {
        const plan = this.workoutService.getPlan(dayOfWeek);
        if (!plan) return;

        const items = Array.from(container.children);
        const orderedItems = [];

        console.log('DOM order before update:');
        items.forEach((item, index) => {
            if (item.classList.contains('superset-card')) {
                const supersetId = item.dataset.supersetId;
                const superset = plan.superSets.find(ss => ss.id == supersetId);
                if (superset) {
                    orderedItems.push({ type: 'superset', item: superset });
                    console.log(`${index}: SuperSet - ${superset.name}`);
                }
            } else if (item.classList.contains('exercise')) {
                const exerciseId = item.dataset.exerciseId;
                const exercise = plan.exercises.find(ex => ex.id == exerciseId);
                if (exercise) {
                    orderedItems.push({ type: 'exercise', item: exercise });
                    console.log(`${index}: Exercise - ${exercise.name}`);
                }
            }
        });

        // Crear arrays separados manteniendo el orden
        const newSuperSets = [];
        const newExercises = [];
        
        orderedItems.forEach(ordered => {
            if (ordered.type === 'superset') {
                newSuperSets.push(ordered.item);
            } else {
                newExercises.push(ordered.item);
            }
        });

        // Actualizar el orden en el plan
        plan.superSets = newSuperSets;
        plan.exercises = newExercises;
        
        // Guardar el orden mixto como propiedad adicional
        plan.itemOrder = orderedItems.map(ordered => ({
            type: ordered.type,
            id: ordered.item.id
        }));
        
        // Guardar en localStorage
        this.workoutService.repository.savePlan(plan);
        
        console.log('Saved mixed order:', plan.itemOrder);
    }

    handleDragStart(e) {
        if (e.target.classList.contains('exercise') || e.target.classList.contains('superset-card')) {
            e.target.classList.add('dragging');
            e.dataTransfer.setData('text/plain', e.target.dataset.exerciseId || e.target.dataset.supersetId);
        }
    }

    handleDragOver(e) {
        e.preventDefault();
        const container = e.target.closest('.plan-items');
        if (!container) return;

        const afterElement = this.getDragAfterElement(container, e.clientY);
        const dragging = document.querySelector('.dragging');
        
        if (dragging && container.contains(dragging)) {
            if (afterElement == null) {
                container.appendChild(dragging);
            } else {
                container.insertBefore(dragging, afterElement);
            }
        }
    }

    handleDrop(e) {
        e.preventDefault();
        const container = e.target.closest('.plan-items');
        if (!container) return;

        const dayOfWeek = parseInt(container.dataset.day);
        this.updatePlanOrder(dayOfWeek, container);
    }

    handleDragEnd(e) {
        if (e.target.classList.contains('exercise') || e.target.classList.contains('superset-card')) {
            e.target.classList.remove('dragging');
        }
    }

    getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.exercise:not(.dragging), .superset-card:not(.dragging)')];
        
        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        if (this.editingExercise) {
            this.workoutService.updateExercise(
                this.editingExercise.dayOfWeek,
                this.editingExercise.id,
                {
                    name: formData.get('name'),
                    muscleType: formData.get('muscleType'),
                    repetitions: parseInt(formData.get('repetitions')),
                    rounds: parseInt(formData.get('rounds')),
                    weight: formData.get('weight') ? parseFloat(formData.get('weight')) : null
                }
            );
            this.editingExercise = null;
            document.getElementById('form-title').textContent = 'Crear Ejercicio';
            document.querySelector('button[type="submit"]').textContent = 'Agregar Ejercicio';
        } else {
            const exercise = this.workoutService.createExercise(
                formData.get('name'),
                formData.get('muscleType'),
                parseInt(formData.get('repetitions')),
                parseInt(formData.get('rounds')),
                formData.get('weight') ? parseFloat(formData.get('weight')) : null
            );
            this.workoutService.addExerciseToPlan(parseInt(formData.get('dayOfWeek')), exercise);
        }
        
        e.target.reset();
        this.renderPlans();
    }

    handleEditExercise(exerciseId, dayOfWeek) {
        const plan = this.workoutService.getPlan(dayOfWeek);
        const exercise = plan.exercises.find(ex => ex.id == exerciseId);
        
        if (exercise) {
            this.editingExercise = { ...exercise, dayOfWeek };
            
            document.querySelector('[name="name"]').value = exercise.name;
            document.querySelector('[name="muscleType"]').value = exercise.muscleType;
            document.querySelector('[name="repetitions"]').value = exercise.repetitions;
            document.querySelector('[name="rounds"]').value = exercise.rounds;
            document.querySelector('[name="weight"]').value = exercise.weight || '';
            
            document.getElementById('form-title').textContent = 'Editar Ejercicio';
            document.querySelector('button[type="submit"]').textContent = 'Actualizar Ejercicio';
        }
    }

    handleDeletePlan(dayOfWeek) {
        if (confirm('¿Estás seguro de eliminar este plan?')) {
            this.workoutService.deletePlan(dayOfWeek);
            this.renderPlans();
        }
    }

    renderMixedItems(plan) {
        if (plan.itemOrder && plan.itemOrder.length > 0) {
            // Usar orden mixto guardado
            return plan.itemOrder.map(ordered => {
                if (ordered.type === 'superset') {
                    const ss = plan.superSets.find(s => s.id == ordered.id);
                    if (!ss) return '';
                    return `
                        <div class="superset-card" data-superset-id="${ss.id}" draggable="true">
                            <div class="superset-header">
                                <div class="drag-handle">⋮⋮</div>
                                <strong>${ss.name}</strong>
                                <span class="superset-rounds">${ss.rounds} rondas</span>
                                <button class="delete-superset-btn" data-superset-id="${ss.id}" data-day="${plan.dayOfWeek}">×</button>
                            </div>
                            <div class="superset-exercises">
                                ${ss.exercises && ss.exercises.length > 0 ? 
                                    ss.exercises.map(ex => `
                                        <div class="superset-exercise">
                                            <strong>${ex.name}</strong>
                                            <span class="muscle">${this.getMuscleLabel(ex.muscleType)}</span>
                                            <span class="details">${ex.repetitions} reps${ex.weight ? ` - ${ex.weight}kg` : ''}</span>
                                        </div>
                                    `).join('') 
                                    : '<div class="no-exercises">No hay ejercicios en esta SuperSerie</div>'
                                }
                                <button class="add-to-superset-btn" data-superset-id="${ss.id}" data-day="${plan.dayOfWeek}" title="Agregar Ejercicio">
                                    <span class="icon">➕</span>
                                    <span class="text">Ejercicio</span>
                                </button>
                            </div>
                        </div>
                    `;
                } else {
                    const ex = plan.exercises.find(e => e.id == ordered.id);
                    if (!ex) return '';
                    return `
                        <div class="exercise" data-exercise-id="${ex.id}" draggable="true">
                            <div class="drag-handle">⋮⋮</div>
                            <div class="exercise-content">
                                <strong>${ex.name}</strong>
                                <span class="muscle">${this.getMuscleLabel(ex.muscleType)}</span>
                                <span class="details">${ex.repetitions} reps × ${ex.rounds} rondas${ex.weight ? ` - ${ex.weight}kg` : ''}</span>
                            </div>
                            <button class="edit-exercise-btn" data-exercise-id="${ex.id}" data-day="${plan.dayOfWeek}" title="Editar Ejercicio">✏️</button>
                        </div>
                    `;
                }
            }).join('');
        } else {
            // Fallback: orden por defecto (superseries primero, luego ejercicios)
            const superSetsHTML = plan.superSets && plan.superSets.length > 0 ? 
                plan.superSets.map(ss => `
                    <div class="superset-card" data-superset-id="${ss.id}" draggable="true">
                        <div class="superset-header">
                            <div class="drag-handle">⋮⋮</div>
                            <strong>${ss.name}</strong>
                            <span class="superset-rounds">${ss.rounds} rondas</span>
                            <button class="delete-superset-btn" data-superset-id="${ss.id}" data-day="${plan.dayOfWeek}">×</button>
                        </div>
                        <div class="superset-exercises">
                            ${ss.exercises && ss.exercises.length > 0 ? 
                                ss.exercises.map(ex => `
                                    <div class="superset-exercise">
                                        <strong>${ex.name}</strong>
                                        <span class="muscle">${this.getMuscleLabel(ex.muscleType)}</span>
                                        <span class="details">${ex.repetitions} reps${ex.weight ? ` - ${ex.weight}kg` : ''}</span>
                                    </div>
                                `).join('') 
                                : '<div class="no-exercises">No hay ejercicios en esta SuperSerie</div>'
                            }
                            <button class="add-to-superset-btn" data-superset-id="${ss.id}" data-day="${plan.dayOfWeek}">+ Agregar Ejercicio</button>
                        </div>
                    </div>
                `).join('') : '';
            
            const exercisesHTML = plan.exercises.map(ex => `
                <div class="exercise" data-exercise-id="${ex.id}" draggable="true">
                    <div class="drag-handle">⋮⋮</div>
                    <div class="exercise-content">
                        <strong>${ex.name}</strong>
                        <span class="muscle">${this.getMuscleLabel(ex.muscleType)}</span>
                        <span class="details">${ex.repetitions} reps × ${ex.rounds} rondas${ex.weight ? ` - ${ex.weight}kg` : ''}</span>
                    </div>
                    <button class="edit-exercise-btn" data-exercise-id="${ex.id}" data-day="${plan.dayOfWeek}">Editar</button>
                </div>
            `).join('');
            
            return superSetsHTML + exercisesHTML;
        }
    }

    renderPlans() {
        const container = document.getElementById('plans-container');
        const plans = this.workoutService.getAllPlans();
        
        if (plans.length === 0) {
            container.innerHTML = '<p>No hay planes creados</p>';
            return;
        }

        container.innerHTML = plans.map(plan => `
            <div class="plan-card">
                <div class="plan-header">
                    <h3>${plan.getDayName()}</h3>
                    <button class="delete-plan-btn" data-day="${plan.dayOfWeek}" title="Eliminar Plan del Día">🗑️</button>
                </div>
                
                <div class="plan-items" data-day="${plan.dayOfWeek}">
                    ${this.renderMixedItems(plan)}
                </div>
            </div>
        `).join('');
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

    template() {
        return `
            <div class="app">
                <div class="header-nav">
                    <h1>Gestionar Planes</h1>
                </div>
                
                <div class="action-buttons">
                    <button id="add-exercise-btn" class="btn-icon" title="Agregar Ejercicio">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20.5 6c-2.61.7-5.67 1-8.5 1s-5.89-.3-8.5-1L3 8c2.61.7 5.67 1 8.5 1s5.89-.3 8.5-1l.5-2zM12 10.9c-2.83 0-5.89-.3-8.5-1L3 12c2.61.7 5.67 1 8.5 1s5.89-.3 8.5-1l.5-2.1z"/>
                            <circle cx="7" cy="16" r="2"/>
                            <circle cx="17" cy="16" r="2"/>
                        </svg>
                    </button>
                    <button id="add-superset-btn" class="btn-icon" title="Crear SuperSerie">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                    </button>
                </div>

                <div class="superset-form" id="superset-form-container" style="display: none;">
                    <h2>Crear SuperSerie</h2>
                    <form id="superset-form">
                        <div class="input-group">
                            <input type="text" name="supersetName" id="supersetName" required>
                            <label for="supersetName">Nombre de la SuperSerie</label>
                        </div>
                        
                        <div class="input-group">
                            <input type="number" name="supersetRounds" id="supersetRounds" required min="1">
                            <label for="supersetRounds">Rondas para toda la SuperSerie</label>
                        </div>
                        
                        <div class="input-group">
                            <select name="supersetDay" id="supersetDay" required>
                                <option value=""></option>
                                <option value="0">Domingo</option>
                                <option value="1">Lunes</option>
                                <option value="2">Martes</option>
                                <option value="3">Miércoles</option>
                                <option value="4">Jueves</option>
                                <option value="5">Viernes</option>
                                <option value="6">Sábado</option>
                            </select>
                            <label for="supersetDay">Día de la semana</label>
                        </div>
                        
                        <div class="modal-actions">
                            <button type="button" id="cancel-superset">Cancelar</button>
                            <button type="submit">Crear SuperSerie</button>
                        </div>
                    </form>
                </div>
                
                <div class="plans-list">
                    <div class="plans-header">
                        <h2>Planes por Día</h2>
                        <div class="plans-actions">
                            <button id="save-plans-btn" class="btn-icon" title="Guardar Cambios">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zM12 19c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm1-10H9V6h4v3z"/>
                                </svg>
                            </button>
                            <button id="clear-all-btn" class="btn-icon" title="Borrar Todo el Plan">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div id="plans-container"></div>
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

    renderMuscleOptions() {
        let options = '';
        const groups = this.workoutService.muscles.muscleGroups;
        
        Object.keys(groups).forEach(groupKey => {
            const group = groups[groupKey];
            options += `<optgroup label="${group.name}">`;
            Object.keys(group.muscles).forEach(muscleKey => {
                options += `<option value="${muscleKey}">${group.muscles[muscleKey]}</option>`;
            });
            options += '</optgroup>';
        });
        
        return options;
    }
}
