import dayjs from 'dayjs';
import Papa from 'papaparse';
import { SvelteSet, SvelteMap, SvelteDate } from 'svelte/reactivity';

import { analyzeTasks } from '$lib/analyze';
import { tasks } from '$lib/definitions';
import {
	taskCategories,
	type ScheduleRow,
	type SuperCategory,
	type TaskAnalysis,
	type TaskStats,
	type TaskTypeChart
} from '$lib/types';

export class FileHandlerState {
	rows = $state<ScheduleRow[]>([]);
	personRows = $state<ScheduleRow[]>([]);

	staffNames = $state<string[]>([]);
	selectedStaff = $state('');

	months = $state<string[]>([]);
	counts = new SvelteMap<string, number>([]);

	taskCounts: Record<string, number> = $state({});
	taskObject = $state<{ task: string; count: number; multiplier: number }[]>([]);
	futureTaskObject = $state<{ task: string; count: number; multiplier: number }[]>([]);
	heatmapData = $state<{ task: string; month: Date; count: number }[]>([]);
	analysisObject = $state<TaskAnalysis>();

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
			}
		});
	};

	analyzeStaff = () => {
		this.analysisObject = analyzeTasks(this.rows, this.selectedStaff);
	};

	/**
	// gets rows for selected staff and counts the tasks as well as total for each month
	*/
	getTaskCounts = () => {
		this.taskCounts = {};
		if (this.counts) this.counts.clear();

		// gets all rows for selected staff
		this.personRows = this.rows.filter((row: any) => row['Staff Last Name'] === this.selectedStaff);

		// gets task counts for selected staff
		for (const row of this.personRows) {
			// for room 9 procedures with extra -
			const originalTask = row['Task Abbreviation'].replace(/-$/, '').trim();

			// checks if task is halfday
			const task = originalTask.replace(/\s*\(?(AM|PM)\)?/, '');
			const isHalfDay = task !== originalTask;

			// adds weekend days separately
			const date = dayjs(row['Schedule Date']);
			const weekendTasks = [
				'MICU A',
				'MICU B',
				'MICU C',
				'MICU 0',
				'MICU O',
				'Lex ICU',
				'Consults/PPT'
			];

			let finalTask = task;

			if (weekendTasks.includes(task) && (date.day() === 0 || date.day() === 6)) {
				finalTask = `${task} Weekend`;
			}

			// initiates task to 0 otherwise gets undefined
			this.taskCounts[finalTask] ??= 0;

			// count days and half days
			this.taskCounts[finalTask] += isHalfDay ? 0.5 : 1;

			// total the task count for each month
			this.getMonthlyCount(row['Schedule Date'], finalTask, isHalfDay);
		}

		this.getTaskTotals(); // gets task totals for all year
		this.getTaskObject(); // gets the array of tasks with counts for display
		this.getTotalCount(); // gets total count for all tasks for person
		this.getMonthsBetween(); // gets the months for heatmap
	};

	getMonthlyCount = (inputDate: string, task: string, isHalfDay: boolean) => {
		const date = new SvelteDate(inputDate);

		const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

		const key = `${task}|${month}`;

		if (!this.counts.has(key)) {
			this.counts.set(key, isHalfDay ? 0.5 : 1);
		} else {
			this.counts.set(key, this.counts.get(key)! + (isHalfDay ? 0.5 : 1));
		}
	};

	/**
	// gets all of the unique months
	*/
	getMonthsBetween = () => {
		const dates = this.rows.map((row) => new SvelteDate(row['Schedule Date']));

		const minDate = new SvelteDate(Math.min(...dates.map((d) => d.getTime())));

		const maxDate = new SvelteDate(Math.max(...dates.map((d) => d.getTime())));

		const current = new SvelteDate(minDate.getFullYear(), minDate.getMonth(), 1);

		const monthsWithDuplicates = [];

		while (current <= maxDate) {
			monthsWithDuplicates.push(
				`${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, '0')}`
			);

			current.setMonth(current.getMonth() + 1);
		}

		this.months = [...new SvelteSet(monthsWithDuplicates)].sort();
	};

	/**
	// gets level of intensity for heatmap
	*/
	getLevel(task: string, count: number) {
		if (count === 0) return 0;

		const average = (this.taskTotals.get(task) ?? 0) / this.months.length;

		const ratio = count / average;

		if (ratio < 0.5) return 1;
		if (ratio < 1) return 2;
		if (ratio < 1.5) return 3;

		return 4;
	}
}

