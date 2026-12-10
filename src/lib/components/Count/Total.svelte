<script lang="ts">
	type Props = {
		totalShifts: number;
		comparisonTotalShifts: number;
		differenceDays: number;
		isComparing: boolean;
		scheduleName: string;
		scheduleTwoName: string;
	};

	let {
		totalShifts = 0,
		comparisonTotalShifts = 0,
		differenceDays,
		isComparing,
		scheduleName,
		scheduleTwoName
	}: Props = $props();
</script>

<div>
	{#if !isComparing}
		<div class="bg-base-200 rounded-lg card-body">
			{#if totalShifts !== 0}
				<div class="card-title">Total Shifts</div>
				<div class="text-right">
					<span class="text-6xl">{Math.round(totalShifts * 100) / 100}</span>
					<span class="text-xs font-semibold text-base-content/50">shifts</span>
				</div>
			{/if}
			{#if comparisonTotalShifts !== 0}
				<div class="card-title">Comparison Shifts</div>
				<div class="text-right">
					<span class="text-6xl">{Math.round(comparisonTotalShifts * 100) / 100}</span>
					<span class="text-xs font-semibold text-base-content/50">shifts</span>
				</div>
			{/if}
		</div>
	{:else}
		<div class="grid grid-cols-2 gap-golden-4xl">
			{#if totalShifts !== 0}
				<div class="text-right bg-base-200 rounded-lg card-body">
					<div class="card-title">
						Total Shifts <span class="font-light">({scheduleName})</span>
					</div>

					<span class="text-6xl">{Math.round(totalShifts * 100) / 100}</span>
					<span class="text-xs font-semibold text-base-content/50">shifts</span>
				</div>
			{/if}

			{#if comparisonTotalShifts !== 0}
				<div class="text-right bg-base-200 rounded-lg card-body">
					<div class="card-title">
						Comparison<span class="font-light">({scheduleTwoName})</span>
					</div>

					<span class="text-6xl">{Math.round(comparisonTotalShifts * 100) / 100}</span>

					{#if totalShifts === 0}
						<span class="text-xs font-semibold text-base-content/50">shifts</span>
					{:else if differenceDays !== 0}
						<span class="text-sm"
							>({differenceDays > 0 ? '+' : '-'}{Math.round(differenceDays * 100) / 100})</span
						>
					{:else if differenceDays === 0}
						<span class="text-xs font-semibold text-base-content/50">shifts</span>
					{/if}
				</div>
			{/if}
		</div>
	{/if}
</div>
