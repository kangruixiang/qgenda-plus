import dayjs from 'dayjs';
import type { TaskStats, TaskAnalysis, CountAnalysis, NormalizedTask } from './types';
import { tasks } from '$lib/definitions';

import quarterOfYear from 'dayjs/plugin/quarterOfYear';

dayjs.extend(quarterOfYear);

/**
	// normalizes and formats tasks from excel
	*/
function normalizeTask(taskName: string): NormalizedTask | undefined {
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
		'HP Hospital ICU Day 1 PCCM Weekend': 'HP Hospital ICU Weekend',
		'HP Hospital ICU Day 2 PCCM': 'HP Hospital ICU',
		'HP Hospital ICU Day 2 PCCM Weekend': 'HP Hospital ICU Weekend',
		'HP Hospital ICU Night PCCM': 'HP Hospital ICU Night',
		'HP Hospital ICU Night PCCM Weekend': 'HP Hospital ICU Night Weekend'
	};

	const canonicalName = taskAliases[name] ?? name;

	const task = tasks.find((t) => t.name === canonicalName);

	if (!task) return undefined;

	return {
		task,
		isHalfDay
	};
}

const createStats = (): TaskStats => ({
	shift: 0,
	weightedShift: 0,
	hours: 0,
	weekendWeightedShift: 0,
	nightWeightedShift: 0
});

const addStats = (target: TaskStats, shift: number, weight: number, hours: number) => {
	target.shift += shift;
	target.weightedShift += shift * weight;
	target.hours += shift * hours;
};

export function analyzeTasks(rows: any[], selectedStaff: string): TaskAnalysis {
	const result: TaskAnalysis = {
		total: createStats(),
		byTask: {},
		years: {}
	};

	const personRows = rows.filter((row) => row['Staff Last Name'] === selectedStaff);

	for (const row of personRows) {
		const normalized = normalizeTask(row['Task Abbreviation']);

		if (!normalized) continue;

		const { task, isHalfDay } = normalized;

		const date = dayjs(row['Schedule Date']);
		if (!date.isValid()) continue;

		const shift = isHalfDay ? 0.5 : 1;
		const hours = task.taskType.hours;
		const weight = task.taskType.weight;

		const isWeekend = date.day() === 0 || date.day() === 6;
		const taskName = task.separateWeekend && isWeekend ? `${task.name} Weekend` : task.name;

		const year = date.format('YYYY');
		const quarter = `Q${date.quarter()}`;

		// Initialize year
		result.years[year] ??= {
			total: createStats(),
			byTask: {},
			quarters: {}
		};

		const yearStats = result.years[year];

		// Initialize quarter
		yearStats.quarters[quarter] ??= {
			total: createStats(),
			byTask: {}
		};

		const quarterStats = yearStats.quarters[quarter];

		// Initialize task statistics
		result.byTask[taskName] ??= createStats();
		yearStats.byTask[taskName] ??= createStats();
		quarterStats.byTask[taskName] ??= createStats();

		// Add statistics to each grouping
		addStats(result.total, shift, weight, hours);
		addStats(result.byTask[taskName], shift, weight, hours);

		addStats(yearStats.total, shift, weight, hours);
		addStats(yearStats.byTask[taskName], shift, weight, hours);

		addStats(quarterStats.total, shift, weight, hours);
		addStats(quarterStats.byTask[taskName], shift, weight, hours);

		if (isWeekend && task.isWeekend) {
			result.total.weekendWeightedShift += shift * weight;
			yearStats.total.weekendWeightedShift += shift * weight;
			quarterStats.total.weekendWeightedShift += shift * weight;
		}

		if (isWeekend && task.isWeekend) {
			result.total.nightWeightedShift += shift * weight;
			yearStats.total.nightWeightedShift += shift * weight;
			quarterStats.total.nightWeightedShift += shift * weight;
		}
	}

	return result;
}

export function cloneAnalysis<T>(obj: T): T {
	if (Array.isArray(obj)) {
		return obj.map(cloneAnalysis) as T;
	}

	if (obj !== null && typeof obj === 'object') {
		return Object.fromEntries(
			Object.entries(obj).map(([key, value]) => [key, cloneAnalysis(value)])
		) as T;
	}

	return obj;
}

export function recalculateSection(section: CountAnalysis, taskWeights: Record<string, number>) {
	let weekendWeightedShift = 0;
	let nightWeightedShift = 0;

	for (const [taskName, stats] of Object.entries(section.byTask)) {
		const weight = taskWeights[taskName];

		console.log('task weight', taskName, weight);
		stats.weightedShift = stats.shift * weight;

		const taskMap = Object.fromEntries(tasks.map((task) => [task.name, task]));

		const task = taskMap[taskName];

		if (task?.isWeekend) {
			weekendWeightedShift += stats.weightedShift;
		}

		if (task?.isNight) {
			nightWeightedShift += stats.weightedShift;
		}
	}

	section.total.weightedShift = Object.values(section.byTask).reduce(
		(sum, stats) => sum + stats.weightedShift,
		0
	);

	section.total.weekendWeightedShift = weekendWeightedShift;
	section.total.nightWeightedShift = nightWeightedShift;
}

export function recalculateWeights(
	analysis: TaskAnalysis,
	taskWeights: Record<string, number>
): TaskAnalysis {
	const updated = cloneAnalysis(analysis);

	recalculateSection(updated, taskWeights);

	for (const year of Object.values(updated.years)) {
		recalculateSection(year, taskWeights);

		for (const quarter of Object.values(year.quarters)) {
			recalculateSection(quarter, taskWeights);
		}
	}

	return updated;
}

export function getQuarterDateRange(
	rows: Record<string, any>[],
	year: string | number,
	quarter: string | number
) {
	const quarterNumber = Number(String(quarter).replace('Q', ''));

	const dates = rows
		.map((row) => dayjs(row['Schedule Date']))
		.filter(
			(date) => date.isValid() && date.year() === Number(year) && date.quarter() === quarterNumber
		)
		.sort((a, b) => a.valueOf() - b.valueOf());

	if (!dates.length) return undefined;

	return {
		start: dates[0].format('M/D/YYYY'),
		end: dates[dates.length - 1].format('M/D/YYYY')
	};
}
