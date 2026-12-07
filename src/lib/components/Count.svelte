<script lang="ts">
	import { cloneAnalysis, recalculateSection } from '$lib/analyze';
	import { tasks } from '$lib/definitions';
	import type { CountAnalysis } from '$lib/types';

	type Props = {
		analysis: CountAnalysis | undefined;
		comparisonAnalysis?: CountAnalysis | undefined;
		selectedYear: string;
		selectedQuarter: string;
		scheduleName: string;
		scheduleTwoName: string;
	};

	let {
		analysis,
		selectedYear,
		selectedQuarter,
		comparisonAnalysis,
		scheduleName,
		scheduleTwoName
	}: Props = $props();

	let taskWeights = $state(
		Object.fromEntries(tasks.map((task) => [task.name, task.taskType.weight]))
	);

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

	const taskDisplayNames = Object.fromEntries(
		tasks.flatMap((task) => [
			[task.name, task.displayName],
			...(task.separateWeekend ? [[`${task.name} Weekend`, `${task.displayName} Weekend`]] : [])
		])
	);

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
				item: adjustedAnalysis?.byTask[taskName],
				comparisonItem: adjustedComparisonAnalysis?.byTask[taskName]
			}));
		console.log('first comparison:', result[0].comparisonItem);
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

	let isComparing = $derived(
		analysis &&
			analysis.total.hours > 0 &&
			comparisonAnalysis &&
			comparisonAnalysis?.total.hours > 0
	);
</script>

<div class="card card-lg">
	{#if selectedYear !== 'All'}
		<h2 class="card-title mx-golden-lg mt-golden-xl">{selectedYear} - {selectedQuarter}</h2>
	{/if}

	{#if scheduleTwoName}
		<div class="flex items-center gap-golden-lg mx-golden-lg mt-golden-xl">
			<div class="flex items-center gap-golden-sm">
				{scheduleName}:
				<div class="h-4 w-4 rounded-sm bg-primary"></div>
			</div>
			<div class="flex items-center gap-golden-sm">
				{scheduleTwoName}:
				<div class="h-4 w-4 rounded-sm bg-primary/30"></div>
			</div>
		</div>
	{/if}
	<!-- <label class="label my-golden-md"
		>Add hypothetical scenario
		<input type="checkbox" bind:checked={makeFutureTasks} class="toggle" />
	</label> -->

	<div class="card-body">
		<div
			class="grid grid-cols-12 gap-golden-sm items-center bg-base-200 font-semibold text-sm w-full p-golden-lg rounded-md text-base-content/70 mb-4"
		>
			<div class="col-span-3 px-golden-sm">Name</div>
			<div class="col-span-6">Actual Number of Shifts</div>
			<div class="col-span-1 text-center">Weight</div>
			<div class="col-span-2 text-right">Calculated</div>
		</div>

		<!-- <pre>
		Filtered comparison: {JSON.stringify(adjustedAnalysis?.byTask, null, 2)}
		Adjusted comparison: {JSON.stringify(adjustedComparisonAnalysis?.byTask, null, 2)}
		combined task: {JSON.stringify(combinedTasks, null, 2)}
		</pre> -->

		<!-- <pre>{JSON.stringify(combinedTasks, null, 2)}</pre> -->
		{#each combinedTasks as { taskName, displayName, item, comparisonItem }, i (taskName)}
			{@const percent = maxShift ? ((item?.shift ?? 0) / maxShift) * 100 : 0}
			{@const comparisonPercent = maxShift ? ((comparisonItem?.shift ?? 0) / maxShift) * 100 : 0}
			{@const baseTaskName = taskName.replace(/ Weekend$/, '')}

			<!-- {@const newItem = data.futureTaskObject[i]} -->

			<div
				class:py-golden-md={isComparing}
				class="grid grid-cols-12 px-golden-lg gap-y-golden-sm gap-x-golden-sm items-center group hover:bg-base-200"
			>
				<div class="col-span-3 px-golden-sm my-golden-sm">
					{displayName}
				</div>

				{#snippet renderBar(percent: number, shift: number, bgColor: string = 'bg-primary')}
					<div class="flex bg-secondary/20 space-x-golden-md h-6 border border-black">
						<div
							class={`bg-primary px-golden-md pl-golden-lg h-full text-[#f4ebd7] flex items-center justify-end group-hover:text-[#fcf9f2] ${bgColor}`}
							style={`width: ${percent}%`}
						>
							{#if shift >= 3 || Number.isInteger(shift)}
								{Math.round(shift * 100) / 100}
							{/if}
						</div>

						{#if shift < 3 && !Number.isInteger(shift)}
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
						bind:value={taskWeights[baseTaskName]}
						title="days"
					/>
				</div>

				<div class="col-span-2 text-right pr-golden-sm whitespace-nowrap">
					<span class="text-lg"
						>{Math.round((item?.weightedShift ?? comparisonItem?.weightedShift) * 100) / 100}</span
					>

					<span class="text-xs font-semibold text-base-content/50">shifts</span>

					{#if isComparing}
						{#if comparisonItem && item}
							{#if comparisonItem.weightedShift !== item.weightedShift}
								{@const positive = comparisonItem.weightedShift - item.weightedShift > 0 ? '+' : ''}
								<hr class="text-base-300 ml-golden-lg" />
								<div class={`${positive ? 'text-primary' : 'text-red-800/80'}`}>
									{positive}{Math.round((comparisonItem.weightedShift - item.weightedShift) * 100) /
										100}
								</div>
							{/if}
						{/if}
					{/if}

					<!-- {#if makeFutureTasks && newItem.count - item.count != 0}
						<hr class="text-base-300 ml-golden-lg" />
						{newItem.count - item.count > 0 ? '+' : ''}{newItem.count - item.count}
					{/if} -->
				</div>
			</div>
		{/each}

		<div
			class="p-golden-lg bg-base-200 mt-golden-lg rounded-lg grid grid-cols-12 gap-y-golden-sm gap-x-golden-sm items-center"
		>
			{#snippet snippetTotalCount(title: string, totalDays: number, future: boolean)}
				<div class="col-span-7 text-lg">{title}</div>
				<div class="col-span-1"></div>
				<div class="col-span-4 text-right whitespace-nowrap">
					<span class="text-4xl">{totalDays.toFixed(1)}</span>
					<!-- {#if future}
						<span class="text-base-content/50"
							>({differenceDays > 0 ? '+' : '-'}{differenceDays})</span
						>
					{/if} -->
					<span class="text-xs font-semibold text-base-content/50">shifts</span>
				</div>
			{/snippet}

			{#if adjustedAnalysis}
				{@render snippetTotalCount(
					'Total Number of Shifts After Calculation',
					adjustedAnalysis.total.weightedShift,
					false
				)}
			{/if}
			<!-- {#if makeFutureTasks}
				{@render snippetTotalCount('Total Hypothetical Shifts', futureTotalDays, true)}
			{/if} -->
		</div>

		<!-- <div class="flex w-full">
			<div class="flex-1"></div>
			<button class="btn" onclick={resetWeights}>Reset Weights</button>
		</div> -->
	</div>
</div>
