import Papa from 'papaparse';
import dayjs from 'dayjs';

import { SvelteSet } from 'svelte/reactivity';
import { getContext, setContext } from 'svelte';

import { tasks, taskTypeColors, taskCategories } from '$lib/definitions';
import type {
	ScheduleRow,
	SuperCategory,
	TaskAnalysis,
	TaskStats,
	TaskTypeChart,
	NormalizedTask,
	CountAnalysis,
	PeriodStats
} from '$lib/types';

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

/**
	// used to create initial stat counters
	*/
const createStats = (): TaskStats => ({
	shift: 0,
	weightedShift: 0,
	hours: 0,
	weekendWeightedShift: 0,
	nightWeightedShift: 0
});

/**
	// used to add stats
	*/
const addStats = (target: TaskStats, shift: number, weight: number, hours: number) => {
	target.shift += shift;
	target.weightedShift += shift * weight;
	target.hours += shift * hours;
};

/**
	// analyzes initial excel data
	*/
function analyzeTasks(rows: any[], selectedStaff: string): TaskAnalysis {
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

/**
	// used for cloning analysis objects
**/
function cloneAnalysis<T>(obj: T): T {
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

export class FileHandlerState {
	rows = $state<ScheduleRow[]>([]);
	personRows = $state<ScheduleRow[]>([]);
	staffNames = $state<string[]>([]);
	selectedStaff = $state('');

	selectedYear = $state<string>('');
	selectedQuarter = $state<string>('');
	selectedSuperCategory = $state<SuperCategory>('All');
	yearData = $state<PeriodStats>();
	quarterData = $state<PeriodStats>();
	totalShifts = $state(0);
	weekendShifts = $state(0);
	nightShifts = $state(0);
	quarterDateRange = $state<{
		start: string;
		end: string;
	}>();

	analysisObject = $state<TaskAnalysis>(); // original data from excel
	filteredAnalysis = $state<PeriodStats>(); // filtered data from year/quarter
	adjustedAnalysis = $state<TaskAnalysis>(); // full analysis recalculated with current weights
	filteredAdjustedAnalysis = $state<PeriodStats>(); // selected period from adjusted analysis
	taskTypeData = $state<TaskTypeChart[]>(); // pie chart data

	taskWeights = $state<Record<string, number>>({});
	taskDisplayNames = $state<Record<string, string>>({});
	taskComments = $state<Record<string, string | undefined>>({});

	constructor() {
		this.selectedYear = 'All';
		this.selectedQuarter = 'All';
		this.taskWeights = Object.fromEntries(tasks.map((task) => [task.name, task.taskType.weight]));
		this.taskDisplayNames = Object.fromEntries(tasks.map((task) => [task.name, task.displayName]));
		this.taskComments = Object.fromEntries(tasks.map((task) => [task.name, task.comments]));
	}

	handleFile = (event: Event) => {
		const file = (event.target as HTMLInputElement).files?.[0];

		if (!file) return;

		Papa.parse(file, {
			header: true,
			skipEmptyLines: true,
			complete: ({ data }) => {
				this.rows = data;

				// gets staff names
				this.staffNames = Array.from(
					new SvelteSet(data.map((row: any) => row['Staff Last Name']).sort())
				);

				// Analyze using currently selected staff
				if (this.selectedStaff) {
					this.getSchedule();
				}
			}
		});
	};

	analyzeStaff = () => {
		this.analysisObject = analyzeTasks(this.rows, this.selectedStaff);
		this.personRows = this.rows.filter((row) => row['Staff Last Name'] === this.selectedStaff);
	};

	getSchedule = () => {
		this.analyzeStaff();
		this.refreshAdjustedAnalysis();
		this.getQuarterDateRange();
	};

	refreshAdjustedAnalysis = () => {
		this.getAdjustedAnalysis();
		this.getFilteredAnalysis();
		this.totalShifts = this.filteredAdjustedAnalysis?.total.weightedShift ?? 0;
		this.weekendShifts = this.filteredAdjustedAnalysis?.total.weekendWeightedShift ?? 0;
		this.nightShifts = this.filteredAdjustedAnalysis?.total.nightWeightedShift ?? 0;
		this.getTaskTypeData();
	};

	/**
		// filter data by year and quarter
	**/
	getFilteredAnalysis = () => {
		if (!this.analysisObject) {
			this.filteredAnalysis = undefined;
			this.filteredAdjustedAnalysis = undefined;
			return;
		}
		const adjusted = this.adjustedAnalysis;
		if (this.selectedYear === 'All') {
			this.filteredAnalysis = this.analysisObject;
			this.filteredAdjustedAnalysis = adjusted;
			this.yearData = undefined;
			this.quarterData = undefined;
			return;
		}

		const yearData = this.analysisObject.years[this.selectedYear];
		if (!yearData) {
			this.filteredAnalysis = undefined;
			this.filteredAdjustedAnalysis = undefined;
			this.yearData = undefined;
			this.quarterData = undefined;
			return;
		}

		if (this.selectedQuarter === 'All') {
			this.yearData = {
				total: yearData.total,
				byTask: yearData.byTask
			};
			this.filteredAnalysis = this.yearData;
			const adjustedYear = adjusted?.years[this.selectedYear];
			this.filteredAdjustedAnalysis = adjustedYear
				? { total: adjustedYear.total, byTask: adjustedYear.byTask }
				: undefined;
			this.quarterData = undefined;
			return;
		}

		const quarterData = yearData.quarters[this.selectedQuarter];

		if (!quarterData) {
			this.filteredAnalysis = undefined;
			this.filteredAdjustedAnalysis = undefined;
			this.quarterData = undefined;
			return;
		}

		this.quarterData = {
			total: quarterData.total,
			byTask: quarterData.byTask
		};
		this.filteredAnalysis = this.quarterData;
		const adjustedQuarter = adjusted?.years[this.selectedYear]?.quarters[this.selectedQuarter];
		this.filteredAdjustedAnalysis = adjustedQuarter;
	};

	/**
		// used for pie chart. Gets beginning and end of quarter.
	**/
	getQuarterDateRange = () => {
		if (this.selectedYear === 'All' && this.selectedQuarter === 'All') {
			this.quarterDateRange = undefined;
		}

		const quarterNumber = Number(String(this.selectedQuarter).replace('Q', ''));

		const dates = this.personRows
			.map((row) => dayjs(row['Schedule Date']))
			.filter(
				(date) =>
					date.isValid() &&
					date.year() === Number(this.selectedYear) &&
					date.quarter() === quarterNumber
			)
			.sort((a, b) => a.valueOf() - b.valueOf());

		if (!dates.length) return undefined;

		this.quarterDateRange = {
			start: dates[0].format('M/D/YYYY'),
			end: dates[dates.length - 1].format('M/D/YYYY')
		};
	};

	/**
	// recalculates section
  **/
	recalculateSection = (
		section: CountAnalysis | TaskAnalysis | undefined,
		taskWeights: Record<string, number>
	) => {
		let weekendWeightedShift = 0;
		let nightWeightedShift = 0;

		if (!section) return;
		const taskMap = Object.fromEntries(tasks.map((task) => [task.name, task]));

		for (const [taskName, stats] of Object.entries(section.byTask)) {
			const task = taskMap[taskName];
			const weight = taskWeights[taskName] ?? task?.taskType.weight ?? 0;

			stats.weightedShift = stats.shift * weight;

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
	};

	/**
	// recalculate different time of the data by year, quarter
  **/
	recalculateWeights = (
		analysis: TaskAnalysis,
		taskWeights: Record<string, number>
	): TaskAnalysis => {
		const updated = cloneAnalysis(analysis);

		this.recalculateSection(updated, taskWeights);

		for (const year of Object.values(updated.years)) {
			this.recalculateSection(year, taskWeights);

			for (const quarter of Object.values(year.quarters)) {
				this.recalculateSection(quarter, taskWeights);
			}
		}

		return updated;
	};

	/**
	// gets adjusted analysis
   **/
	getAdjustedAnalysis = () => {
		if (!this.analysisObject) {
			this.adjustedAnalysis = undefined;
			return;
		}
		this.adjustedAnalysis = this.recalculateWeights(this.analysisObject, this.taskWeights);
	};

	/**
		// returns pie chart data
  **/
	getTaskTypeData = () => {
		if (!this.filteredAdjustedAnalysis) {
			this.taskTypeData = [];
			return;
		}

		const totals: Record<string, number> = {};
		const isMisc = this.selectedSuperCategory === 'MISC'; // if MISC is selected, then use all of the task types instead of just the category types

		for (const [taskName, stats] of Object.entries(this.filteredAdjustedAnalysis.byTask)) {
			const task = tasks.find((t) => t.name === taskName);
			if (!task) continue;

			const taskType = task.taskType.name;
			//   if (!categoryNames.includes(taskType)) continue; // only for tasks that belong to supercategory
			const category = taskCategories.find((c) => c.name === taskType);
			if (!category) continue;

			// this would skip any task where the supercategory !== selected
			if (
				this.selectedSuperCategory !== 'All' &&
				category.superCategory !== this.selectedSuperCategory
			)
				continue;

			// Group by supercategory for All, otherwise by task category
			const key =
				this.selectedSuperCategory === 'All'
					? category.superCategory
					: isMisc && taskType === 'MISC'
						? taskName
						: category.name;

			const value = isMisc && taskType === 'MISC' ? stats.shift : stats.weightedShift;

			totals[key] = (totals[key] ?? 0) + value;
		}

		const totalWeightedShifts = Object.values(totals).reduce((sum, value) => sum + value, 0);

		this.taskTypeData = Object.entries(totals)
			.map(([label, value]) => ({
				key: label,
				label,
				value: totalWeightedShifts > 0 ? (value / totalWeightedShifts) * 100 : 0,
				color: taskTypeColors[label] ?? '#9CA3AF'
			}))
			.filter((item) => item.value > 1);
	};
}

const ANALYSIS_STATE = Symbol('ANALYSIS_STATE');

export class AnalysisState {
	scheduleOne = new FileHandlerState();
	scheduleTwo = new FileHandlerState();
}

export function setAnalysisState() {
	return setContext(ANALYSIS_STATE, new AnalysisState());
}

export function getAnalysisState() {
	return getContext<AnalysisState>(ANALYSIS_STATE);
}
