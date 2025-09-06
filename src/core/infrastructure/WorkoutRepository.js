import { WorkoutPlan } from '../domain/WorkoutPlan.js';
import { Exercise } from '../domain/Exercise.js';
import { SuperSet } from '../domain/SuperSet.js';

export class WorkoutRepository {
    constructor() {
        this.storageKey = 'gymapp_workout_plans';
        this.plans = this.loadFromStorage();
    }

    loadFromStorage() {
        const stored = localStorage.getItem(this.storageKey);
        if (!stored) return new Map();
        
        const plansArray = JSON.parse(stored);
        const plansMap = new Map();
        
        plansArray.forEach(([dayOfWeek, planData]) => {
            // Reconstruir WorkoutPlan con sus métodos
            const plan = new WorkoutPlan(planData.dayOfWeek);
            plan.id = planData.id;
            
            // Reconstruir ejercicios
            plan.exercises = planData.exercises.map(exData => {
                const exercise = new Exercise(
                    exData.name,
                    exData.muscleType,
                    exData.repetitions,
                    exData.rounds,
                    exData.weight
                );
                exercise.id = exData.id;
                return exercise;
            });
            
            // Reconstruir superseries
            if (planData.superSets) {
                plan.superSets = planData.superSets.map(ssData => {
                    const superSet = new SuperSet(ssData.name, ssData.rounds);
                    superSet.id = ssData.id;
                    superSet.exercises = ssData.exercises.map(exData => {
                        const exercise = new Exercise(
                            exData.name,
                            exData.muscleType,
                            exData.repetitions,
                            exData.rounds,
                            exData.weight
                        );
                        exercise.id = exData.id;
                        return exercise;
                    });
                    return superSet;
                });
            }
            
            // Cargar orden mixto guardado
            if (planData.itemOrder) {
                plan.itemOrder = planData.itemOrder;
            }
            
            plansMap.set(dayOfWeek, plan);
        });
        
        return plansMap;
    }

    saveToStorage() {
        localStorage.setItem(this.storageKey, JSON.stringify([...this.plans]));
    }

    savePlan(plan) {
        this.plans.set(plan.dayOfWeek, plan);
        this.saveToStorage();
    }

    getPlan(dayOfWeek) {
        return this.plans.get(dayOfWeek);
    }

    getAllPlans() {
        return Array.from(this.plans.values());
    }

    deletePlan(dayOfWeek) {
        this.plans.delete(dayOfWeek);
        this.saveToStorage();
    }

    clearAllPlans() {
        this.plans.clear();
        this.saveToStorage();
    }

    getTodayPlan() {
        const today = new Date().getDay();
        return this.plans.get(today);
    }
}
