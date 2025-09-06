import { Exercise } from '../domain/Exercise.js';
import { WorkoutPlan } from '../domain/WorkoutPlan.js';
import { SuperSet } from '../domain/SuperSet.js';
import { WorkoutRepository } from '../infrastructure/WorkoutRepository.js';
import { MuscleRepository } from '../infrastructure/MuscleRepository.js';

export class WorkoutService {
    constructor() {
        this.repository = new WorkoutRepository();
        this.muscles = null;
    }

    async init() {
        this.muscles = await MuscleRepository.getMuscles();
    }

    getMuscles() {
        return this.muscles;
    }

    createExercise(name, muscleType, repetitions, rounds, weight) {
        return new Exercise(name, muscleType, repetitions, rounds, weight);
    }

    createSuperSet(name, rounds) {
        return new SuperSet(name, rounds);
    }

    createPlan(dayOfWeek) {
        const plan = new WorkoutPlan(dayOfWeek);
        this.repository.savePlan(plan);
        return plan;
    }

    addExerciseToPlan(dayOfWeek, exercise) {
        let plan = this.repository.getPlan(dayOfWeek);
        if (!plan) {
            plan = this.createPlan(dayOfWeek);
        }
        plan.addExercise(exercise);
        
        // Actualizar itemOrder si existe
        if (plan.itemOrder) {
            plan.itemOrder.push({ type: 'exercise', id: exercise.id });
        }
        
        this.repository.savePlan(plan);
    }

    updateExercise(dayOfWeek, exerciseId, updatedData) {
        const plan = this.repository.getPlan(dayOfWeek);
        if (plan) {
            const exercise = plan.exercises.find(ex => ex.id === exerciseId);
            if (exercise) {
                Object.assign(exercise, updatedData);
                this.repository.savePlan(plan);
            }
        }
    }

    getPlan(dayOfWeek) {
        return this.repository.getPlan(dayOfWeek);
    }

    getAllPlans() {
        return this.repository.getAllPlans();
    }

    deletePlan(dayOfWeek) {
        this.repository.deletePlan(dayOfWeek);
    }

    removeSuperSet(dayOfWeek, superSetId) {
        const plan = this.repository.getPlan(dayOfWeek);
        if (plan) {
            plan.removeSuperSet(superSetId);
            this.repository.savePlan(plan);
        }
    }

    clearAllPlans() {
        this.repository.clearAllPlans();
    }

    addSuperSetToPlan(dayOfWeek, superSet) {
        let plan = this.repository.getPlan(dayOfWeek);
        if (!plan) {
            plan = this.createPlan(dayOfWeek);
        }
        plan.addSuperSet(superSet);
        
        // Actualizar itemOrder si existe
        if (plan.itemOrder) {
            plan.itemOrder.push({ type: 'superset', id: superSet.id });
        }
        
        this.repository.savePlan(plan);
    }

    addExerciseToSuperSet(dayOfWeek, superSetId, exercise) {
        const plan = this.repository.getPlan(dayOfWeek);
        if (plan) {
            const superSet = plan.superSets.find(ss => ss.id == superSetId);
            if (superSet) {
                superSet.addExercise(exercise);
                this.repository.savePlan(plan);
                return true;
            }
        }
        return false;
    }

    removeSuperSet(dayOfWeek, superSetId) {
        const plan = this.repository.getPlan(dayOfWeek);
        if (plan) {
            plan.removeSuperSet(superSetId);
            this.repository.savePlan(plan);
        }
    }

    reorderSuperSets(dayOfWeek, newOrder) {
        const plan = this.repository.getPlan(dayOfWeek);
        if (plan) {
            plan.superSets = newOrder;
            this.repository.savePlan(plan);
        }
    }

    reorderExercises(dayOfWeek, newOrder) {
        const plan = this.repository.getPlan(dayOfWeek);
        if (plan) {
            plan.exercises = newOrder;
            this.repository.savePlan(plan);
        }
    }

    getTodayPlan() {
        return this.repository.getTodayPlan();
    }

    getTodayDayName() {
        const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        return days[new Date().getDay()];
    }
}
