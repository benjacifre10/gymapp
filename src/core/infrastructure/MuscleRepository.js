export class MuscleRepository {
    static async getMuscles() {
        const response = await fetch('./src/core/infrastructure/data/muscles.json');
        return await response.json();
    }
}
