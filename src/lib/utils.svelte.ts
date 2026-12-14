import Papa from 'papaparse';
import { SvelteSet, SvelteMap, SvelteDate } from 'svelte/reactivity';

import { analyzeTasks } from '$lib/analyze';
import { tasks, taskTypeColors } from '$lib/definitions';
import {
	type ScheduleRow,
	type SuperCategory,
	type TaskAnalysis,
	type TaskStats,
	type TaskTypeChart
} from '$lib/types';
import { taskCategories } from '$lib/definitions';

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

				// Analyze using currently selected staff
				if (this.selectedStaff) {
					this.analyzeStaff();
				}
			}
		});
	};

	analyzeStaff = () => {
		this.analysisObject = analyzeTasks(this.rows, this.selectedStaff);
		this.personRows = this.rows.filter((row) => row['Staff Last Name'] === this.selectedStaff);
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

export function getTaskTypeData(
	analysis: { byTask: Record<string, TaskStats> } | undefined,
	selectedSuperCategory: SuperCategory
): TaskTypeChart[] {
	if (!analysis) return [];

	const totals: Record<string, number> = {};
	const isMisc = selectedSuperCategory === 'MISC';

	for (const [taskName, stats] of Object.entries(analysis.byTask)) {
		const task = tasks.find((t) => t.name === taskName);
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
