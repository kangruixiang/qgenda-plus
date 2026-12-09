import type { NormalizedTask } from '$lib/types';
import { tasks } from '$lib/definitions';

/**
	// normalizes and formats tasks from excel
	*/
export function normalizeTask(taskName: string): NormalizedTask | undefined {
	// const original = taskName.replace(/-$/, '').trim();

	const isHalfDay = /\b(AM|PM)\b/i.test(taskName);

	const name = taskName
		.replace(/\b(AM|PM)\b/gi, '')
		.replace(/\b\d{1,2}[ap]\s*-\s*\d{1,2}[ap]\b/gi, '')
		.replace(/-/g, ' ')
		.replace(/\(\s*\)/g, '')
		.replace(/\s+/g, ' ')
		.trim();

	const taskAliases: Record<string, string> = {
		'HP Hospital ICU Day 1 PCCM': 'HP Hospital ICU',
		'HP Hospital ICU Day 2 PCCM': 'HP Hospital ICU',
		'HP Hospital ICU Night PCCM': 'HP Hospital ICU Night'
	};

	const canonicalName = taskAliases[name] ?? name;

	const task = tasks.find((t) => t.name === canonicalName);

	if (!task) return undefined;

	return {
		task,
		isHalfDay
	};
}
