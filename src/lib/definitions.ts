import type { Task } from '$lib/types';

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
			name: 'ICU - Others',
			weight: 0.9,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'ANES CV ICU Att N',
		displayName: 'CVICU Night',
		taskType: {
			name: 'ICU - Others',
			weight: 0.9,
			hours: 12
		},
		separateWeekend: true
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
		name: 'CTICU', // TODO
		displayName: 'CTICU',
		taskType: {
			name: 'ICU - Others',
			weight: 1,
			hours: 12
		},
		separateWeekend: true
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
		name: 'DMC Sleep', // TODO
		displayName: 'Clinic - Davie Sleep',
		taskType: {
			name: 'Clinic DMC',
			weight: 0.5,
			hours: 5
		},
		comments: 'Each session is half day.'
	},
	{
		name: 'Faculty CPET Reader', // TODO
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
		name: 'HP Hospital ICU Night', // TODO
		displayName: 'MICU NIGHT - HPMC',
		taskType: {
			name: 'MICU Night HP',
			weight: 1.25,
			hours: 12
		},
		comments: 'This is combined with HP ICU Night PCCM',
		separateWeekend: true
	},
	{
		name: 'HP Hospital ICU Night PCCM',
		displayName: 'MICU NIGHT - HPMC',
		taskType: {
			name: 'MICU Night HP',
			weight: 1.25,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'HP Proc',
		displayName: 'PPT - HP',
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
		name: 'NICU',
		displayName: 'NICU',
		taskType: {
			name: 'ICU - Others',
			weight: 1,
			hours: 12
		}
	},
	{
		name: 'Night MICU Attending',
		displayName: 'MICU Night WS',
		taskType: {
			name: 'MICU Night',
			weight: 0.6,
			hours: 12
		},
		separateWeekend: true
	},
	{
		name: 'Night Pulm Attending',
		displayName: 'Pulm Night',
		taskType: {
			name: 'MISC',
			weight: 0,
			hours: 12
		},
		separateWeekend: true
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
