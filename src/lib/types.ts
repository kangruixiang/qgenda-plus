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
	| 'CVICU'
	| 'CVICU Night'
	| 'Consult WS'
	| 'Consult HP'
	| 'BEAC'
	| 'MICU Night WS'
	| 'MICU Night HP'
	| 'Procedures WS GETA'
	| 'Procedures WS MS'
	| 'Procedures HP'
	| 'Clinic Virtual'
	| 'Clinic WS'
	| 'Clinic WS'
	| 'Clinic GSO'
	| 'Clinic Alleghany'
	| 'Clinic Lex'
	| 'Clinic HP'
	| 'Clinic DMC'
	| 'MISC'
	| 'All';

export const superCategories = ['ICU', 'Consult', 'Procedures', 'Clinic', 'MISC', 'All'] as const;
export type SuperCategory = (typeof superCategories)[number];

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

export type TaskAnalysis = {
	total: TaskStats;
	byTask: Record<string, TaskStats>;
	years: Record<string, YearStats>;
};

export type Task = {
	name: string;
	displayName: string;
	taskType: TaskType;
	separateHalfDay?: boolean;
	separateWeekend?: boolean;
	comments?: string;
	isWeekend?: boolean;
	isNight?: boolean;
};

export type TaskStats = {
	shift: number;
	weightedShift: number;
	hours: number;
	weekendWeightedShift: number;
	nightWeightedShift: number;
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

export type CountAnalysis = {
	total: TaskStats;
	byTask: Record<string, TaskStats>;
};
