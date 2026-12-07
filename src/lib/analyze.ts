import dayjs from 'dayjs';
import type { TaskStats, TaskAnalysis } from './types';
import { normalizeTask } from './normalize';

import quarterOfYear from 'dayjs/plugin/quarterOfYear';

dayjs.extend(quarterOfYear);

const createStats = (): TaskStats => ({
	shift: 0,
	weightedShift: 0,
	hours: 0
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
		const weight = task.taskType.weight;
		const hours = task.taskType.hours;

		const year = date.format('YYYY');
		const quarter = `Q${date.quarter()}`;

		const category = task.taskType.name;

		const isWeekend = date.day() === 0 || date.day() === 6;
		const taskName = task.separateWeekend && isWeekend ? `${task.name} Weekend` : task.name;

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

export type CountAnalysis = {
	total: TaskStats;
	byTask: Record<string, TaskStats>;
};

export function recalculateSection(section: CountAnalysis, taskWeights: Record<string, number>) {
	for (const [taskName, stats] of Object.entries(section.byTask)) {
		const baseTaskName = taskName.replace(/ Weekend$/, '');
		const weight = taskWeights[baseTaskName] ?? 1;

		stats.weightedShift = stats.shift * weight;
	}

	section.total.weightedShift = Object.values(section.byTask).reduce(
		(sum, stats) => sum + stats.weightedShift,
		0
	);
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
