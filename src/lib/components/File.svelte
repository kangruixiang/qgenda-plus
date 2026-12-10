<script lang="ts">
	import type { FileHandlerState } from '$lib/utils.svelte';

	type Props = {
		data: FileHandlerState;
		data2: FileHandlerState;
		scheduleName: string;
		scheduleTwoName: string;
		isSecondSchedule: boolean;
		refreshYear: () => void;
	};

	let {
		data,
		data2,
		scheduleName = $bindable(),
		scheduleTwoName = $bindable(),
		isSecondSchedule = $bindable(),
		refreshYear
	}: Props = $props();

	let showFileNames = $state(false);
	let showSecondScheduleUpload = $state(false);
	let selectedStaff = $state('');
</script>

<div class="grid grid-cols-2">
	<fieldset class="fieldset">
		<div>
			<legend class="fieldset-legend">Upload Qgenda CSV export below:</legend>
			<input
				type="file"
				class="file-input"
				accept=".csv"
				onchange={(event) => {
					data.handleFile(event);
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
						data2.handleFile(event);
						showFileNames = true;
						isSecondSchedule = true;
						if (selectedStaff) {
							data2.analyzeStaff();
							refreshYear();
						}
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

{#if data.staffNames.length > 0}
	<fieldset class="fieldset">
		<legend class="fieldset-legend">Pick staff:</legend>
		<select
			bind:value={selectedStaff}
			class="select"
			onchange={() => {
				data.selectedStaff = selectedStaff;
				data2.selectedStaff = selectedStaff;
				data.analyzeStaff();
				data2.analyzeStaff();
			}}
		>
			<option disabled selected>Name</option>
			{#if data.staffNames.length > 0}
				{#each data.staffNames as name (name)}
					<option>{name}</option>
				{/each}
			{/if}
		</select>
	</fieldset>
{/if}
