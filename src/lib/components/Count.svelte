<script lang="ts">
	import { getAnalysisState } from '$lib/state/analyze.svelte';
	import { tasks } from '$lib/definitions';

	import Total from '$lib/components/Count/Total.svelte';
	import PieChart from '$lib/components/PieChart.svelte';
	import FilterCategory from '$lib/components/Count/FilterCategory.svelte';

	type Props = {
		scheduleName: string;
		scheduleTwoName: string;
		isSecondSchedule: boolean;
	};

	let { scheduleName, scheduleTwoName, isSecondSchedule }: Props = $props();

	const analysis = getAnalysisState();
	let selectedYear = $derived(analysis.scheduleOne.selectedYear);
	let selectedQuarter = $derived(analysis.scheduleOne.selectedQuarter);
	let quarterDateRange = $derived(analysis.scheduleOne.quarterDateRange);

	let taskWeights = $derived(analysis.scheduleOne.taskWeights);
	let taskDisplayNames = $derived(analysis.scheduleOne.taskDisplayNames);
	let taskComments = $derived(analysis.scheduleOne.taskComments);

	let adjustedAnalysis = $derived(analysis.scheduleOne.filteredAdjustedAnalysis);
	let adjustedComparisonAnalysis = $derived(analysis.scheduleTwo.filteredAdjustedAnalysis);

	let combinedTasks = $derived.by(() => {
		const taskNames = new Set([
			...Object.keys(adjustedAnalysis?.byTask ?? {}),
			...Object.keys(adjustedComparisonAnalysis?.byTask ?? {})
		]);

		const result = [...taskNames]
			.sort((a, b) => (taskDisplayNames[a] ?? a).localeCompare(taskDisplayNames[b] ?? b))
			.map((taskName) => ({
				taskName,
				displayName: taskDisplayNames[taskName] ?? taskName,
				comment: taskComments[taskName] ?? '',
				item: adjustedAnalysis?.byTask[taskName],
				comparisonItem: adjustedComparisonAnalysis?.byTask[taskName]
			}));
		return result;
	});

	const maxShift = $derived.by(() => {
		const shifts = [
			...Object.values(adjustedAnalysis?.byTask ?? {}).map((item) => item.shift),
			...Object.values(adjustedComparisonAnalysis?.byTask ?? {}).map((item) => item.shift)
		];
		return shifts.length ? Math.max(...shifts) : 0;
	});

	function resetWeights() {
		analysis.scheduleOne.taskWeights = Object.fromEntries(
			tasks.map((task) => [task.name, task.taskType.weight])
		);
		analysis.scheduleOne.refreshAdjustedAnalysis();
	}

	let isComparing = $derived.by(() => {
		if (!analysis?.scheduleOne?.analysisObject || !analysis?.scheduleTwo?.analysisObject)
			return false;
		if (
			!analysis?.scheduleOne?.analysisObject?.total.weightedShift ||
			!analysis?.scheduleTwo?.analysisObject?.total.weightedShift
		)
			return false;
		return true;
	});

	// for charts
	let taskTypeData = $derived(analysis.scheduleOne.taskTypeData);
	let comparisonTaskTypeData = $derived(analysis.scheduleTwo.taskTypeData);
</script>

