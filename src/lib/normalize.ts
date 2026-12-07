import type { NormalizedTask } from '$lib/types';
import { tasks } from '$lib/definitions';

/**
	// normalizes and formats tasks from excel
	*/
export function normalizeTask(taskName: string): NormalizedTask | undefined {
	// const original = taskName.replace(/-$/, '').trim();

	const isHalfDay = /\b(AM|PM)\b/i.test(taskName);

	const name = taskName
		.replace(/\b(AM|PM)\b/i, '')
		.replace(/\(\s*\)/g, '')
		.replace(/\s*-\s*/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();

	const task = tasks.find((t) => t.name === name);

	if (!task) return undefined;

	if (task.name === 'TOP' || task.name === 'TOP2') {
		return {
			task,
			isHalfDay: true
		};
	}

	return {
		task,
		isHalfDay
	};
}
