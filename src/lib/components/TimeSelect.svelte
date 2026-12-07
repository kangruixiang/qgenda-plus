<script lang="ts">
	import type { TaskAnalysis } from '$lib/types';

	type Props = {
		selectedYear: string;
		selectedQuarter: string;
		analysisObject: TaskAnalysis | undefined;
	};

	let {
		selectedYear = $bindable(),
		selectedQuarter = $bindable(),
		analysisObject
	}: Props = $props();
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
			{#each Object.keys(analysisObject.years) as year (year)}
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
					{#each Object.keys(analysisObject.years[year].quarters) as quarter (quarter)}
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
