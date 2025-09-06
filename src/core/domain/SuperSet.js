export class SuperSet {
    constructor(name, rounds = 1) {
        this.id = Date.now() + Math.random();
        this.name = name;
        this.rounds = rounds;
        this.exercises = [];
    }

    addExercise(exercise) {
        // Remover rounds del ejercicio individual ya que se maneja a nivel de superset
        exercise.rounds = null;
        this.exercises.push(exercise);
    }

    removeExercise(exerciseId) {
        this.exercises = this.exercises.filter(ex => ex.id !== exerciseId);
    }
}
