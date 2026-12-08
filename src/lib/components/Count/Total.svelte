<script lang="ts">
	type Props = {
		totalShifts: number;
		comparisonTotalShifts: number;
		differenceDays: number;
		isComparing: boolean;
	};

	let { totalShifts = 0, comparisonTotalShifts = 0, differenceDays, isComparing }: Props = $props();
</script>

<div
	class="p-golden-lg bg-base-200 mt-golden-lg rounded-lg grid grid-cols-12 gap-y-golden-sm gap-x-golden-sm items-center"
>
	{#snippet snippetTotalCount(totalDays: number, comparisonDays: number, isComparing: boolean)}
		{#if totalDays !== 0}
			<div class="col-span-7 text-lg">Total Shifts</div>
			<div class="col-span-1"></div>
			<div class="col-span-4 text-right whitespace-nowrap">
				<span class="text-4xl">{Math.round(totalDays * 100) / 100}</span>
				<span class="text-xs font-semibold text-base-content/50">shifts</span>
			</div>
		{/if}
		{#if comparisonDays !== 0}
			<div class="col-span-7 text-lg">Comparison Total Shifts</div>
			<div class="col-span-1"></div>
			<div class="col-span-4 text-right whtiespace-nowrap">
				<span class="text-4xl">{Math.round(comparisonDays * 100) / 100}</span>
				{#if totalDays === 0}
					<span class="text-xs font-semibold text-base-content/50">shifts</span>
				{:else if isComparing && differenceDays !== 0}
					<span class="text-sm"
						>({differenceDays > 0 ? '+' : '-'}{Math.round(differenceDays * 100) / 100})</span
					>
				{:else if differenceDays === 0}
					<span class="text-xs font-semibold text-base-content/50">shifts</span>
				{/if}
			</div>
		{/if}
	{/snippet}

	{#if isComparing}
		{@render snippetTotalCount(totalShifts, comparisonTotalShifts, true)}
	{:else}
		{@render snippetTotalCount(totalShifts, comparisonTotalShifts, false)}
	{/if}
</div>
