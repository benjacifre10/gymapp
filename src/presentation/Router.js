export class Router {
    constructor() {
        this.currentView = 'home';
        this.views = new Map();
        this.viewInstances = new Map();
    }

    registerView(name, viewClass) {
        this.views.set(name, viewClass);
    }

    navigate(viewName, params = {}) {
        this.currentView = viewName;
        
        // Reutilizar instancia existente o crear nueva
        if (!this.viewInstances.has(viewName)) {
            const ViewClass = this.views.get(viewName);
            if (ViewClass) {
                this.viewInstances.set(viewName, new ViewClass(params));
            }
        } else {
            // Re-renderizar la vista existente y re-bindear eventos
            const existingView = this.viewInstances.get(viewName);
            existingView.render();
            if (existingView.bindEvents) {
                existingView.bindEvents();
            }
        }
        
        return this.viewInstances.get(viewName);
    }

    getCurrentView() {
        return this.currentView;
    }
}
