export interface DebounceOptions {
	/**
	 * 指定在延迟开始前调用
	 */
	leading?: boolean;

	/**
	 * 指定在延迟结束后调用
	 */
	trailing?: boolean;

	/**
	 * 内部节流模式开关
	 */
	throttle?: boolean;
}

// 兼容以 `Function` 声明的入参：无法推断时参数退化为 any[]
type Args<T> = T extends (...args: infer A) => any ? A : any[];

export interface Debounced<T extends Function = Function> {
	(this: ThisParameterType<T>, ...args: Args<T>): void;

	/**
	 * 丢弃等待中的调用
	 */
	cancel: () => void;

	/**
	 * 立即执行等待中的尾沿调用
	 */
	flush: () => void;
}

export const debounce = <T extends Function>(original: T, wait?: number, options?: DebounceOptions): Debounced<T> => {
	const { leading, trailing = true, throttle } = options || {};
	let timer: ReturnType<typeof setTimeout> | null;
	let invoke: Function | null;

	const cancel = () => {
		timer && clearTimeout(timer);
		timer = null;
	};

	const start = () => {
		timer = setTimeout(() => {
			timer = null;
			if (trailing && invoke) {
				// 节流：尾沿执行后继续占用一个时间窗，避免紧随其后的调用立即触发首沿
				// 先于回调开启，回调内再次调用时才不会多出一个定时器
				throttle && start();
				invoke();
			}
		}, wait);
	};
	const fn = function (this: any, ...args: any[]) {
		invoke = () => {
			// 先清空再执行，保留回调内再次排入的调用
			invoke = null;
			original.apply(this, args);
		};
		if (!wait && throttle) return invoke();
		if (!timer) {
			// 先于首沿开启时间窗，首沿回调内的再次调用进入尾沿
			start();
			leading && invoke();
		} else if (!throttle) {
			cancel();
			start();
		}
	};

	fn.cancel = () => {
		cancel();
		invoke = null;
	};
	fn.flush = () => {
		cancel();
		trailing && invoke && invoke();
	};

	return fn;
};
