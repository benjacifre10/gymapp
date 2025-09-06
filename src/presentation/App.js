import { Component } from './components/Component.js';
import { WorkoutService } from '../core/application/WorkoutService.js';
import { Router } from './Router.js';
import { HomeView } from './views/HomeView.js';
import { ManageView } from './views/ManageView.js';
import { ClockView } from './views/ClockView.js';

export class App extends Component {
    constructor() {
        super();
        this.workoutService = new WorkoutService();
        this.router = new Router();
        this.init();
    }

    async init() {
        await this.workoutService.init();
        this.setupRouter();
        this.navigateToHome();
    }

    setupRouter() {
        this.router.registerView('home', HomeView);
        this.router.registerView('manage', ManageView);
        this.router.registerView('clock', ClockView);
    }

    navigateToHome() {
        this.router.navigate('home', { workoutService: this.workoutService, router: this.router });
    }

    navigateToManage() {
        this.router.navigate('manage', { workoutService: this.workoutService, router: this.router });
    }
}
