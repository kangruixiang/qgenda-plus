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
	| 'MICU Night'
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

export const taskCategories: { name: TaskCategory; superCategory: SuperCategory }[] = [
	{ name: 'All', superCategory: 'All' },
	{ name: 'Admin', superCategory: 'MISC' },
	{ name: 'MICU WS', superCategory: 'ICU' },
	{ name: 'MICU HP', superCategory: 'ICU' },
	{ name: 'MICU Lex', superCategory: 'ICU' },
	{ name: 'ICU - Others', superCategory: 'ICU' },
	{ name: 'CVICU', superCategory: 'ICU' },
	{ name: 'CVICU Night', superCategory: 'ICU' },
	{ name: 'BEAC', superCategory: 'Procedures' },
	{ name: 'Consult WS', superCategory: 'Consult' },
	{ name: 'Consult HP', superCategory: 'Consult' },
	{ name: 'MICU Night', superCategory: 'ICU' },
	{ name: 'MICU Night HP', superCategory: 'ICU' },
	{ name: 'Procedures WS GETA', superCategory: 'Procedures' },
	{ name: 'Procedures WS MS', superCategory: 'Procedures' },
	{ name: 'Procedures HP', superCategory: 'Procedures' },
	{ name: 'Clinic Virtual', superCategory: 'Clinic' },
	{ name: 'Clinic WS', superCategory: 'Clinic' },
	{ name: 'Clinic WS', superCategory: 'Clinic' },
	{ name: 'Clinic HP', superCategory: 'Clinic' },
	{ name: 'Clinic GSO', superCategory: 'Clinic' },
	{ name: 'Clinic Alleghany', superCategory: 'Clinic' },
	{ name: 'Clinic Lex', superCategory: 'Clinic' },
	{ name: 'Clinic HP', superCategory: 'Clinic' },
	{ name: 'Clinic DMC', superCategory: 'Clinic' },
	{ name: 'MISC', superCategory: 'MISC' }
];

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
