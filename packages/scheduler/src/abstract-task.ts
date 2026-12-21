import { Emitter } from '@deot/helper-emitter';

const noop = () => {};

export abstract class ATask extends Emitter {
	_pauser: Function = noop;

	pauser: Promise<any> = Promise.resolve();

	isCancel = false;

	isPause = false;

	async suspend(x: any, target?: any) {
		if (target && target.then) {
			await target;
		}
		return x;
	}

	abstract start(...args: any[]): any;

	abstract cancel(...args: any[]): any;

	abstract pause(...args: any[]): any;

	abstract resume(...args: any[]): any;

	// 重复设置同一状态不会重建pauser，避免之前的等待者被遗弃
	setPauseStatus(status: boolean) {
		if (this.isPause === status) return;
		this.isPause = status;

		if (status) {
			this.pauser = new Promise((resolve) => {
				this._pauser = resolve;
			});
		} else {
			this._pauser();
			this._pauser = noop;
		}
	}

	setCancelStatus(status: boolean) {
		this.isCancel = status;
	}

	end() {
		return this.cancel();
	}

	immediate() {
		return this.start();
	}
}
