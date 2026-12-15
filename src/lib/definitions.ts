import type { Task, TaskCategory, SuperCategory } from '$lib/types';

export const tasks: Task[] = [
	{
		name: 'Admin',
		displayName: 'Admin',
		taskType: {
			name: 'MISC',
			weight: 0.0,
			hours: 12
		}
	},
	{
		name: 'ANES CV ICU Att D',
		displayName: 'CVICU',
		taskType: {
			name: 'CVICU',
			weight: 0.9,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'ANES CV ICU Att D Weekend',
		displayName: 'CVICU Weekend',
		taskType: {
			name: 'CVICU Night',
			weight: 0.9,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'ANES CV ICU Att N',
		displayName: 'CVICU Night',
		taskType: {
			name: 'CVICU Night',
			weight: 0.9,
			hours: 12
		},
		isNight: true,
		separateWeekend: true
	},
	{
		name: 'ANES CV ICU Att N Weekend',
		displayName: 'CVICU Night Weekend',
		taskType: {
			name: 'CVICU Night',
			weight: 0.9,
			hours: 12
		},
		isWeekend: true,
		isNight: true
	},
	{
		name: 'ASC',
		displayName: 'Clinic - Alleghany',
		taskType: {
			name: 'Clinic Alleghany',
			weight: 1.0,
			hours: 10
		}
	},
	{
		name: 'BEAC',
		displayName: 'BEAC',
		taskType: {
			name: 'BEAC',
			weight: 0.4,
			hours: 12
		}
	},
	{
		name: 'CF Attending',
		displayName: 'CF Attending',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 12
		}
	},
	{
		name: 'CF Clinic',
		displayName: 'Clinic - Charlois CF',
		taskType: {
			name: 'Clinic WS',
			weight: 1,
			hours: 10
		}
	},
	{
		name: 'Charlois Pulmonary Clinic',
		displayName: 'Clinic - Charlois',
		taskType: {
			name: 'Clinic WS',
			weight: 1,
			hours: 10
		}
	},
	{
		name: 'CME',
		displayName: 'CME',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 0
		}
	},
	{
		name: 'Consults/PPT',
		displayName: 'Consults',
		taskType: {
			name: 'Consult WS',
			weight: 1,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'Consults/PPT Weekend',
		displayName: 'Consults Weekend',
		taskType: {
			name: 'Consult WS',
			weight: 0,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'CTICU',
		displayName: 'CTICU',
		taskType: {
			name: 'ICU - Others',
			weight: 0.9,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'CTICU Weekend',
		displayName: 'CTICU Weekend',
		taskType: {
			name: 'ICU - Others',
			weight: 0.9,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'DMC',
		displayName: 'Clinic - Davie',
		taskType: {
			name: 'Clinic DMC',
			weight: 1,
			hours: 10
		}
	},
	{
		name: 'DMC Sleep',
		displayName: 'Clinic - Davie Sleep',
		taskType: {
			name: 'Clinic DMC',
			weight: 0.5,
			hours: 5
		},
		comments: 'Each session is half day.'
	},
	{
		name: 'Faculty CPET Reader',
		displayName: 'CPET',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 12
		}
	},
	{
		name: 'Faculty PFT Reader',
		displayName: 'PFT',
		taskType: {
			name: 'MISC',
			weight: 1 / 5,
			hours: 12
		}
	},
	{
		name: 'FCC faculty',
		displayName: 'Clinic - Fellow',
		taskType: {
			name: 'Clinic WS',
			weight: 1,
			hours: 12
		},
		comments: 'Each shift is 2 sessions (AM and PM)'
	},
	{
		name: 'HP After Hours Pulm Call',
		displayName: 'HP Pulmonary Night Call',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'HP After Hours Pulm Call Weekend',
		displayName: 'HP Pulmonary Night Call Weekend',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'HP Hospital ICU',
		displayName: 'MICU HPMC',
		taskType: {
			name: 'MICU HP',
			weight: 0.9,
			hours: 12
		},
		comments: 'This is combined with HP ICU Day 1 PCCM and Day 2 PCCM',
		separateWeekend: true
	},
	{
		name: 'HP Hospital ICU Weekend',
		displayName: 'MICU HPMC Weekend',
		taskType: {
			name: 'MICU HP',
			weight: 0.9,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'HP Hospital ICU Day 1 PCCM',
		displayName: 'MICU - HPMC',
		taskType: {
			name: 'MICU HP',
			weight: 0.9,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'HP Hospital ICU Day 1 PCCM Weekend',
		displayName: 'MICU - HPMC Weekend',
		taskType: {
			name: 'MICU HP',
			weight: 0.9,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'HP Hospital ICU Day 2 PCCM',
		displayName: 'MICU - HPMC',
		taskType: {
			name: 'MICU HP',
			weight: 0.9,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'HP Hospital ICU Day 2 PCCM Weekend',
		displayName: 'MICU - HPMC Weekend',
		taskType: {
			name: 'MICU HP',
			weight: 0.9,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'HP Hospital ICU Night',
		displayName: 'MICU NIGHT - HPMC',
		taskType: {
			name: 'MICU Night HP',
			weight: 1.25,
			hours: 12
		},
		comments: 'This is combined with HP ICU Night PCCM',
		isNight: true,
		separateWeekend: true
	},
	{
		name: 'HP Hospital ICU Night Weekend',
		displayName: 'MICU NIGHT - HPMC Weekend',
		taskType: {
			name: 'MICU Night HP',
			weight: 1.25,
			hours: 12
		},
		comments: 'This is combined with HP ICU Night PCCM',
		isWeekend: true,
		isNight: true
	},
	{
		name: 'HP Hospital ICU Night PCCM',
		displayName: 'MICU NIGHT - HPMC',
		taskType: {
			name: 'MICU Night HP',
			weight: 1.25,
			hours: 12
		},
		isNight: true,
		separateWeekend: true
	},
	{
		name: 'HP Hospital ICU Night PCCM Weekend',
		displayName: 'MICU NIGHT - HPMC Weekend',
		taskType: {
			name: 'MICU Night HP',
			weight: 1.25,
			hours: 12
		},
		isWeekend: true,
		isNight: true
	},
	{
		name: 'HP Proc',
		displayName: 'PPT HP',
		taskType: {
			name: 'Procedures HP',
			weight: 1,
			hours: 12
		}
	},
	{
		name: 'HP Pulmonary Consults',
		displayName: 'Consult - HP',
		taskType: {
			name: 'Consult HP',
			weight: 0.5,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'HP Pulmonary Consults Weekend',
		displayName: 'Consult - HP Weekend',
		taskType: {
			name: 'Consult HP',
			weight: 0.5,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'HP CC',
		displayName: 'Clinic - HP CC',
		taskType: {
			name: 'Clinic HP',
			weight: 1,
			hours: 10
		}
	},
	{
		name: 'Irving Park Clinic',
		displayName: 'Clinic - Irving Park',
		taskType: {
			name: 'Clinic GSO',
			weight: 1,
			hours: 10
		}
	},
	{
		name: 'Lex',
		displayName: 'Clinic - Lex',
		taskType: {
			name: 'Clinic Lex',
			weight: 1,
			hours: 10
		}
	},
	{
		name: 'Lex ICU',
		displayName: 'MICU - Lex',
		taskType: {
			name: 'MICU Lex',
			weight: 0.9,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'Lex ICU Weekend',
		displayName: 'MICU - Lex Weekend',
		taskType: {
			name: 'MICU Lex',
			weight: 0.9,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'MICU 0',
		displayName: 'MICU O',
		taskType: {
			name: 'MICU WS',
			weight: 0.9,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'MICU 0 Weekend',
		displayName: 'MICU O Weekend',
		taskType: {
			name: 'MICU WS',
			weight: 0.9,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'MICU A',
		displayName: 'MICU A',
		taskType: {
			name: 'MICU WS',
			weight: 0.9,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'MICU A Weekend',
		displayName: 'MICU A Weekend',
		taskType: {
			name: 'MICU WS',
			weight: 0.9,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'MICU B',
		displayName: 'MICU B',
		taskType: {
			name: 'MICU WS',
			weight: 0.9,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'MICU B Weekend',
		displayName: 'MICU B Weekend',
		taskType: {
			name: 'MICU WS',
			weight: 0.9,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'MICU C',
		displayName: 'MICU C',
		taskType: {
			name: 'MICU WS',
			weight: 0.9,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'MICU C Weekend',
		displayName: 'MICU C Weekend',
		taskType: {
			name: 'MICU WS',
			weight: 0.9,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'NICU',
		displayName: 'NICU',
		taskType: {
			name: 'ICU - Others',
			weight: 1,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'NICU Weekend',
		displayName: 'NICU Weekend',
		taskType: {
			name: 'ICU - Others',
			weight: 1,
			hours: 12
		},
		isWeekend: true
	},
	{
		name: 'Night MICU Attending',
		displayName: 'MICU Night WS',
		taskType: {
			name: 'MICU Night WS',
			weight: 0.6,
			hours: 12
		},
		isNight: true,
		separateWeekend: true
	},
	{
		name: 'Night MICU Attending Weekend',
		displayName: 'MICU Night WS Weekend',
		taskType: {
			name: 'MICU Night WS',
			weight: 0.6,
			hours: 12
		},
		isWeekend: true,
		isNight: true
	},
	{
		name: 'Night Pulm Attending',
		displayName: 'Pulm Night',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 12
		},
		isNight: true,
		separateWeekend: true
	},
	{
		name: 'Night Pulm Attending Weekend',
		displayName: 'Pulm Night Weekend',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 12
		},
		isWeekend: true,
		isNight: true
	},
	{
		name: 'PERT',
		displayName: 'PERT',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 12
		}
	},
	{
		name: 'PPT (room 11 GETA PPT)',
		displayName: 'PPT 11',
		taskType: {
			name: 'Procedures WS GETA',
			weight: 1,
			hours: 12
		}
	},
	{
		name: 'Procedures (room 9 MS PPT)',
		displayName: 'PPT 9',
		taskType: {
			name: 'Procedures WS MS',
			weight: 1,
			hours: 12
		}
	},
	{
		name: 'Premier Clinic',
		displayName: 'Clinic - Premier',
		taskType: {
			name: 'Clinic HP',
			weight: 1,
			hours: 10
		}
	},
	{
		name: 'Telehealth',
		displayName: 'Telehealth',
		taskType: {
			name: 'Clinic Virtual',
			weight: 1,
			hours: 10
		}
	},
	{
		name: 'TOP',
		displayName: 'Clinic - TOP CC',
		taskType: {
			name: 'Clinic WS',
			weight: 0.5,
			hours: 5
		},
		comments: 'Each session is half day.'
	},
	{
		name: 'TOP2',
		displayName: 'Clinic - TOP Charlois',
		taskType: {
			name: 'Clinic WS',
			weight: 0.5,
			hours: 5
		},
		comments: 'Each session is half day.'
	},
	{
		name: 'Travel',
		displayName: 'Travel',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 0
		}
	},
	{
		name: 'Triage',
		displayName: 'Triage',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 12
		}
	},
	{
		name: 'VA',
		displayName: 'VA',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 10
		}
	},
	{
		name: 'VAC',
		displayName: 'VAC',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 0
		}
	},
	{
		name: 'Westchester Clinic',
		displayName: 'Clinic - Westchester',
		taskType: {
			name: 'Clinic HP',
			weight: 1,
			hours: 10
		}
	}
];

export const taskTypeColors: Record<string, string> = {
	// MISC. These don't have weights
	VAC: 'hsl(208 18% 60%)',
	Travel: 'hsl(208 18% 60%)',
	CME: 'hsl(208 16% 63%)',
	Admin: 'hsl(208 14% 68%)',
	MISC: 'hsl(208 12% 72%)',
	Triage: 'hsl(208 10% 76%)',
	PERT: 'hsl(208 8% 79%)',
	'Faculty CPET Reader': 'hsl(208 6% 83%)',
	'HP After Hours Pulm Call': 'hsl(208 4% 86%)',
	'HP After Hours Pulm Call Weekend': 'hsl(208 4% 89%)',
	'Night Pulm Attending': 'hsl(208 4% 86%)',
	'Night Pulm Attending Weekend': 'hsl(208 4% 89%)',

	// super categories
	Clinic: 'hsl(124, 12%, 45%)',
	Procedures: 'hsl(29 53% 61%)',
	ICU: 'hsl(208 27% 53%)',
	Consult: 'hsl(337 22% 63%)',

	'MICU WS': 'hsl(208 27% 53%)',
	'MICU HP': 'hsl(208 25% 55%)',
	'MICU Lex': 'hsl(208 23% 58%)',
	'MICU Night WS': 'hsl(208 21% 61%)',
	'MICU Night HP': 'hsl(208 19% 64%)',
	CVICU: 'hsl(208 17% 67%)',
	'CVICU Night': 'hsl(208 15% 70%)',
	'ICU - Others': 'hsl(208 13% 73%)',

	'Consult WS': 'hsl(337 22% 63%)',
	'Consult HP': 'hsl(337 20% 66%)',
	'Faculty PFT Reader': 'hsl(337 18% 69%)',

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
	{ name: 'MICU Night WS', superCategory: 'ICU' },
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
