<script lang="ts">
	import { cloneAnalysis, recalculateSection } from '$lib/analyze';
	import { tasks } from '$lib/definitions';
	import { type SuperCategory, type CountAnalysis } from '$lib/types';

	import Total from '$lib/components/Count/Total.svelte';
	import PieChart from '$lib/components/PieChart.svelte';
	import FilterCategory from '$lib/components/Count/FilterCategory.svelte';
	import { getTaskTypeData } from '$lib/utils.svelte';

	type Props = {
		analysis: CountAnalysis | undefined;
		comparisonAnalysis?: CountAnalysis | undefined;
		selectedYear: string;
		selectedQuarter: string;
		scheduleName: string;
		scheduleTwoName: string;
		isSecondSchedule: boolean;
		quarterDateRange:
			| {
					start: string;
					end: string;
			  }
			| undefined;
	};

	let {
		analysis,
		selectedYear,
		selectedQuarter,
		comparisonAnalysis,
		scheduleName,
		scheduleTwoName,
		isSecondSchedule,
		quarterDateRange
	}: Props = $props();

	let taskWeights = $state(
		Object.fromEntries(tasks.map((task) => [task.name, task.taskType.weight]))
	);

	let selectedSuperCategory = $state<SuperCategory>('All');

	let adjustedAnalysis = $derived.by(() => {
		if (!analysis) return undefined;

		const updated = cloneAnalysis(analysis);
		recalculateSection(updated, taskWeights);

		return updated;
	});

	let adjustedComparisonAnalysis = $derived.by(() => {
		if (!comparisonAnalysis) return undefined;

		const updated = cloneAnalysis(comparisonAnalysis);
		recalculateSection(updated, taskWeights);

		return updated;
	});

	const taskDisplayNames = Object.fromEntries(tasks.map((task) => [task.name, task.displayName]));

	const taskComments = Object.fromEntries(tasks.map((task) => [task.name, task.comments]));

	let combinedTasks = $derived.by(() => {
		const taskNames = new Set([
			...Object.keys(adjustedAnalysis?.byTask ?? {}),
			...Object.keys(adjustedComparisonAnalysis?.byTask ?? {})
		]);

		const result = [...taskNames]
			.sort((a, b) => taskDisplayNames[a].localeCompare(taskDisplayNames[b]))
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
		if (!adjustedAnalysis)
			return Math.max(
				...Object.values(adjustedComparisonAnalysis!.byTask).map((item) => item.shift)
			);
		return Math.max(...Object.values(adjustedAnalysis.byTask).map((item) => item.shift));
	});

	function resetWeights() {
		taskWeights = Object.fromEntries(tasks.map((task) => [task.name, task.taskType.weight]));
	}

	let isComparing = $derived.by(() => {
		if (!analysis || !comparisonAnalysis) return false;
		if (!analysis.total.weightedShift || !comparisonAnalysis.total.weightedShift) return false;
		return true;
	});

	let totalShifts = $derived(adjustedAnalysis?.total.weightedShift ?? 0);
	let comparisonTotalShifts = $derived(adjustedComparisonAnalysis?.total?.weightedShift ?? 0);
	let differenceDays = $derived(comparisonTotalShifts - totalShifts);
	let weekendShifts = $derived(adjustedAnalysis?.total.weekendWeightedShift ?? 0);
	let comparisonWeekendShifts = $derived(
		adjustedComparisonAnalysis?.total.weekendWeightedShift ?? 0
	);
	let nightShifts = $derived(adjustedAnalysis?.total.nightWeightedShift ?? 0);
	let comparisonNightShifts = $derived(adjustedComparisonAnalysis?.total.nightWeightedShift ?? 0);

	// for charts
	let taskTypeData = $derived(getTaskTypeData(analysis, selectedSuperCategory));
	let comparisonTaskTypeData = $derived(getTaskTypeData(comparisonAnalysis, selectedSuperCategory));
</script>

<!-- {#if adjustedAnalysis}
	<pre>
        {JSON.stringify(adjustedAnalysis, null, 2)}
    </pre>
{/if} -->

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
			<Total
				{totalShifts}
				{comparisonTotalShifts}
				{isComparing}
				{differenceDays}
				{scheduleName}
				{scheduleTwoName}
				{weekendShifts}
				{nightShifts}
				{comparisonWeekendShifts}
				{comparisonNightShifts}
			/>

			<div class="grid grid-cols-2 gap-golden-md mt-golden-xl p-golden-md">
				<PieChart data={taskTypeData} {selectedYear} />
				<PieChart data={comparisonTaskTypeData} {selectedYear} />
			</div>

			<FilterCategory bind:selectedSuperCategory />
		</div>
	{:else}
		<div class="grid md:grid-cols-3 gap-golden-md mt-golden-lg">
			<div>
				<Total
					{totalShifts}
					{comparisonTotalShifts}
					{isComparing}
					{differenceDays}
					{scheduleName}
					{scheduleTwoName}
					{weekendShifts}
					{nightShifts}
					{comparisonWeekendShifts}
					{comparisonNightShifts}
				/>
				<FilterCategory bind:selectedSuperCategory />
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
						title="days"
					/>
				</div>

				<div class="col-span-2 text-right pr-golden-sm whitespace-nowrap">
					<span class="text-lg"
						>{Math.round((item?.weightedShift ?? comparisonItem?.weightedShift) * 100) / 100}</span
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
