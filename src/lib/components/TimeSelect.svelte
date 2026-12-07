<script lang="ts">
	import type { TaskAnalysis } from '$lib/types';

	type Props = {
		selectedYear: string;
		selectedQuarter: string;
		analysisObject: TaskAnalysis | undefined;
		comparisonAnalysisObject: TaskAnalysis | undefined;
	};

	let {
		selectedYear = $bindable(),
		selectedQuarter = $bindable(),
		analysisObject,
		comparisonAnalysisObject
	}: Props = $props();

	let availableYears = $derived(
		[
			...new Set([
				...Object.keys(analysisObject?.years ?? {}),
				...Object.keys(comparisonAnalysisObject?.years ?? {})
			])
		].sort((a, b) => b.localeCompare(a))
	);

	let availableQuarters = $derived.by(() => {
		if (selectedYear === 'All') return [];

		const quarters = new Set([
			...Object.keys(analysisObject?.years[selectedYear]?.quarters ?? {}),
			...Object.keys(comparisonAnalysisObject?.years[selectedYear]?.quarters ?? {})
		]);

		return [...quarters].sort();
	});
</script>

{#if analysisObject}
	<div class="card card-lg">
		<div role="tablist" class="tabs tabs-lift tabs-lg">
			<button
				class="tab"
				role="tab"
				class:tab-active={selectedYear === 'All'}
				onclick={() => {
					selectedYear = 'All';
					selectedQuarter = 'All';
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
						selectedYear = year;
						selectedQuarter = 'All';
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
								selectedYear = year;
								selectedQuarter = quarter;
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
