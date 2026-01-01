/**
 * SCORM 1.2 API Wrapper
 * Handles communication with the Learning Management System (LMS)
 */

class ScormAPI {
    constructor() {
        this.API = null;
        this.initialized = false;
        this.findAPI(window);
    }

    /**
     * Find the SCORM API object in the window hierarchy
     */
    findAPI(win) {
        let findAttempts = 0;
        const maxAttempts = 500;

        while (!this.API && win.parent && win.parent != win && findAttempts < maxAttempts) {
            findAttempts++;
            if (win.parent.API) {
                this.API = win.parent.API;
                return;
            }
            win = win.parent;
        }

        if (!this.API && win.opener) {
            this.findAPI(win.opener);
        }
    }

    /**
     * Initialize the SCORM communication
     */
    initialize() {
        if (!this.API) {
            console.warn('SCORM API not found - running in standalone mode');
            this.initialized = true;
            return true;
        }

        const result = this.API.LMSInitialize('');
        if (result === 'true') {
            this.initialized = true;
            console.log('SCORM API initialized successfully');

            // Set initial status
            this.setValue('cmi.core.lesson_status', 'incomplete');
            return true;
        } else {
            console.error('Failed to initialize SCORM API');
            return false;
        }
    }

    /**
     * Set a value in the LMS
     */
    setValue(key, value) {
        if (!this.API) {
            console.log(`[Standalone Mode] Set ${key} = ${value}`);
            return true;
        }

        const result = this.API.LMSSetValue(key, value);
        if (result === 'true') {
            console.log(`SCORM: Set ${key} = ${value}`);
            return true;
        } else {
            console.error(`Failed to set ${key}`);
            return false;
        }
    }

    /**
     * Get a value from the LMS
     */
    getValue(key) {
        if (!this.API) {
            console.log(`[Standalone Mode] Get ${key}`);
            return '';
        }

        return this.API.LMSGetValue(key);
    }

    /**
     * Commit data to the LMS
     */
    commit() {
        if (!this.API) {
            console.log('[Standalone Mode] Commit');
            return true;
        }

        const result = this.API.LMSCommit('');
        if (result === 'true') {
            console.log('SCORM: Data committed successfully');
            return true;
        } else {
            console.error('Failed to commit data');
            return false;
        }
    }

    /**
     * Set the score and completion status
     */
    setScore(score, maxScore = 100) {
        const normalizedScore = Math.round((score / maxScore) * 100);

        this.setValue('cmi.core.score.raw', normalizedScore.toString());
        this.setValue('cmi.core.score.min', '0');
        this.setValue('cmi.core.score.max', '100');

        // Set completion status
        if (normalizedScore >= 70) {
            this.setValue('cmi.core.lesson_status', 'passed');
        } else {
            this.setValue('cmi.core.lesson_status', 'failed');
        }

        this.commit();
    }

    /**
     * Mark the lesson as complete
     */
    setComplete() {
        this.setValue('cmi.core.lesson_status', 'completed');
        this.commit();
    }

    /**
     * Terminate the SCORM session
     */
    terminate() {
        if (!this.API) {
            console.log('[Standalone Mode] Terminate');
            return true;
        }

        const result = this.API.LMSFinish('');
        if (result === 'true') {
            console.log('SCORM session terminated successfully');
            this.initialized = false;
            return true;
        } else {
            console.error('Failed to terminate SCORM session');
            return false;
        }
    }

    /**
     * Get the last error code
     */
    getLastError() {
        if (!this.API) return '0';
        return this.API.LMSGetLastError();
    }

    /**
     * Get the error description
     */
    getErrorString(errorCode) {
        if (!this.API) return '';
        return this.API.LMSGetErrorString(errorCode);
    }
}

// Create a global instance
const scormAPI = new ScormAPI();
