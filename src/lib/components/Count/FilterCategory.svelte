<script lang="ts">
	import { superCategories } from '$lib/types';

	type Props = {
		selectedSuperCategory: string;
	};

	let { selectedSuperCategory = $bindable() }: Props = $props();
</script>

<div class="flex flex-col gap-golden-md py-golden-lg">
	<span class="card-title">Filter by</span>
	<div class="grid grid-cols-3 gap-golden-md">
		{#each superCategories as superCategory (superCategory)}
			<button class="btn" onclick={() => (selectedSuperCategory = superCategory)}
				>{superCategory}</button
			>
		{/each}
	</div>
</div>
