<script lang="ts">
	import { getAnalysisState } from '$lib/state/analyze.svelte';

	type Props = {
		scheduleName: string;
		scheduleTwoName: string;
		isSecondSchedule: boolean;
	};

	let {
		scheduleName = $bindable(),
		scheduleTwoName = $bindable(),
		isSecondSchedule = $bindable()
	}: Props = $props();

	const analysis = getAnalysisState();
	let showFileNames = $state(false);
	let showSecondScheduleUpload = $state(false);
	let selectedStaff = $state('');
</script>

<div class="grid grid-cols-2 2xl:grid-cols-1">
	<fieldset class="fieldset">
		<div>
			<legend class="fieldset-legend">Upload Qgenda CSV export below:</legend>
			<input
				type="file"
				class="file-input"
				accept=".csv"
				onchange={(event) => {
					analysis.scheduleOne.handleFile(event);
					showSecondScheduleUpload = true;
				}}
			/>
		</div>

		{#if showFileNames}
			<div>
				<legend class="fieldset-legend">Schedule One Name</legend>
				<input type="text" class="input" bind:value={scheduleName} />
			</div>
		{/if}
	</fieldset>

	{#if showSecondScheduleUpload}
		<fieldset class="fieldset">
			<div>
				<legend class="fieldset-legend">Upload optional second schedule for comparison</legend>
				<input
					type="file"
					class="file-input"
					accept=".csv"
					onchange={(event) => {
						analysis.scheduleTwo.handleFile(event);
						showFileNames = true;
						isSecondSchedule = true;
					}}
				/>
			</div>

			{#if showFileNames}
				<div>
					<legend class="fieldset-legend">Schedule Two Name</legend>
					<input type="text" class="input" bind:value={scheduleTwoName} />
				</div>
			{/if}
		</fieldset>
	{/if}
</div>

{#if analysis.scheduleOne.staffNames.length > 0}
	<fieldset class="fieldset">
		<legend class="fieldset-legend">Pick staff:</legend>
		<select
			bind:value={selectedStaff}
			class="select"
			onchange={() => {
				analysis.scheduleOne.selectedStaff = selectedStaff;
				analysis.scheduleTwo.selectedStaff = selectedStaff;
				analysis.scheduleOne.getSchedule();
				analysis.scheduleTwo.getSchedule();
			}}
		>
			<option disabled selected>Name</option>
			{#if analysis.scheduleOne.staffNames.length > 0}
				{#each analysis.scheduleOne.staffNames as name (name)}
					<option>{name}</option>
				{/each}
			{/if}
		</select>
	</fieldset>
{/if}
