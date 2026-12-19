
    export function on_before_unload(callback) {
        window.addEventListener('beforeunload', (event) => {
            if (callback()) {
                event.preventDefault();
                event.returnValue = '';
            }
        });
    }
    