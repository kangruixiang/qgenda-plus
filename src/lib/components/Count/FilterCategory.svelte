<script lang="ts">
	import { superCategories } from '$lib/types';
	import { getAnalysisState } from '$lib/state/analyze.svelte';

	const analysis = getAnalysisState();
</script>

<div class="flex flex-col gap-golden-md py-golden-lg">
	<span class="card-title">Filter by</span>
	<div class="grid grid-cols-3 gap-golden-md">
		{#each superCategories as superCategory (superCategory)}
			<button
				class="btn"
				onclick={() => {
					analysis.scheduleOne.selectedSuperCategory = superCategory;
					analysis.scheduleTwo.selectedSuperCategory = superCategory;
					analysis.scheduleOne.getTaskTypeData();
					analysis.scheduleTwo.getTaskTypeData();
				}}>{superCategory}</button
			>
		{/each}
	</div>
</div>