export function getFilteredAnalysis(
	analysis: TaskAnalysis,
	selectedYear: string,
	selectedQuarter: string
) {
	if (selectedYear === 'All') {
		return analysis;
	}

	const yearData = analysis.years[selectedYear];
	if (!yearData) return undefined;

	if (selectedQuarter === 'All') {
		return {
			total: yearData.total,
			byTask: yearData.byTask
		};
	}

	const quarterData = yearData.quarters[selectedQuarter];
	if (!quarterData) return undefined;

	return {
		total: quarterData.total,
		byTask: quarterData.byTask
	};
}

export const taskTypeColors: Record<string, string> = {
	Admin: 'hsl(264 15% 62%)',
	Clinic: 'hsl(124, 12%, 45%)',
	Procedures: 'hsl(29 53% 61%)',
	ICU: 'hsl(208 27% 53%)',
	Consult: 'hsl(337 22% 63%)',
	MISC: '#99999A',

	'MICU WS': 'hsl(208 27% 53%)',
	'MICU HP': 'hsl(208 25% 55%)',
	'MICU Lex': 'hsl(208 23% 58%)',
	'MICU Night': 'hsl(208 21% 61%)',
	'MICU Night HP': 'hsl(208 19% 64%)',
	CVICU: 'hsl(208 17% 67%)',
	'CVICU Night': 'hsl(208 15% 70%)',
	'ICU - Others': 'hsl(208 13% 73%)',
	Triage: 'hsl(208 10% 76%)',
	PERT: 'hsl(208 8% 79%)',

	'Consult WS': 'hsl(337 22% 63%)',
	'Consult HP': 'hsl(337 20% 66%)',
	'HP After Hours Pulm Call': 'hsl(337 18% 67%)',
	'HP After Hours Pulm Call Weekend': 'hsl(337 16% 69%)',
	'Night Pulm Attending': 'hsl(337 15% 80%)',
	'Night Pulm Attending Weekend': 'hsl(337 13% 85%)',
	'Faculty PFT Reader': 'hsl(337 10% 88%)',
	'Faculty CPET Reader': 'hsl(337 8% 91%)',

	'Procedures WS GETA': 'hsl(29 53% 61%)',
	'Procedures WS MS': 'hsl(29 51% 65%)',
	'Procedures HP': 'hsl(29 49% 70%)',
	BEAC: 'hsl(29 44% 73%)',

	'Clinic GSO': 'hsl(124, 16%, 39%)',
	'Clinic DMC': 'hsl(124, 14%, 42%)',
	'Clinic WS': 'hsl(124, 12%, 45%)',
	'Clinic Lex': 'hsl(124, 10%, 49%)',
	'Clinic HP': 'hsl(120, 8%, 53%)',
	'Clinic Alleghany': 'hsl(117, 6%, 59%)',
	'Clinic Virtual': 'hsl(113, 6%, 63%)'
};

export function getTaskTypeData(
	analysis: { byTask: Record<string, TaskStats> } | undefined,
	selectedSuperCategory: SuperCategory
): TaskTypeChart[] {
	if (!analysis) return [];

	const totals: Record<string, number> = {};
	const isMisc = selectedSuperCategory === 'MISC';

	for (const [taskName, stats] of Object.entries(analysis.byTask)) {
		// Remove Weekend suffix to find the original task definition
		const baseTaskName = taskName.replace(/ Weekend$/, '');

		const task = tasks.find((t) => t.name === baseTaskName);
		if (!task) continue;

		const taskType = task.taskType.name;
		//   if (!categoryNames.includes(taskType)) continue; // only for tasks that belong to supercategory
		const category = taskCategories.find((c) => c.name === taskType);
		if (!category) continue;

		// Filter by selected supercategory
		if (selectedSuperCategory !== 'All' && category.superCategory !== selectedSuperCategory)
			continue;

		// Group by supercategory for All, otherwise by task category
		const key =
			selectedSuperCategory === 'All'
				? category.superCategory
				: isMisc && taskType === 'MISC'
					? taskName
					: category.name;

		const value = isMisc && taskType === 'MISC' ? stats.shift : stats.weightedShift;

		totals[key] = (totals[key] ?? 0) + value;
	}

	const totalWeightedShifts = Object.values(totals).reduce((sum, value) => sum + value, 0);

	return Object.entries(totals)
		.map(([label, value]) => ({
			key: label,
			label,
			value: totalWeightedShifts > 0 ? (value / totalWeightedShifts) * 100 : 0,
			color: taskTypeColors[label] ?? '#9CA3AF'
		}))
		.filter((item) => item.value > 5);
}
