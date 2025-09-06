export class StyleLoader {
    static loadStyles() {
        const style = document.createElement('style');
        style.textContent = `
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                font-family: Arial, sans-serif;
                background-color: #f5f5f5;
                line-height: 1.6;
            }

            .app {
                max-width: 1200px;
                margin: 0 auto;
                padding: 1rem;
            }

            h1 {
                text-align: center;
                margin-bottom: 2rem;
                color: #2c3e50;
                font-size: clamp(1.5rem, 4vw, 2.5rem);
            }

            .header-nav {
                display: flex;
                align-items: center;
                gap: 1rem;
                margin-bottom: 2rem;
            }

            .today-section {
                background: white;
                padding: 2rem;
                border-radius: 8px;
                margin-bottom: 2rem;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                text-align: center;
            }

            .today-section h2 {
                color: #2c3e50;
                margin-bottom: 1rem;
            }

            .today-plan {
                margin-top: 1rem;
            }

            .no-plan {
                color: #7f8c8d;
                font-style: italic;
            }

            .actions {
                text-align: center;
            }

            .btn-primary, .btn-secondary, .btn-danger {
                padding: 0.75rem 1.5rem;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 1rem;
                transition: background-color 0.3s ease;
            }

            .btn-primary {
                background-color: #3498db;
                color: white;
            }

            .btn-primary:hover {
                background-color: #2980b9;
            }

            .btn-secondary {
                background-color: #95a5a6;
                color: white;
            }

            .btn-secondary:hover {
                background-color: #7f8c8d;
            }

            .btn-danger {
                background-color: #e74c3c;
                color: white;
            }

            .btn-danger:hover {
                background-color: #c0392b;
            }

            .plans-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1rem;
            }

            .plans-header h2 {
                margin: 0;
                color: #34495e;
            }

            .plans-actions {
                display: flex;
                gap: 1rem;
            }

            #save-plans-btn {
                transition: all 0.3s ease;
            }

            .workout-form, .plans-list, .superset-form {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 2rem;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }

            .workout-form h2, .plans-list h2, .superset-form h2 {
                margin-bottom: 1rem;
                color: #34495e;
            }

            .supersets-section {
                margin-bottom: 2rem;
            }

            .supersets-section h4 {
                color: #8e44ad;
                margin-bottom: 1rem;
                border-bottom: 2px solid #8e44ad;
                padding-bottom: 0.5rem;
            }

            .superset-card {
                background: #f8f9fa;
                border: 2px solid #8e44ad;
                border-radius: 8px;
                padding: 1rem;
                margin-bottom: 1rem;
            }

            .superset-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 0.5rem;
            }

            .superset-header strong {
                color: #8e44ad;
                font-size: 1.1rem;
            }

            .superset-rounds {
                background: #8e44ad;
                color: white;
                padding: 0.25rem 0.5rem;
                border-radius: 12px;
                font-size: 0.8rem;
            }

            .delete-superset-btn {
                background: #e74c3c;
                color: white;
                border: none;
                width: 25px;
                height: 25px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1rem;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .superset-exercise {
                background: white;
                padding: 0.75rem;
                margin: 0.5rem 0;
                border-radius: 4px;
                border-left: 3px solid #8e44ad;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 0.5rem;
            }

            .superset-exercise strong {
                color: #8e44ad;
                min-width: 120px;
            }

            .superset-exercise .muscle {
                background: #e8d5f0;
                color: #8e44ad;
            }

            .no-exercises {
                color: #7f8c8d;
                font-style: italic;
                text-align: center;
                padding: 1rem;
            }

            /* Modal Styles */
            .modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 1000;
            }

            .modal-content {
                background: white;
                border-radius: 8px;
                padding: 2rem;
                max-width: 500px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
            }

            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 2rem;
                border-bottom: 2px solid #8e44ad;
                padding-bottom: 1rem;
            }

            .modal-header h3 {
                color: #8e44ad;
                margin: 0;
            }

            .close-btn {
                background: none;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: #7f8c8d;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .close-btn:hover {
                color: #e74c3c;
            }

            .modal-actions {
                display: flex;
                gap: 1rem;
                justify-content: flex-end;
                margin-top: 2rem;
                grid-column: 1 / -1;
            }

            .action-buttons {
                display: flex;
                gap: 1rem;
                margin-bottom: 2rem;
                justify-content: center;
                flex-wrap: wrap;
            }

            .action-buttons button {
                padding: 0.75rem 1.5rem;
                font-size: 1rem;
                border-radius: 8px;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                min-width: 120px;
            }

            .action-buttons button .icon {
                font-size: 1.2rem;
            }

            .action-buttons button:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            }

            /* Responsive: ocultar texto en pantallas pequeñas */
            .plans-actions button {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                padding: 0.5rem 1rem;
                font-size: 0.9rem;
            }

            .plans-actions button .icon {
                font-size: 1.1rem;
            }

            .edit-exercise-btn {
                background: #3498db;
                color: white;
                border: none;
                padding: 0.5rem;
                border-radius: 4px;
                cursor: pointer;
                font-size: 1rem;
                min-width: 35px;
                height: 35px;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .edit-exercise-btn:hover {
                background: #2980b9;
            }

            .delete-plan-btn {
                background: #e74c3c;
                color: white;
                border: none;
                padding: 0.5rem;
                border-radius: 4px;
                cursor: pointer;
                font-size: 1rem;
                min-width: 35px;
                height: 35px;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .delete-plan-btn:hover {
                background: #c0392b;
            }

            #back-btn {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                padding: 0.5rem 1rem;
            }

            #back-btn .icon {
                font-size: 1.1rem;
            }

            @media (max-width: 768px) {
                .plans-actions button .text,
                #back-btn .text,
                .add-to-superset-btn .text {
                    display: none;
                }
                
                .plans-actions button,
                #back-btn {
                    min-width: auto;
                    padding: 0.75rem;
                }
                
                .add-to-superset-btn {
                    width: auto;
                    padding: 0.5rem;
                    justify-content: center;
                }
            }

            #superset-form-container {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 2rem;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                border: 2px solid #8e44ad;
            }

            #modal-exercise-form {
                display: grid;
                gap: 1.5rem;
                grid-template-columns: 1fr;
            }

            .add-to-superset-btn {
                background: #27ae60;
                color: white;
                border: none;
                padding: 0.5rem 1rem;
                border-radius: 4px;
                cursor: pointer;
                font-size: 0.8rem;
                margin-top: 0.5rem;
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
            }

            .add-to-superset-btn:hover {
                background: #229954;
            }

            .today-supersets {
                margin-bottom: 2rem;
            }

            .today-supersets h4 {
                color: #8e44ad;
                margin-bottom: 1rem;
            }

            .today-superset {
                background: #f8f9fa;
                border: 2px solid #8e44ad;
                border-radius: 8px;
                padding: 1rem;
                margin-bottom: 1rem;
            }

            .today-superset strong {
                color: #8e44ad;
                display: block;
                margin-bottom: 0.5rem;
            }

            .today-exercise {
                background: white;
                padding: 0.5rem;
                margin: 0.25rem 0;
                border-radius: 4px;
                border-left: 3px solid #8e44ad;
            }

            .exercises h4 {
                color: #3498db;
                margin-bottom: 1rem;
                border-bottom: 2px solid #3498db;
                padding-bottom: 0.5rem;
            }

            #exercise-form {
                display: grid;
                gap: 1.5rem;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            }

            .input-group {
                position: relative;
                display: flex;
                flex-direction: column;
            }

            .input-group input,
            .input-group select {
                padding: 1rem 0.75rem 0.5rem 0.75rem;
                border: 2px solid #ddd;
                border-radius: 4px;
                font-size: 1rem;
                background: white;
                transition: border-color 0.3s ease;
            }

            .input-group input:focus,
            .input-group select:focus {
                outline: none;
                border-color: #3498db;
            }

            .input-group label {
                position: absolute;
                left: 0.75rem;
                top: 0.75rem;
                font-size: 1rem;
                color: #7f8c8d;
                pointer-events: none;
                transition: all 0.3s ease;
                background: white;
                padding: 0 0.25rem;
            }

            .input-group input:focus + label,
            .input-group input:valid + label,
            .input-group select:focus + label,
            .input-group select:valid + label {
                top: -0.5rem;
                left: 0.5rem;
                font-size: 0.8rem;
                color: #3498db;
            }

            .input-group select:valid + label {
                top: -0.5rem;
                left: 0.5rem;
                font-size: 0.8rem;
                color: #3498db;
            }

            input, select, button {
                padding: 0.75rem;
                border: 1px solid #ddd;
                border-radius: 4px;
                font-size: 1rem;
            }

            button {
                background-color: #3498db;
                color: white;
                border: none;
                cursor: pointer;
                grid-column: 1 / -1;
                transition: background-color 0.3s ease;
            }

            button:hover {
                background-color: #2980b9;
            }

            #plans-container {
                display: grid;
                gap: 1rem;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            }

            .plan-card {
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                padding: 1rem;
                background: #fafafa;
            }

            .plan-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1rem;
                padding-bottom: 0.5rem;
                border-bottom: 2px solid #3498db;
            }

            .plan-card h3 {
                color: #2c3e50;
                margin: 0;
            }

            .delete-plan-btn {
                background-color: #e74c3c;
                color: white;
                border: none;
                padding: 0.5rem 1rem;
                border-radius: 4px;
                cursor: pointer;
                font-size: 0.9rem;
                transition: background-color 0.3s ease;
            }

            .delete-plan-btn:hover {
                background-color: #c0392b;
            }

            .exercise {
                background: white;
                padding: 0.75rem;
                margin-bottom: 0.5rem;
                border-radius: 4px;
                border-left: 4px solid #3498db;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                cursor: move;
                transition: all 0.3s ease;
            }

            .exercise:hover {
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                transform: translateY(-1px);
            }

            .exercise.dragging {
                opacity: 0.5;
                transform: scale(1.05);
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            }

            .drag-handle {
                color: #bdc3c7;
                font-weight: bold;
                cursor: grab;
                padding: 0.25rem;
                user-select: none;
            }

            .drag-handle:active {
                cursor: grabbing;
            }

            .exercise-content {
                flex: 1;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 0.5rem;
            }

            .exercise-content strong {
                color: #2c3e50;
                min-width: 150px;
            }

            .exercise-placeholder {
                background: #ecf0f1;
                border: 2px dashed #bdc3c7;
                padding: 1rem;
                margin-bottom: 0.5rem;
                border-radius: 4px;
                text-align: center;
                color: #7f8c8d;
                font-style: italic;
            }

            .muscle {
                background: #ecf0f1;
                padding: 0.25rem 0.5rem;
                border-radius: 12px;
                font-size: 0.8rem;
                color: #7f8c8d;
            }

            .details {
                font-size: 0.9rem;
                color: #34495e;
                flex: 1;
            }

            .edit-exercise-btn {
                background-color: #f39c12;
                color: white;
                border: none;
                padding: 0.25rem 0.5rem;
                border-radius: 4px;
                cursor: pointer;
                font-size: 0.8rem;
                margin-left: auto;
            }

            .edit-exercise-btn:hover {
                background-color: #e67e22;
            }

            @media (max-width: 768px) {
                .app {
                    padding: 0.5rem;
                }
                
                .workout-form, .plans-list, .today-section {
                    padding: 1rem;
                }
                
                #exercise-form {
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }
                
                #plans-container {
                    grid-template-columns: 1fr;
                }

                .header-nav {
                    flex-direction: column;
                    text-align: center;
                }
            }

            @media (max-width: 480px) {
                .exercise {
                    flex-direction: column;
                    align-items: flex-start;
                }
                
                .exercise-content {
                    width: 100%;
                    flex-direction: column;
                    align-items: flex-start;
                }

                .exercise-content strong, .muscle, .details {
                    width: 100%;
                }

                .edit-exercise-btn {
                    width: 100%;
                    margin-left: 0;
                }

                .plan-header {
                    flex-direction: column;
                    gap: 0.5rem;
                    align-items: stretch;
                }

                .delete-plan-btn {
                    width: 100%;
                }

                .plans-header {
                    flex-direction: column;
                    gap: 1rem;
                    align-items: stretch;
                }

                .drag-handle {
                    align-self: center;
                }
            }

            /* Clock Styles */
            .clock-section {
                background: white;
                padding: 3rem;
                border-radius: 8px;
                margin-bottom: 2rem;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                text-align: center;
            }

            .digital-clock {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 1rem;
            }

            .time-display {
                font-size: clamp(2rem, 5vw, 3rem);
                font-weight: bold;
                color: #2c3e50;
                font-family: 'Courier New', monospace;
                text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
            }

            .date-display {
                font-size: clamp(0.8rem, 2vw, 1rem);
                color: #7f8c8d;
                text-transform: capitalize;
            }

            /* Icon Buttons */
            .btn-icon {
                width: 60px;
                height: 60px;
                border: none;
                border-radius: 50%;
                background-color: #3498db;
                color: white;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 10px;
                transition: all 0.3s ease;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            }

            .btn-icon:hover {
                background-color: #2980b9;
                transform: translateY(-2px);
                box-shadow: 0 6px 12px rgba(0,0,0,0.3);
            }

            .actions {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 20px;
            }

            /* Day Selection Modal */
            .day-buttons {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 10px;
                padding: 20px 0;
            }

            .day-btn {
                padding: 15px;
                border: none;
                border-radius: 8px;
                background-color: #3498db;
                color: white;
                cursor: pointer;
                font-size: 16px;
                transition: background-color 0.3s ease;
            }

            .day-btn:hover {
                background-color: #2980b9;
            }

            /* Timer Styles */
            .timer-section {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 20px;
                margin-bottom: 2rem;
            }

            .timer-card {
                background: white;
                padding: 2rem;
                border-radius: 8px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                text-align: center;
            }

            .timer-card h3 {
                margin-bottom: 1rem;
                color: #2c3e50;
            }

            .timer-display {
                font-size: clamp(2rem, 6vw, 4rem);
                font-weight: bold;
                font-family: 'Courier New', monospace;
                margin: 1rem 0;
                color: #2c3e50;
            }

            .timer-status {
                font-size: 1.5rem;
                font-weight: bold;
                margin: 1rem 0;
                padding: 0.5rem;
                border-radius: 4px;
            }

            .work-phase {
                background-color: #e74c3c;
                color: white;
            }

            .rest-phase {
                background-color: #27ae60;
                color: white;
            }

            .timer-round {
                font-size: 1rem;
                color: #7f8c8d;
                margin-bottom: 1rem;
            }

            .timer-controls {
                display: flex;
                justify-content: center;
                gap: 10px;
                margin-top: 1rem;
            }

            .timer-controls .btn-icon {
                width: 50px;
                height: 50px;
                font-size: 20px;
            }
        `;
        document.head.appendChild(style);
    }
}
