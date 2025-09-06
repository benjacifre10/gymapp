export class Exercise {
    constructor(name, muscleType, repetitions, rounds, weight = null) {
        this.id = Date.now() + Math.random();
        this.name = name;
        this.muscleType = muscleType;
        this.repetitions = repetitions;
        this.rounds = rounds;
        this.weight = weight;
    }
}
