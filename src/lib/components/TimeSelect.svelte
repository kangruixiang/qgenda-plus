<script lang="ts">
	import { getAnalysisState } from '$lib/state/analyze.svelte';

	const analysis = getAnalysisState();
	let availableYears = $derived(
		[
			...new Set([
				...Object.keys(analysis?.scheduleOne?.analysisObject?.years ?? {}),
				...Object.keys(analysis?.scheduleTwo?.analysisObject?.years ?? {})
			])
		].sort((a, b) => b.localeCompare(a))
	);

	const selectedYear = $derived(analysis.scheduleOne.selectedYear);
	const selectedQuarter = $derived(analysis.scheduleOne.selectedQuarter);
	let yearOneData = $derived(
		analysis?.scheduleOne?.analysisObject?.years[selectedYear]?.quarters ?? {}
	);
	let yearTwoData = $derived(
		analysis?.scheduleTwo?.analysisObject?.years[selectedYear]?.quarters ?? {}
	);

	let availableQuarters = $derived.by(() => {
		if (selectedYear === 'All') return [];

		const quarters = new Set([...Object.keys(yearOneData), ...Object.keys(yearTwoData)]);

		return [...quarters].sort();
	});
</script>

{#if analysis}
	<div class="card card-lg">
		<div role="tablist" class="tabs tabs-lift tabs-lg">
			<button
				class="tab"
				role="tab"
				class:tab-active={selectedYear === 'All'}
				onclick={() => {
					analysis.scheduleOne.selectedYear = 'All';
					analysis.scheduleOne.selectedQuarter = 'All';
					analysis.scheduleTwo.selectedYear = 'All';
					analysis.scheduleTwo.selectedQuarter = 'All';
					analysis.scheduleOne.getSchedule();
					analysis.scheduleTwo.getSchedule();
				}}
			>
				All
			</button>
			{#each availableYears as year (year)}
				<button
					role="tab"
					class="tab text-primary"
					class:tab-active={selectedYear === year && selectedQuarter === 'All'}
					onclick={() => {
						analysis.scheduleOne.selectedYear = year;
						analysis.scheduleOne.selectedQuarter = 'All';
						analysis.scheduleTwo.selectedYear = year;
						analysis.scheduleTwo.selectedQuarter = 'All';
						analysis.scheduleOne.getSchedule();
						analysis.scheduleTwo.getSchedule();
					}}
				>
					{year}
				</button>

				{#if selectedYear === year}
					{#each availableQuarters as quarter (quarter)}
						<button
							role="tab"
							class="tab"
							class:tab-active={selectedYear === year && selectedQuarter === quarter}
							onclick={() => {
								analysis.scheduleOne.selectedYear = year;
								analysis.scheduleOne.selectedQuarter = quarter;
								analysis.scheduleTwo.selectedYear = year;
								analysis.scheduleTwo.selectedQuarter = quarter;
								analysis.scheduleOne.getSchedule();
								analysis.scheduleTwo.getSchedule();
							}}
						>
							{quarter}
						</button>
					{/each}
				{/if}
			{/each}
		</div>
	</div>
{/if}
