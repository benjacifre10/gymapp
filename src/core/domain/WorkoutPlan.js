export class WorkoutPlan {
    constructor(dayOfWeek) {
        this.id = Date.now() + Math.random();
        this.dayOfWeek = dayOfWeek; // 0-6 (domingo-sábado)
        this.exercises = [];
        this.superSets = [];
    }

    addExercise(exercise) {
        this.exercises.push(exercise);
    }

    removeExercise(exerciseId) {
        this.exercises = this.exercises.filter(ex => ex.id !== exerciseId);
    }

    addSuperSet(superSet) {
        this.superSets.push(superSet);
    }

    removeSuperSet(superSetId) {
        this.superSets = this.superSets.filter(ss => ss.id != superSetId);
    }

    getDayName() {
        const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        return days[this.dayOfWeek];
    }
}
