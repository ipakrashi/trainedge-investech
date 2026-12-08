const ConversionFunnel = ({ funnelData }) => {
	return (
		<div className='bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 p-6 transition-colors duration-200'>
			<h3 className='font-bold text-gray-900 dark:text-slate-100 mb-2'>
				Conversion Funnel
			</h3>
			<p className='text-xs text-gray-500 dark:text-slate-400 mb-6'>
				Stage-by-stage progression and conversion drop-off.
			</p>

			<div className='space-y-4'>
				{funnelData?.map((stage, idx) => (
					<div key={stage.label} className='space-y-1.5'>
						<div className='flex justify-between text-sm'>
							<span className='font-medium text-gray-700 dark:text-slate-300'>
								{stage.label}
							</span>
							<span className='text-gray-500 dark:text-slate-400'>
								<span className='font-semibold text-gray-900 dark:text-slate-100'>
									{stage.count}
								</span>{' '}
								leads ({stage.rate}%)
							</span>
						</div>

						<div className='w-full bg-gray-100 dark:bg-slate-800 rounded-full h-3 overflow-hidden'>
							<div
								className={`h-full rounded-full transition-all duration-500 ${stage.color || 'bg-blue-600 dark:bg-blue-500'}`}
								style={{ width: `${stage.rate}%` }}
							/>
						</div>

						{idx < funnelData.length - 1 && (
							<div className='text-[11px] text-gray-400 dark:text-slate-500 pl-1'>
								↓ {funnelData[idx + 1].dropOff || 0}% drop-off
								to next stage
							</div>
						)}
					</div>
				))}
			</div>
		</div>
	)
}

export default ConversionFunnel
