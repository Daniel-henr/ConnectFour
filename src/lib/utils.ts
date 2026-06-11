import { writable } from 'svelte/store';

export function createExitAnimation(duration = 500) {
    const isExiting = writable(false);

    function animateExit(path: string) {
        isExiting.set(true);
        setTimeout(() => {
            window.location.href = path;
        }, duration);
    }

    return {isExiting, animateExit};
}