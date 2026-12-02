export class Store {
	constructor(state) {
		this.state = state;
	}

	get(key) {
		return this.state[key];
	}

	getState() {
		return this.state;
	}

	async setState(updates) {
		this.state = { ...this.state, ...updates };
	}
}

export const globalStore = new Store({});
