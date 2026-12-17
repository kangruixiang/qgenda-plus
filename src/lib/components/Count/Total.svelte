<script lang="ts">
	import { getAnalysisState } from '$lib/state/analyze.svelte';

	type Props = {
		isComparing: boolean;
		scheduleName: string;
		scheduleTwoName: string;
	};

	let { isComparing, scheduleName, scheduleTwoName }: Props = $props();

	const analysis = getAnalysisState();
	let totalShifts = $derived(analysis.scheduleOne.totalShifts);
	let comparisonTotalShifts = $derived(analysis.scheduleTwo.totalShifts);
	let differenceDays = $derived(comparisonTotalShifts - totalShifts);
	let weekendShifts = $derived(analysis.scheduleOne.weekendShifts);
	let comparisonWeekendShifts = $derived(analysis.scheduleTwo.weekendShifts);
	let nightShifts = $derived(analysis.scheduleOne.nightShifts);
	let comparisonNightShifts = $derived(analysis.scheduleTwo.nightShifts);
</script>

{#snippet renderWeekendNight(wkndShift: number, nightshift: number)}
	<div class="grid grid-cols-2 justify-between mt-golden-xl">
		<div>
			<div class="text-lg">Weekends</div>
			<div>
				<span class="text-3xl">{Math.round(wkndShift * 100) / 100}</span>
				<span class="text-xs font-semibold text-base-content/50">shifts</span>
			</div>
		</div>
		<div class="text-right">
			<div class="text-lg">Nights</div>
			<div>
				<span class="text-3xl">{Math.round(nightshift * 100) / 100}</span>
				<span class="text-xs font-semibold text-base-content/50">shifts</span>
			</div>
		</div>
	</div>
{/snippet}

<div>
	{#if !isComparing}
		<div class="bg-base-200 rounded-lg card-body">
			{#if totalShifts !== 0}
				<div class="card-title">Total Shifts</div>
				<div class="text-right">
					<span class="text-6xl">{Math.round(totalShifts * 100) / 100}</span>
					<span class="text-xs font-semibold text-base-content/50">shifts</span>
				</div>
			{/if}
			{#if comparisonTotalShifts !== 0}
				<div class="card-title">Comparison Shifts</div>
				<div class="text-right">
					<span class="text-6xl">{Math.round(comparisonTotalShifts * 100) / 100}</span>
					<span class="text-xs font-semibold text-base-content/50">shifts</span>
				</div>
			{/if}
			{@render renderWeekendNight(weekendShifts, nightShifts)}
		</div>
	{:else}
		<div class="grid grid-cols-2 gap-golden-4xl">
			{#if totalShifts !== 0}
				<div class="text-right bg-base-200 rounded-lg card-body">
					<div class="card-title">
						Total Shifts <span class="font-light">({scheduleName})</span>
					</div>

					<span class="text-6xl">{Math.round(totalShifts * 100) / 100}</span>
					<span class="text-xs font-semibold text-base-content/50">shifts</span>
					{@render renderWeekendNight(weekendShifts, nightShifts)}
				</div>
			{/if}

			{#if comparisonTotalShifts !== 0}
				<div class:col-start-2={totalShifts === 0} class="text-right bg-base-200 rounded-lg card-body">
					<div class="card-title">
						Comparison<span class="font-light">({scheduleTwoName})</span>
					</div>

					<span class="text-6xl">{Math.round(comparisonTotalShifts * 100) / 100}</span>

					{#if totalShifts === 0}
						<span class="text-xs font-semibold text-base-content/50">shifts</span>
					{:else if differenceDays !== 0}
						<span class="text-sm"
							>({differenceDays > 0 ? '+' : '-'}{Math.round(differenceDays * 100) / 100})</span
						>
					{:else if differenceDays === 0}
						<span class="text-xs font-semibold text-base-content/50">shifts</span>
					{/if}
					{@render renderWeekendNight(comparisonWeekendShifts, comparisonNightShifts)}
				</div>
			{/if}
		</div>
	{/if}
</div>
