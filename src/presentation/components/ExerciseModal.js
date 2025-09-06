export class ExerciseModal {
    constructor(workoutService, onSave) {
        this.workoutService = workoutService;
        this.onSave = onSave;
        this.mode = 'individual'; // 'individual' o 'superset'
        this.supersetId = null;
        this.dayOfWeek = null;
    }

    showForIndividual(dayOfWeek) {
        this.mode = 'individual';
        this.dayOfWeek = dayOfWeek;
        this.supersetId = null;
        this.render('Agregar Ejercicio Individual');
        this.bindEvents();
    }

    showForSuperset(supersetId, dayOfWeek) {
        this.mode = 'superset';
        this.supersetId = supersetId;
        this.dayOfWeek = dayOfWeek;
        this.render('Agregar Ejercicio a SuperSerie');
        this.bindEvents();
    }

    render(title) {
        const modalHTML = `
            <div id="exercise-modal" class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>${title}</h3>
                        <button id="close-modal" class="close-btn">×</button>
                    </div>
                    <form id="modal-exercise-form">
                        <div class="input-group">
                            <input type="text" name="name" id="modal-name" required>
                            <label for="modal-name">Nombre del ejercicio</label>
                        </div>
                        
                        <div class="input-group">
                            <select name="muscleType" id="modal-muscleType" required>
                                <option value=""></option>
                                ${this.renderMuscleOptions()}
                            </select>
                            <label for="modal-muscleType">Seleccionar músculo</label>
                        </div>
                        
                        <div class="input-group">
                            <input type="number" name="repetitions" id="modal-repetitions" required>
                            <label for="modal-repetitions">Repeticiones</label>
                        </div>
                        
                        ${this.mode === 'individual' ? `
                            <div class="input-group">
                                <input type="number" name="rounds" id="modal-rounds" required>
                                <label for="modal-rounds">Rondas</label>
                            </div>
                        ` : ''}
                        
                        <div class="input-group">
                            <input type="number" name="weight" id="modal-weight" step="0.1">
                            <label for="modal-weight">Peso (kg) - opcional</label>
                        </div>
                        
                        <div class="modal-actions">
                            <button type="button" id="cancel-modal" class="btn-secondary">Cancelar</button>
                            <button type="submit" class="btn-primary">Agregar</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    bindEvents() {
        document.getElementById('close-modal').addEventListener('click', () => this.close());
        document.getElementById('cancel-modal').addEventListener('click', () => this.close());
        document.getElementById('modal-exercise-form').addEventListener('submit', (e) => this.handleSubmit(e));
        
        document.getElementById('exercise-modal').addEventListener('click', (e) => {
            if (e.target.id === 'exercise-modal') {
                this.close();
            }
        });
    }

    handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        const exercise = this.workoutService.createExercise(
            formData.get('name'),
            formData.get('muscleType'),
            parseInt(formData.get('repetitions')),
            this.mode === 'individual' ? parseInt(formData.get('rounds')) : null,
            formData.get('weight') ? parseFloat(formData.get('weight')) : null
        );

        if (this.mode === 'individual') {
            this.workoutService.addExerciseToPlan(this.dayOfWeek, exercise);
        } else {
            this.workoutService.addExerciseToSuperSet(this.dayOfWeek, this.supersetId, exercise);
        }
        
        this.onSave();
        this.close();
    }

    close() {
        const modal = document.getElementById('exercise-modal');
        if (modal) {
            modal.remove();
        }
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
