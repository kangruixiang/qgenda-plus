export type ScheduleRow = {
	'Schedule Date': string;
	'Task Abbreviation': string;
	'Staff Last Name': string;
};

export type NormalizedTask = {
	task: Task;
	isHalfDay: boolean;
};

export type TaskCategory =
	| 'Admin'
	| 'MICU WS'
	| 'MICU HP'
	| 'MICU Lex'
	| 'ICU - Others'
	| 'Consult'
	| 'BEAC'
	| 'MICU Night'
	| 'MICU Night HP'
	| 'Procedures'
	| 'Clinic'
	| 'PFT'
	| 'MISC';

export type TaskType = {
	name: TaskCategory;
	weight: number;
	hours: number;
};

export type TaskTypeChart = {
	key: string;
	label: string;
	value: number;
};

export type TaskStats = {
	shift: number;
	weightedShift: number;
	hours: number;
};

export type CountAnalysis = {
	total: TaskStats;
	byTask: Record<string, TaskStats>;
};

export type TaskAnalysis = {
	total: TaskStats;
	byTask: Record<string, TaskStats>;
	years: Record<string, YearStats>;
};

export type Task = {
	name: string;
	displayName: string;
	taskType: TaskType;
	separateWeekend?: boolean;
	separateHalfDay?: boolean;
	comments?: string;
};

export type PeriodStats = {
	total: TaskStats;
	byTask: Record<string, TaskStats>;
};

export type YearStats = {
	total: TaskStats;
	byTask: Record<string, TaskStats>;
	quarters: Record<string, PeriodStats>;
};