<div class="card card-lg">
	{#if selectedYear !== 'All'}
		<h2 class="card-title mt-golden-xl">{selectedYear} - {selectedQuarter}</h2>
		{#if quarterDateRange}
			<div class="text-base-content/70 font-light">
				{quarterDateRange.start} - {quarterDateRange.end}
			</div>
		{/if}
	{/if}

	<!-- <label class="label my-golden-md"
		>Add hypothetical scenario
		<input type="checkbox" bind:checked={makeFutureTasks} class="toggle" />
	</label> -->

	{#if isSecondSchedule}
		<div class="p-golden-lg mb-golden-xl">
			<Total {isComparing} {scheduleName} {scheduleTwoName} />

			<div class="grid grid-cols-2 gap-golden-md mt-golden-xl p-golden-md">
				<PieChart data={taskTypeData} {selectedYear} />
				<PieChart data={comparisonTaskTypeData} {selectedYear} />
			</div>

			<FilterCategory />
		</div>
	{:else}
		<div class="grid md:grid-cols-3 gap-golden-md mt-golden-lg">
			<div>
				<Total {isComparing} {scheduleName} {scheduleTwoName} />
				<FilterCategory />
			</div>
			<div class="col-span-2 p-golden-md">
				<PieChart data={taskTypeData} {selectedYear} />
			</div>
		</div>
	{/if}

	{#if isSecondSchedule}
		<div class="px-golden-lg flex flex-col gap-golden-md">
			<div class="flex items-center gap-golden-md">
				<div class="h-5 w-5 rounded-sm bg-primary"></div>
				{scheduleName}
			</div>
			<div class="flex items-center gap-golden-md">
				<div class="h-5 w-5 rounded-sm bg-primary/30"></div>
				{scheduleTwoName}
			</div>
		</div>
	{/if}

	<div class="mt-golden-lg">
		<div
			class="grid grid-cols-12 gap-golden-sm items-center bg-base-200 font-semibold text-sm w-full p-golden-lg rounded-md text-base-content/70 mb-4"
		>
			<div class="col-span-3 px-golden-sm">Name</div>
			<div class="col-span-6">Actual Number of Shifts</div>
			<div class="col-span-1 text-center">Weight</div>
			<div class="col-span-2 text-right">Calculated</div>
		</div>

		{#each combinedTasks as { taskName, displayName, item, comparisonItem, comment }, i (taskName)}
			{@const percent = maxShift ? ((item?.shift ?? 0) / maxShift) * 100 : 0}
			{@const comparisonPercent = maxShift ? ((comparisonItem?.shift ?? 0) / maxShift) * 100 : 0}

			<!-- {@const newItem = data.futureTaskObject[i]} -->

			<div
				class:py-golden-md={isComparing}
				class="grid grid-cols-12 px-golden-lg gap-y-golden-sm gap-x-golden-sm items-center group hover:bg-base-200"
			>
				<div class="col-span-3 px-golden-sm my-golden-sm tooltip tooltip-start" data-tip={comment}>
					{displayName}
				</div>

				{#snippet renderBar(percent: number, shift: number, bgColor: string = 'bg-primary')}
					<div class="flex bg-secondary/20 space-x-golden-md h-6 border border-black">
						<div
							class={`bg-primary px-golden-md pl-golden-lg h-full text-[#f4ebd7] flex min-w-6 items-center justify-end group-hover:text-[#fcf9f2] ${bgColor}`}
							style={`width: ${percent}%`}
						>
							{#if shift >= 5 || Number.isInteger(shift)}
								{Math.round(shift * 100) / 100}
							{/if}
						</div>

						{#if shift < 5 && !Number.isInteger(shift)}
							<div>
								{shift}
							</div>
						{/if}
					</div>
				{/snippet}

				<div class="col-span-6 relative flex flex-col gap-y-golden-sm">
					{#if item}
						{@render renderBar(percent, item.shift)}
					{/if}

					{#if comparisonItem}
						{@render renderBar(comparisonPercent, comparisonItem.shift, 'bg-primary/30')}
					{/if}

					<!-- {#if makeFutureTasks}
						<div class="flex items-center justify-center gap-golden-sm">
							<input
								type="range"
								min="0"
								step="0.5"
								max={item.count + 20}
								class="range rounded-none w-full text-[#bab7a6] [--range-thumb:#584d09] dark:text-base-300 dark:[--range-thumb:#3a382c]"
								bind:value={newItem.count}
							/>
							<span class="w-10 text-base-content/70"> {newItem.count}</span>
						</div>
					{/if} -->
				</div>

				<div class="col-span-1 flex">
					<input
						type="number"
						class="input"
						required
						placeholder=""
						min="0"
						max="5"
						step="0.5"
						bind:value={taskWeights[taskName]}
						onchange={() => analysis.scheduleOne.refreshAdjustedAnalysis()}
						title="days"
					/>
				</div>

				<div class="col-span-2 text-right pr-golden-sm whitespace-nowrap">
					<span class="text-lg"
						>{Math.round((item?.weightedShift ?? comparisonItem?.weightedShift ?? 0) * 100) /
							100}</span
					>

					<span class="text-xs font-semibold text-base-content/50">shifts</span>

					<!-- only show if has both schedules, but individual tasks can be undefined -->
					{#if adjustedAnalysis && adjustedComparisonAnalysis && isSecondSchedule}
						{#if comparisonItem?.weightedShift !== item?.weightedShift}
							{@const shift = item?.weightedShift ?? 0}
							{@const comparisonShift = comparisonItem?.weightedShift ?? 0}
							{@const positive = comparisonShift - shift > 0 ? '+' : ''}
							<hr class="text-base-300 ml-golden-lg" />
							<div class={`${positive ? 'text-primary' : 'text-[#7c3a4e]'}`}>
								{positive}{Math.round((comparisonShift - shift) * 100) / 100}
							</div>
						{/if}
					{/if}

					<!-- {#if makeFutureTasks && newItem.count - item.count != 0}
						<hr class="text-base-300 ml-golden-lg" />
						{newItem.count - item.count > 0 ? '+' : ''}{newItem.count - item.count}
					{/if} -->
				</div>
			</div>
		{/each}
	</div>
	<div class="my-golden-xl h-4 bg-base-200 rounded-md 2xl:mb-golden-4xl"></div>
</div>
<!-- <div class="flex w-full">
			<div class="flex-1"></div>
			<button class="btn" onclick={resetWeights}>Reset Weights</button>
		</div> -->
