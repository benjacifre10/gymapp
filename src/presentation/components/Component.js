export class Component {
    constructor() {
        this.state = {};
    }

    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.render();
    }

    render() {
        // Override en clases hijas
    }

    template() {
        return '';
    }
}
